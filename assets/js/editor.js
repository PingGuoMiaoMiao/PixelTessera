/*
 * PixelTessera — browser editor implementation.
 * Headless-style project model + command history + canvas renderer + browser playtest.
 * Copyright (c) 2026 苹果喵喵 · MIT License (see LICENSE).
 * SPDX-License-Identifier: MIT
 */
(function () {
  "use strict";

  const Art = window.PixelTesseraArt;
  if (!Art) {
    console.error("PixelTesseraArt is missing");
    return;
  }

  const TILE_IDS = Art.TILE_IDS;
  const TILE_KINDS = TILE_IDS.length;
  const TILE_PX = 16;
  const RENDER_SCALE = 2;
  const EMBED = new URLSearchParams(location.search).has("embed");
  const STORAGE_KEY = "pixelTessera.project.v1" + (EMBED ? ".embed" : "");
  const LIMITS = {
    minCols: 8,
    maxCols: 40,
    minRows: 8,
    maxRows: 24,
    entities: 200,
    layers: 8,
    frames: 64,
    clips: 8,
    history: 60
  };
  const DEFAULT_PREVIEW_MSG = "方向键 / A D 移动 · 空格 / W / ↑ 跳跃 · Esc 返回编辑";
  const ZOOM_STEPS = [0.4, 0.5, 0.6, 0.75, 0.9, 1, 1.15, 1.35, 1.6, 2];

  function $(id) { return document.getElementById(id); }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function clampInt(value, min, max) {
    const n = Number(value);
    if (!Number.isFinite(n)) return min;
    return Math.max(min, Math.min(max, Math.round(n)));
  }
  function clampNumber(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function uid(prefix) {
    idCounter += 1;
    return prefix + "-" + Date.now().toString(36) + "-" + idCounter.toString(36);
  }
  function formatTime(date) {
    const h = String(date.getHours()).padStart(2, "0");
    const m = String(date.getMinutes()).padStart(2, "0");
    const s = String(date.getSeconds()).padStart(2, "0");
    return h + ":" + m + ":" + s;
  }
  function normalizeRect(rect) {
    return {
      x0: Math.min(rect.x0, rect.x1),
      y0: Math.min(rect.y0, rect.y1),
      x1: Math.max(rect.x0, rect.x1),
      y1: Math.max(rect.y0, rect.y1)
    };
  }

  let idCounter = 0;
  let project = null;
  const ui = {
    tool: "select",
    brushTile: 1,
    selectedPrefab: "hero",
    selectedEntityId: null,
    activeLayerId: null,
    activeClipId: null,
    selectedFrame: 0,
    clipFrame: 0,
    clipAccum: 0,
    clipDir: 1,
    playingClip: false,
    loopRaf: 0,
    lastTick: 0,
    zoom: 1,
    hover: null,
    rectSelection: null,
    clipboard: null,
    spaceDown: false,
    dragging: null,
    panning: null,
    tx: null,
    dragGuides: null,
    preview: {
      active: false,
      player: null,
      spawn: null,
      keys: { left: false, right: false },
      jumpQueued: false,
      animFrame: 0,
      animAccum: 0,
      clock: 0,
      messageUntil: 0,
      lockedMsg: "",
      triggeredId: null
    }
  };
  const history = { undo: [], redo: [] };
  let toastTimer = 0;
  let saveTimer = 0;

  // ---------------------------------------------------------------------------
  // Project factories & normalization
  // ---------------------------------------------------------------------------
  function makeLayer(id, name, type, data) {
    const layer = { id: id, name: name, type: type, visible: true, locked: false };
    if (type === "tile") layer.data = data;
    return layer;
  }

  function makeBuiltinAssets() {
    return [
      { id: "atlas-main", name: "主图集", path: "atlas/pixel-tiles.png", kind: "tile-atlas", builtin: true },
      { id: "sprites-main", name: "角色与实体", path: "atlas/entities.png", kind: "sprite-atlas", builtin: true },
      { id: "anim-hero", name: "角色行走动画", path: "anim/hero-walk.aseprite.json", kind: "animation", builtin: true }
    ];
  }

  function createClip(id, name, durations, loop, anchor, events) {
    return {
      id: id,
      name: name,
      frames: durations.map(function (d) { return { duration: d }; }),
      loop: loop || "loop",
      anchor: { x: anchor && anchor.x != null ? anchor.x : 5, y: anchor && anchor.y != null ? anchor.y : 12 },
      events: events || []
    };
  }

  function createSampleProject() {
    const cols = 24;
    const rows = 14;
    const ground = new Array(cols * rows).fill(0);
    const decor = new Array(cols * rows).fill(0);
    function set(arr, r, c, id) { arr[r * cols + c] = id; }

    for (let c = 0; c < cols; c++) {
      if (c >= 17 && c <= 19) {
        set(ground, 12, c, 4);
        set(ground, 13, c, 11);
      } else {
        set(ground, 12, c, 1);
        set(ground, 13, c, 2);
      }
    }
    // 苔石小径与高台
    set(ground, 12, 8, 10);
    set(ground, 12, 9, 10);
    [4, 5, 6].forEach(function (c) { set(ground, 10, c, c === 5 ? 10 : 3); });
    [10, 11, 12, 13].forEach(function (c) { set(ground, 10, c, (c === 11 || c === 12) ? 3 : 10); });
    [17, 18, 19].forEach(function (c) { set(ground, 10, c, 8); });
    // 右侧砖墙遗迹
    [9, 10, 11].forEach(function (r) {
      set(ground, r, 22, 9);
      set(ground, r, 23, r === 10 ? 10 : 9);
    });

    [1, 8, 14, 21].forEach(function (c) { set(decor, 11, c, 6); });
    [0, 3, 20].forEach(function (c) { set(decor, 11, c, 7); });
    [5, 12].forEach(function (c) { set(decor, 9, c, 6); });
    [11, 16].forEach(function (c) { set(decor, 11, c, 12); });

    const groundLayer = makeLayer("layer-ground", "地面", "tile", ground);
    const decorLayer = makeLayer("layer-decor", "装饰", "tile", decor);
    const objectLayer = makeLayer("layer-entities", "实体", "object", null);

    const entities = [
      {
        id: "ent-hero", layerId: "layer-entities", prefab: "hero", name: "旅行者",
        x: 32, y: 178, w: 12, h: 14, rotation: 0, scale: 1,
        collider: true, trigger: false, clip: "clip-walk", properties: {}
      },
      {
        id: "ent-sign", layerId: "layer-entities", prefab: "sign", name: "路牌",
        x: 18, y: 180, w: 12, h: 12, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "", properties: {}
      },
      {
        id: "ent-lantern-1", layerId: "layer-entities", prefab: "lantern", name: "提灯",
        x: 52, y: 176, w: 12, h: 16, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "", properties: {}
      },
      {
        id: "ent-slime-1", layerId: "layer-entities", prefab: "slime", name: "苔团怪",
        x: 113, y: 180, w: 14, h: 12, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "clip-slime", properties: {}
      },
      {
        id: "ent-bat-1", layerId: "layer-entities", prefab: "bat", name: "夜行蝠",
        x: 150, y: 92, w: 12, h: 10, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "clip-bat", properties: {}
      },
      {
        id: "ent-crystal-1", layerId: "layer-entities", prefab: "crystal", name: "晶簇",
        x: 74, y: 146, w: 12, h: 14, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "clip-crystal", properties: {}
      },
      {
        id: "ent-bat-2", layerId: "layer-entities", prefab: "bat", name: "夜行蝠",
        x: 300, y: 78, w: 12, h: 10, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "clip-bat", properties: {}
      },
      {
        id: "ent-orb", layerId: "layer-entities", prefab: "orb", name: "能量球",
        x: 210, y: 148, w: 12, h: 12, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "clip-orb", properties: {}
      },
      {
        id: "ent-chest", layerId: "layer-entities", prefab: "chest", name: "宝箱",
        x: 178, y: 148, w: 14, h: 12, rotation: 0, scale: 1,
        collider: true, trigger: false, clip: "", properties: {}
      },
      {
        id: "ent-flag", layerId: "layer-entities", prefab: "flag", name: "检查点",
        x: 241, y: 176, w: 14, h: 16, rotation: 0, scale: 1,
        collider: false, trigger: true, clip: "", properties: {}
      },
      {
        id: "ent-lantern-2", layerId: "layer-entities", prefab: "lantern", name: "提灯",
        x: 226, y: 176, w: 12, h: 16, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "", properties: {}
      },
      {
        id: "ent-crystal-2", layerId: "layer-entities", prefab: "crystal", name: "晶簇",
        x: 322, y: 178, w: 12, h: 14, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "clip-crystal", properties: {}
      },
      {
        id: "ent-slime-2", layerId: "layer-entities", prefab: "slime", name: "苔团怪",
        x: 337, y: 180, w: 14, h: 12, rotation: 0, scale: 1,
        collider: false, trigger: false, clip: "clip-slime", properties: {}
      }
    ];

    const scene = {
      id: "scene-1",
      name: "苔原小径",
      cols: cols,
      rows: rows,
      tile_size: TILE_PX,
      layers: [groundLayer, decorLayer, objectLayer],
      entities: entities,
      bounds: { width: cols * TILE_PX, height: rows * TILE_PX }
    };

    return {
      format: "pixel-tessera-project",
      schema_version: 1,
      name: "苔原小径",
      scenes: [scene],
      animations: [
        createClip("clip-walk", "角色行走", [150, 120, 150, 120], "loop", { x: 5, y: 12 }, ["step"]),
        createClip("clip-slime", "苔团怪", [220, 220], "pingpong", { x: 5, y: 8 }, []),
        createClip("clip-orb", "能量球", [120, 140, 120, 140], "loop", { x: 5, y: 6 }, []),
        createClip("clip-bat", "夜行蝠", [110, 90], "pingpong", { x: 5, y: 5 }, []),
        createClip("clip-crystal", "晶簇微光", [260, 180, 260], "loop", { x: 5, y: 10 }, [])
      ],
      assets: makeBuiltinAssets(),
      settings: { grid: true, snap: true, showColliders: true }
    };
  }

  function createBlankProject() {
    const cols = 20;
    const rows = 12;
    const ground = makeLayer("layer-ground", "地面", "tile", new Array(cols * rows).fill(0));
    const objects = makeLayer("layer-entities", "实体", "object", null);
    return {
      format: "pixel-tessera-project",
      schema_version: 1,
      name: "未命名项目",
      scenes: [{
        id: "scene-1", name: "场景 1", cols: cols, rows: rows, tile_size: TILE_PX,
        layers: [ground, objects], entities: [],
        bounds: { width: cols * TILE_PX, height: rows * TILE_PX }
      }],
      animations: [createClip("clip-idle", "默认动画", [180, 180], "loop", { x: 5, y: 12 }, [])],
      assets: makeBuiltinAssets(),
      settings: { grid: true, snap: true, showColliders: true }
    };
  }

  function normalizeClip(raw, index) {
    const source = raw && typeof raw === "object" ? raw : {};
    const loop = ["loop", "once", "pingpong"].indexOf(source.loop) >= 0 ? source.loop : "loop";
    let frames = [];
    if (Array.isArray(source.frames) && source.frames.length) {
      frames = source.frames.slice(0, LIMITS.frames).map(function (f) {
        const d = Number(f && f.duration);
        return { duration: Number.isFinite(d) ? Math.max(20, Math.min(2000, Math.round(d))) : 150 };
      });
    }
    if (!frames.length) frames = [{ duration: 150 }, { duration: 150 }];
    let events = [];
    if (Array.isArray(source.events)) {
      events = source.events.map(function (e) { return String(e); }).filter(Boolean);
    } else if (typeof source.events === "string") {
      events = source.events.split(/[,，]/).map(function (e) { return e.trim(); }).filter(Boolean);
    }
    return {
      id: source.id ? String(source.id) : uid("clip"),
      name: source.name ? String(source.name) : ("动画 " + (index + 1)),
      frames: frames,
      loop: loop,
      anchor: {
        x: clampInt(source.anchor && source.anchor.x != null ? source.anchor.x : 5, 0, 64),
        y: clampInt(source.anchor && source.anchor.y != null ? source.anchor.y : 12, 0, 64)
      },
      events: events
    };
  }

  function normalizeEntity(raw, index, defaultLayerId, objectLayerIds) {
    const source = raw && typeof raw === "object" ? raw : {};
    const prefabKey = Art.PREFABS[source.prefab] ? source.prefab : "sign";
    const def = Art.PREFABS[prefabKey];
    let layerId = defaultLayerId;
    if (source.layerId && objectLayerIds.has(source.layerId)) layerId = source.layerId;
    else if (source.layer && objectLayerIds.has(source.layer)) layerId = source.layer;
    return {
      id: source.id ? String(source.id) : uid("ent"),
      layerId: layerId,
      prefab: prefabKey,
      name: typeof source.name === "string" && source.name ? source.name : def.label,
      x: clampNumber(source.x, -4096, 8192, 0),
      y: clampNumber(source.y, -4096, 8192, 0),
      w: clampNumber(source.w, 4, 256, def.w),
      h: clampNumber(source.h, 4, 256, def.h),
      rotation: clampNumber(source.rotation, -360, 360, 0),
      scale: clampNumber(source.scale, 0.25, 4, 1),
      collider: source.collider === true,
      trigger: source.trigger === true,
      clip: typeof source.clip === "string" ? source.clip : "",
      properties: source.properties && typeof source.properties === "object" ? source.properties : {}
    };
  }

  function normalizeProject(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      throw new Error("项目文件不是有效的 JSON 对象");
    }
    if (!Array.isArray(raw.scenes) || raw.scenes.length === 0) {
      throw new Error("项目文件缺少 scenes 场景数组");
    }
    const p = clone(raw);
    p.format = "pixel-tessera-project";
    p.schema_version = Number.isFinite(Number(p.schema_version)) ? Number(p.schema_version) : 1;
    p.name = typeof p.name === "string" && p.name.trim() ? p.name.trim().slice(0, 48) : "未命名项目";
    p.settings = Object.assign({ grid: true, snap: true, showColliders: true }, p.settings && typeof p.settings === "object" ? p.settings : {});
    p.settings.grid = p.settings.grid !== false;
    p.settings.snap = p.settings.snap !== false;
    p.settings.showColliders = p.settings.showColliders !== false;
    p.assets = Array.isArray(p.assets) ? p.assets.map(function (a, i) {
      const src = a && typeof a === "object" ? a : {};
      return {
        id: src.id ? String(src.id) : ("asset-" + (i + 1)),
        name: src.name ? String(src.name) : "资源",
        path: src.path ? String(src.path) : "",
        kind: src.kind ? String(src.kind) : "file",
        builtin: src.builtin === true,
        missing: src.missing === true
      };
    }) : [];

    const sc = clone(p.scenes[0] || {});
    sc.id = sc.id ? String(sc.id) : "scene-1";
    sc.name = sc.name ? String(sc.name) : p.name;
    sc.cols = clampInt(sc.cols != null ? sc.cols : 24, LIMITS.minCols, LIMITS.maxCols);
    sc.rows = clampInt(sc.rows != null ? sc.rows : 14, LIMITS.minRows, LIMITS.maxRows);
    sc.tile_size = TILE_PX;

    let layers = Array.isArray(sc.layers) ? sc.layers.slice(0, LIMITS.layers) : [];
    sc.layers = layers.map(function (l, i) {
      const src = l && typeof l === "object" ? l : {};
      const type = src.type === "object" ? "object" : "tile";
      const layer = {
        id: src.id ? String(src.id) : uid("layer"),
        name: src.name ? String(src.name) : (type === "tile" ? "瓦片图层" : "对象图层"),
        type: type,
        visible: src.visible !== false,
        locked: src.locked === true
      };
      if (type === "tile") {
        const data = Array.isArray(src.data) ? src.data : [];
        layer.data = new Array(sc.cols * sc.rows).fill(0);
        for (let k = 0; k < layer.data.length; k++) {
          const v = Number(data[k]);
          layer.data[k] = Number.isFinite(v) && v >= 0 && v <= 8 ? Math.floor(v) : 0;
        }
      }
      return layer;
    });
    if (!sc.layers.some(function (l) { return l.type === "tile"; })) {
      sc.layers.unshift(makeLayer(uid("layer"), "地面", "tile", new Array(sc.cols * sc.rows).fill(0)));
    }
    if (!sc.layers.some(function (l) { return l.type === "object"; })) {
      sc.layers.push(makeLayer(uid("layer"), "实体", "object", null));
    }
    const objectLayers = sc.layers.filter(function (l) { return l.type === "object"; });
    const objectIds = new Set(objectLayers.map(function (l) { return l.id; }));
    const defaultEntityLayer = objectLayers[0].id;
    sc.entities = (Array.isArray(sc.entities) ? sc.entities : [])
      .slice(0, LIMITS.entities)
      .map(function (e, i) { return normalizeEntity(e, i, defaultEntityLayer, objectIds); });
    sc.bounds = { width: sc.cols * TILE_PX, height: sc.rows * TILE_PX };
    p.scenes = [sc];

    if (!Array.isArray(p.animations) || p.animations.length === 0) {
      p.animations = [createClip("clip-idle", "默认动画", [180, 180], "loop", { x: 5, y: 12 }, [])];
    } else {
      p.animations = p.animations.slice(0, LIMITS.clips).map(normalizeClip);
    }
    return p;
  }

  function scene() { return project.scenes[0]; }
  function layerById(id) {
    const layers = scene().layers;
    for (let i = 0; i < layers.length; i++) if (layers[i].id === id) return layers[i];
    return null;
  }
  function entityById(id) {
    const ents = scene().entities;
    for (let i = 0; i < ents.length; i++) if (ents[i].id === id) return ents[i];
    return null;
  }
  function clipById(id) {
    const clips = project.animations;
    for (let i = 0; i < clips.length; i++) if (clips[i].id === id) return clips[i];
    return null;
  }
  function activeLayer() { return layerById(ui.activeLayerId) || scene().layers[0]; }
  function activeClip() { return clipById(ui.activeClipId) || project.animations[0]; }
  function displayFrame() { return ui.playingClip ? ui.clipFrame : ui.selectedFrame; }

  // ---------------------------------------------------------------------------
  // History, changes, autosave, toasts, modal
  // ---------------------------------------------------------------------------
  function snapshot() { return JSON.stringify(project); }

  function trimHistory() {
    while (history.undo.length > LIMITS.history) history.undo.shift();
  }

  function updateHistoryButtons() {
    const undoBtn = $("btn-undo");
    const redoBtn = $("btn-redo");
    undoBtn.disabled = history.undo.length === 0;
    redoBtn.disabled = history.redo.length === 0;
    undoBtn.title = history.undo.length ? ("撤销：" + history.undo[history.undo.length - 1].label + " (Ctrl+Z)") : "撤销 (Ctrl+Z)";
    redoBtn.title = history.redo.length ? ("重做：" + history.redo[history.redo.length - 1].label + " (Shift+Ctrl+Z)") : "重做 (Shift+Ctrl+Z)";
  }

  function scheduleAutosave() {
    if (EMBED) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { saveLocal(true); }, 450);
  }

  function updateSaveStatus(text) {
    const el = $("save-status");
    if (!el) return;
    if (EMBED) {
      el.textContent = "演示模式 · 不会改动本地项目";
      return;
    }
    el.textContent = text;
  }

  function saveLocal(silent) {
    if (EMBED) {
      updateSaveStatus("演示模式 · 不会改动本地项目");
      if (!silent) toast("演示模式仅用于展示；打开完整编辑器后可保存到本地", "");
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, snapshot());
      updateSaveStatus("已自动保存 " + formatTime(new Date()));
      if (!silent) toast("已保存到浏览器本地", "success");
    } catch (err) {
      updateSaveStatus("本地保存不可用");
      if (!silent) toast("保存失败：" + (err && err.message ? err.message : "浏览器存储不可用"), "error");
    }
  }

  function afterChange() {
    refreshAll();
    updateSaveStatus("正在编辑…");
    scheduleAutosave();
  }

  function pushHistory(label, before, after) {
    if (before === after) return;
    history.undo.push({ label: label, before: before, after: after });
    trimHistory();
    history.redo = [];
  }

  function applyChange(label, fn) {
    if (ui.preview.active) exitPreview();
    const before = snapshot();
    try {
      fn();
    } catch (err) {
      project = JSON.parse(before);
      throw err;
    }
    const after = snapshot();
    if (before !== after) {
      pushHistory(label, before, after);
      afterChange();
    }
  }

  function beginTx(label) {
    if (ui.tx) return;
    ui.tx = { label: label, before: snapshot() };
  }

  function endTx() {
    if (!ui.tx) return;
    const tx = ui.tx;
    ui.tx = null;
    const after = snapshot();
    if (after !== tx.before) {
      pushHistory(tx.label, tx.before, after);
      afterChange();
    }
  }

  function undo() {
    if (ui.preview.active) return;
    if (!history.undo.length) return;
    const item = history.undo.pop();
    const current = snapshot();
    history.redo.push({ label: item.label, before: item.before, after: current });
    project = JSON.parse(item.before);
    afterUndoRedo("已撤销：" + item.label);
  }

  function redo() {
    if (ui.preview.active) return;
    if (!history.redo.length) return;
    const item = history.redo.pop();
    project = JSON.parse(item.after);
    history.undo.push(item);
    afterUndoRedo("已重做：" + item.label);
  }

  function afterUndoRedo(message) {
    ui.rectSelection = null;
    ui.dragging = null;
    ui.tx = null;
    ui.dragGuides = null;
    refreshAll();
    updateSaveStatus("正在编辑…");
    scheduleAutosave();
    toast(message, "");
  }

  function toast(message, kind) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.className = "toast show" + (kind ? " " + kind : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = "toast" + (kind ? " " + kind : ""); }, 2600);
  }

  function openModal(title, bodyHtml, buttons) {
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = bodyHtml;
    const foot = $("modal-foot");
    foot.innerHTML = "";
    const defs = Array.isArray(buttons) && buttons.length ? buttons : [{ label: "知道了", cls: "btn btn-primary btn-sm" }];
    defs.forEach(function (def) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = def.cls || "btn btn-sm";
      btn.textContent = def.label || "确定";
      btn.addEventListener("click", function () {
        closeModal();
        if (typeof def.action === "function") def.action();
      });
      foot.appendChild(btn);
    });
    $("modal-backdrop").hidden = false;
    setTimeout(function () {
      const first = foot.querySelector("button");
      if (first) first.focus();
    }, 0);
  }

  function closeModal() {
    $("modal-backdrop").hidden = true;
    $("modal-foot").innerHTML = "";
  }

  function downloadText(filename, content, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
  }

  // ---------------------------------------------------------------------------
  // Static palettes (tools, tiles, entities, atlas)
  // ---------------------------------------------------------------------------
  function buildPalettes() {
    const tilePalette = $("tile-palette");
    tilePalette.innerHTML = "";
    for (let ti = 0; ti < TILE_IDS.length; ti++) {
      const id = TILE_IDS[ti];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tile-btn" + (id === ui.brushTile ? " active" : "");
      btn.dataset.tile = String(id);
      btn.title = "图块 " + id + " · " + Art.tileName(id);
      btn.setAttribute("aria-label", "选择图块：" + Art.tileName(id));
      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      const bg = id === 6 || id === 7 ? "#f4ecdc" : null;
      if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 32, 32);
      }
      Art.drawTile(ctx, id, 0, 0, 32);
      btn.appendChild(canvas);
      btn.addEventListener("click", function () {
        ui.brushTile = id;
        if (activeLayer() && activeLayer().type === "tile") setTool("brush");
        updateTilePaletteActive();
      });
      tilePalette.appendChild(btn);
    }
    $("tile-count").textContent = TILE_KINDS + " 种";

    const entityPalette = $("entity-palette");
    entityPalette.innerHTML = "";
    Object.keys(Art.PREFABS).forEach(function (key) {
      const def = Art.PREFABS[key];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "entity-btn" + (key === ui.selectedPrefab ? " active" : "");
      btn.dataset.prefab = key;
      btn.title = "放置 " + def.label + " (X)";
      const canvas = document.createElement("canvas");
      canvas.width = 24;
      canvas.height = 24;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      const size = Art.spriteSize(def.kind, 2);
      ctx.fillStyle = "#f4ecdc";
      ctx.fillRect(0, 0, 24, 24);
      Art.drawSprite(ctx, def.kind, Math.round((24 - size.w) / 2), Math.round((24 - size.h) / 2), 0, 2);
      const label = document.createElement("span");
      label.textContent = def.label;
      btn.appendChild(canvas);
      btn.appendChild(label);
      btn.addEventListener("click", function () {
        ui.selectedPrefab = key;
        updateEntityPaletteActive();
        if (activeLayer() && activeLayer().type === "object" && !activeLayer().locked) {
          setTool("entity");
        } else {
          const target = scene().layers.find(function (l) { return l.type === "object" && l.visible && !l.locked; });
          if (target) {
            ui.activeLayerId = target.id;
            setTool("entity");
            renderLayers();
          } else {
            toast("没有可用的对象图层；请先新建对象图层", "error");
          }
        }
      });
      entityPalette.appendChild(btn);
    });

    const prefabSelect = $("entity-prefab");
    prefabSelect.innerHTML = "";
    Object.keys(Art.PREFABS).forEach(function (key) {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = Art.PREFABS[key].label + " (" + key + ")";
      prefabSelect.appendChild(opt);
    });

    drawAtlasPreview();
  }

  function updateTilePaletteActive() {
    document.querySelectorAll("#tile-palette .tile-btn").forEach(function (btn) {
      btn.classList.toggle("active", Number(btn.dataset.tile) === ui.brushTile);
    });
  }

  function updateEntityPaletteActive() {
    document.querySelectorAll("#entity-palette .entity-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.prefab === ui.selectedPrefab);
    });
  }

  function drawAtlasPreview() {
    const canvas = $("atlas-preview");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#f4ecdc";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let ti = 0; ti < TILE_IDS.length; ti++) {
      const id = TILE_IDS[ti];
      const x = ((id - 1) % 4) * 40;
      const y = Math.floor((id - 1) / 4) * 40;
      ctx.save();
      ctx.translate(x + 4, y + 4);
      ctx.fillStyle = "#fffcf5";
      ctx.fillRect(0, 0, 32, 32);
      Art.drawTile(ctx, id, 0, 0, 32);
      ctx.restore();
    }
  }

  function setTool(tool) {
    if (ui.tool === tool) return;
    ui.tool = tool;
    document.querySelectorAll("#tool-list .tool-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.tool === tool);
    });
    $("canvas-stage").className = "canvas-stage tool-" + tool + (ui.preview.active ? " preview" : "");
    updateHoverHint();
    renderCanvas();
  }

  function updateHoverHint() {
    const hint = $("hover-hint");
    if (!hint) return;
    if (ui.preview.active) {
      hint.hidden = true;
      return;
    }
    hint.hidden = false;
    const layer = activeLayer();
    if (ui.tool === "brush" || ui.tool === "eraser") hint.textContent = "左键" + (ui.tool === "brush" ? "绘制" : "擦除") + " · 右键擦除 · 当前图层：" + layer.name;
    else if (ui.tool === "fill") hint.textContent = "点击填充连通区域 · 当前图层：" + layer.name;
    else if (ui.tool === "rect") hint.textContent = "拖拽矩形选区 · Delete 清除 · Ctrl+C/V 复制粘贴";
    else if (ui.tool === "entity") hint.textContent = "点击画布放置：" + Art.PREFABS[ui.selectedPrefab].label + " · X";
    else if (ui.tool === "pan") hint.textContent = "拖拽平移画布 · 空格 + 拖拽也可平移";
    else hint.textContent = "点击选择实体并拖拽移动 · 方向键微调 1px（Shift 8px）";
  }

  // ---------------------------------------------------------------------------
  // Canvas rendering
  // ---------------------------------------------------------------------------
  function drawEntity(ctx, entity, previewActive) {
    const def = Art.PREFABS[entity.prefab] || Art.PREFABS.sign;
    const frames = Art.SPRITES[def.kind] ? Art.SPRITES[def.kind].length : 1;
    let frame = 0;
    if (entity.clip && entity.clip === ui.activeClipId) {
      frame = previewActive && ui.preview.active ? ui.preview.animFrame : displayFrame();
    }
    frame = ((frame % frames) + frames) % frames;
    const spriteSize = Art.spriteSize(def.kind, 1);
    const cx = entity.x + entity.w / 2;
    const cy = entity.y + entity.h / 2;
    ctx.save();
    ctx.translate(cx, cy);
    if (entity.rotation) ctx.rotate(entity.rotation * Math.PI / 180);
    const scale = entity.scale || 1;
    ctx.scale(scale, scale);
    Art.drawSprite(ctx, def.kind, -spriteSize.w / 2, -spriteSize.h / 2, frame, 1);
    ctx.restore();
  }

  function drawPreviewPlayer(ctx) {
    const p = ui.preview.player;
    if (!p) return;
    const size = Art.spriteSize("hero", 1);
    const x = Math.round(p.x + (p.w - size.w) / 2);
    const y = Math.round(p.y + (p.h - size.h) / 2);
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "#2e2319";
    ctx.beginPath();
    ctx.ellipse(p.x + p.w / 2, p.y + p.h + 1, 6, 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    Art.drawSprite(ctx, "hero", x, y, ui.preview.animFrame, 1, p.facing < 0);
  }

  function renderCanvas() {
    if (!project) return;
    const sc = scene();
    const logicalW = sc.cols * TILE_PX;
    const logicalH = sc.rows * TILE_PX;
    const canvas = $("editor-canvas");
    const bw = logicalW * RENDER_SCALE;
    const bh = logicalH * RENDER_SCALE;
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, bw, bh);

    ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
    ctx.fillStyle = "#f3eee5";
    ctx.fillRect(0, 0, logicalW, logicalH);
    ctx.fillStyle = "rgba(111,74,38,0.055)";
    for (let y = 8; y < logicalH; y += 8) {
      for (let x = 8; x < logicalW; x += 8) ctx.fillRect(x, y, 0.6, 0.6);
    }

    const previewActive = ui.preview.active;
    sc.layers.forEach(function (layer) {
      if (!layer.visible) return;
      if (layer.type === "tile") {
        for (let r = 0; r < sc.rows; r++) {
          for (let c = 0; c < sc.cols; c++) {
            const id = layer.data[r * sc.cols + c];
            if (id) Art.drawTile(ctx, id, c * TILE_PX, r * TILE_PX, TILE_PX);
          }
        }
      } else {
        let ents = sc.entities.filter(function (e) { return e.layerId === layer.id; });
        if (previewActive) ents = ents.filter(function (e) { return e.prefab !== "hero"; });
        ents.sort(function (a, b) { return (a.y + a.h) - (b.y + b.h); });
        ents.forEach(function (e) { drawEntity(ctx, e, previewActive); });
      }
    });
    if (previewActive) drawPreviewPlayer(ctx);

    if (!previewActive && project.settings.showColliders) {
      ctx.save();
      sc.layers.forEach(function (layer) {
        if (!layer.visible || layer.type !== "object") return;
        sc.entities.forEach(function (e) {
          if (e.layerId !== layer.id) return;
          if (!e.collider && !e.trigger) return;
          const color = e.trigger ? "#327f89" : "#b84f40";
          ctx.fillStyle = e.trigger ? "rgba(50,127,137,0.10)" : "rgba(184,79,64,0.08)";
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.75;
          ctx.setLineDash([3, 2]);
          ctx.fillRect(e.x, e.y, e.w, e.h);
          ctx.strokeRect(e.x + 0.375, e.y + 0.375, e.w - 0.75, e.h - 0.75);
        });
      });
      ctx.restore();
    }

    if (!previewActive && ui.dragGuides) {
      ctx.save();
      ctx.strokeStyle = "#d08a16";
      ctx.lineWidth = 0.75;
      ctx.setLineDash([2, 2]);
      if (ui.dragGuides.v != null) {
        ctx.beginPath();
        ctx.moveTo(ui.dragGuides.v + 0.375, 0);
        ctx.lineTo(ui.dragGuides.v + 0.375, logicalH);
        ctx.stroke();
      }
      if (ui.dragGuides.h != null) {
        ctx.beginPath();
        ctx.moveTo(0, ui.dragGuides.h + 0.375);
        ctx.lineTo(logicalW, ui.dragGuides.h + 0.375);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Grid drawn in device pixels for crisp 1px lines.
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (!previewActive && project.settings.grid) {
      ctx.strokeStyle = "rgba(111,74,38,0.14)";
      ctx.lineWidth = 1;
      for (let c = 1; c < sc.cols; c++) {
        const x = c * TILE_PX * RENDER_SCALE + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, bh);
        ctx.stroke();
      }
      for (let r = 1; r < sc.rows; r++) {
        const y = r * TILE_PX * RENDER_SCALE + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(bw, y);
        ctx.stroke();
      }
    }
    ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);

    if (!previewActive) {
      // Rectangular tile selection
      if (ui.rectSelection) {
        const rect = normalizeRect(ui.rectSelection);
        const rx = rect.x0 * TILE_PX;
        const ry = rect.y0 * TILE_PX;
        const rw = (rect.x1 - rect.x0 + 1) * TILE_PX;
        const rh = (rect.y1 - rect.y0 + 1) * TILE_PX;
        ctx.save();
        ctx.fillStyle = "rgba(255,197,73,0.24)";
        ctx.strokeStyle = "#6f4a26";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 2]);
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeRect(rx + 0.5, ry + 0.5, rw - 1, rh - 1);
        ctx.restore();
      }

      // Hover cell highlight for tile tools
      const layer = activeLayer();
      if (ui.hover && layer && layer.type === "tile" && layer.visible && !layer.locked &&
          (ui.tool === "brush" || ui.tool === "eraser" || ui.tool === "fill" || ui.tool === "rect")) {
        const cx = ui.hover.cx;
        const cy = ui.hover.cy;
        if (cx >= 0 && cy >= 0 && cx < sc.cols && cy < sc.rows) {
          ctx.save();
          const eraseHover = ui.tool === "eraser" || (ui.dragging && ui.dragging.erase);
          ctx.fillStyle = eraseHover ? "rgba(184,79,64,0.16)" : "rgba(255,197,73,0.25)";
          ctx.strokeStyle = eraseHover ? "#b84f40" : "#b48820";
          ctx.lineWidth = 1;
          ctx.fillRect(cx * TILE_PX, cy * TILE_PX, TILE_PX, TILE_PX);
          ctx.strokeRect(cx * TILE_PX + 0.5, cy * TILE_PX + 0.5, TILE_PX - 1, TILE_PX - 1);
          ctx.restore();
        }
      }

      // Selected entity outline + handles
      const selected = entityById(ui.selectedEntityId);
      if (selected) {
        ctx.save();
        ctx.strokeStyle = "#6f4a26";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 2]);
        ctx.strokeRect(selected.x - 2.5, selected.y - 2.5, selected.w + 5, selected.h + 5);
        ctx.setLineDash([]);
        ctx.fillStyle = "#fffcf5";
        const corners = [
          [selected.x - 4.5, selected.y - 4.5],
          [selected.x + selected.w + 1.5, selected.y - 4.5],
          [selected.x - 4.5, selected.y + selected.h + 1.5],
          [selected.x + selected.w + 1.5, selected.y + selected.h + 1.5]
        ];
        corners.forEach(function (c) {
          ctx.fillRect(c[0], c[1], 3, 3);
          ctx.strokeRect(c[0] + 0.5, c[1] + 0.5, 2, 2);
        });
        ctx.restore();
      }
    } else if (ui.preview.triggeredId) {
      const trig = entityById(ui.preview.triggeredId);
      if (trig) {
        ctx.save();
        ctx.strokeStyle = "#327f89";
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4, 2]);
        ctx.strokeRect(trig.x - 1, trig.y - 1, trig.w + 2, trig.h + 2);
        ctx.restore();
      }
    }
  }

  function applyZoom() {
    if (!project) return;
    const sc = scene();
    const canvas = $("editor-canvas");
    const w = sc.cols * TILE_PX * RENDER_SCALE * ui.zoom;
    const h = sc.rows * TILE_PX * RENDER_SCALE * ui.zoom;
    canvas.style.width = Math.round(w) + "px";
    canvas.style.height = Math.round(h) + "px";
    $("zoom-label").textContent = Math.round(ui.zoom * 100) + "%";
  }

  function zoomBy(direction) {
    let idx = 0;
    let best = Infinity;
    ZOOM_STEPS.forEach(function (z, i) {
      const d = Math.abs(z - ui.zoom);
      if (d < best) { best = d; idx = i; }
    });
    const next = ZOOM_STEPS[Math.max(0, Math.min(ZOOM_STEPS.length - 1, idx + direction))];
    if (next !== ui.zoom) {
      ui.zoom = next;
      applyZoom();
    }
  }

  function zoomFit() {
    if (!project) return;
    const sc = scene();
    const vp = $("canvas-viewport");
    const baseW = sc.cols * TILE_PX * RENDER_SCALE;
    const baseH = sc.rows * TILE_PX * RENDER_SCALE;
    const availW = Math.max(160, vp.clientWidth - 44);
    const availH = Math.max(120, vp.clientHeight - 44);
    const fit = Math.min(availW / baseW, availH / baseH, 1.5);
    ui.zoom = Math.max(0.4, Math.min(2, Math.round(fit * 100) / 100));
    applyZoom();
  }

  // ---------------------------------------------------------------------------
  // UI rendering
  // ---------------------------------------------------------------------------
  function sanitizeUi() {
    const sc = scene();
    if (!layerById(ui.activeLayerId)) {
      const tileLayer = sc.layers.find(function (l) { return l.type === "tile"; });
      ui.activeLayerId = (tileLayer || sc.layers[0]).id;
    }
    if (ui.selectedEntityId && !entityById(ui.selectedEntityId)) ui.selectedEntityId = null;
    if (!clipById(ui.activeClipId)) {
      ui.activeClipId = project.animations[0] ? project.animations[0].id : null;
      ui.selectedFrame = 0;
      ui.clipFrame = 0;
    }
    const clip = activeClip();
    if (clip) {
      if (!Number.isFinite(ui.selectedFrame)) ui.selectedFrame = 0;
      ui.selectedFrame = Math.max(0, Math.min(clip.frames.length - 1, ui.selectedFrame));
      if (!Number.isFinite(ui.clipFrame)) ui.clipFrame = 0;
      ui.clipFrame = Math.max(0, Math.min(clip.frames.length - 1, ui.clipFrame));
    } else {
      ui.selectedFrame = 0;
      ui.clipFrame = 0;
    }
    if (ui.rectSelection) {
      const rect = normalizeRect(ui.rectSelection);
      if (rect.x0 >= sc.cols || rect.y0 >= sc.rows) ui.rectSelection = null;
      else ui.rectSelection = {
        x0: Math.max(0, rect.x0),
        y0: Math.max(0, rect.y0),
        x1: Math.min(sc.cols - 1, rect.x1),
        y1: Math.min(sc.rows - 1, rect.y1)
      };
    }
  }

  function syncHeader() {
    const nameInput = $("project-name");
    if (document.activeElement !== nameInput) nameInput.value = project.name;
    $("schema-badge").textContent = "schema v" + project.schema_version;
  }

  function renderProjectSettings() {
    const sc = scene();
    if (document.activeElement !== $("scene-cols")) $("scene-cols").value = sc.cols;
    if (document.activeElement !== $("scene-rows")) $("scene-rows").value = sc.rows;
    $("toggle-grid").checked = !!project.settings.grid;
    $("toggle-snap").checked = !!project.settings.snap;
    $("toggle-colliders").checked = !!project.settings.showColliders;
    $("scene-info").textContent = "场景 1 · " + sc.cols + "×" + sc.rows + " · " + sc.tile_size + "px";
  }

  function renderStats() {
    const sc = scene();
    let tileCount = 0;
    sc.layers.forEach(function (l) {
      if (l.type === "tile") l.data.forEach(function (v) { if (v) tileCount++; });
    });
    const clip = activeClip();
    const frames = clip ? clip.frames.length : 0;
    const items = [
      ["瓦片", tileCount + " 块"],
      ["实体", sc.entities.length + " / " + LIMITS.entities],
      ["图层", sc.layers.length + " / " + LIMITS.layers],
      ["当前片段帧数", frames + " / " + LIMITS.frames]
    ];
    $("project-stats").innerHTML = items.map(function (it) {
      return "<div><b>" + escapeHtml(it[1]) + "</b>" + escapeHtml(it[0]) + "</div>";
    }).join("");
  }

  function renderLayers() {
    const list = $("layer-list");
    const sc = scene();
    list.innerHTML = "";
    // Show top layer first.
    for (let i = sc.layers.length - 1; i >= 0; i--) {
      const layer = sc.layers[i];
      const row = document.createElement("div");
      row.className = "layer-item" + (layer.id === ui.activeLayerId ? " active" : "") + (!layer.visible ? " is-hidden" : "");
      row.dataset.layerId = layer.id;
      row.title = "点击设为当前图层";

      const eye = document.createElement("button");
      eye.type = "button";
      eye.className = "layer-toggle" + (layer.visible ? " active" : "");
      eye.title = layer.visible ? "隐藏图层" : "显示图层";
      eye.setAttribute("aria-label", (layer.visible ? "隐藏" : "显示") + "图层 " + layer.name);
      eye.innerHTML = '<svg><use href="#i-eye"/></svg>';
      eye.addEventListener("click", function (ev) {
        ev.stopPropagation();
        applyChange(layer.visible ? "隐藏图层" : "显示图层", function () { layer.visible = !layer.visible; });
      });

      const lock = document.createElement("button");
      lock.type = "button";
      lock.className = "layer-toggle" + (layer.locked ? " active" : "");
      lock.title = layer.locked ? "解锁图层" : "锁定图层";
      lock.setAttribute("aria-label", (layer.locked ? "解锁" : "锁定") + "图层 " + layer.name);
      lock.innerHTML = '<svg><use href="#i-lock"/></svg>';
      lock.addEventListener("click", function (ev) {
        ev.stopPropagation();
        applyChange(layer.locked ? "解锁图层" : "锁定图层", function () { layer.locked = !layer.locked; });
      });

      const name = document.createElement("span");
      name.className = "layer-name";
      name.textContent = layer.name;

      const kind = document.createElement("span");
      kind.className = "layer-kind";
      kind.textContent = layer.type === "tile" ? "瓦片" : "对象";

      const up = document.createElement("button");
      up.type = "button";
      up.className = "layer-toggle";
      up.title = "上移图层";
      up.setAttribute("aria-label", "上移图层");
      up.innerHTML = '<svg><use href="#i-up"/></svg>';
      up.disabled = i >= sc.layers.length - 1;
      up.addEventListener("click", function (ev) {
        ev.stopPropagation();
        moveLayer(layer.id, 1);
      });

      const down = document.createElement("button");
      down.type = "button";
      down.className = "layer-toggle";
      down.title = "下移图层";
      down.setAttribute("aria-label", "下移图层");
      down.innerHTML = '<svg><use href="#i-down"/></svg>';
      down.disabled = i <= 0;
      down.addEventListener("click", function (ev) {
        ev.stopPropagation();
        moveLayer(layer.id, -1);
      });

      row.appendChild(eye);
      row.appendChild(lock);
      row.appendChild(name);
      row.appendChild(kind);
      row.appendChild(up);
      row.appendChild(down);
      row.addEventListener("click", function () {
        if (ui.activeLayerId !== layer.id) {
          ui.activeLayerId = layer.id;
          ui.rectSelection = null;
          renderLayers();
          updateHoverHint();
          renderCanvas();
        }
      });
      list.appendChild(row);
    }
  }

  function renderAssets() {
    const list = $("asset-list");
    const assets = project.assets || [];
    let missing = 0;
    list.innerHTML = "";
    assets.forEach(function (a) {
      const li = document.createElement("li");
      const isMissing = a.missing === true && a.builtin !== true;
      if (isMissing) missing++;
      if (isMissing) li.className = "missing";
      li.title = a.path || a.name;
      li.innerHTML = "<span>" + escapeHtml(a.path || a.name) + "</span><span>" + (isMissing ? "缺失" : (a.builtin ? "内置" : "就绪")) + "</span>";
      list.appendChild(li);
    });
    if (!assets.length) {
      list.innerHTML = "<li>暂无资源</li>";
    }
    $("missing-assets").textContent = "缺失 " + missing;
    $("missing-assets").style.color = missing ? "#b84f40" : "";
  }

  function renderInspector() {
    const entity = entityById(ui.selectedEntityId);
    const empty = $("inspector-empty");
    const form = $("inspector-entity");
    if (!entity) {
      empty.hidden = false;
      form.hidden = true;
      $("selection-kind").textContent = "未选中";
      return;
    }
    empty.hidden = true;
    form.hidden = false;
    const def = Art.PREFABS[entity.prefab] || Art.PREFABS.sign;
    $("selection-kind").textContent = def.label;
    $("entity-name").value = entity.name;
    $("entity-prefab").value = entity.prefab;
    $("entity-x").value = Math.round(entity.x);
    $("entity-y").value = Math.round(entity.y);
    $("entity-w").value = Math.round(entity.w);
    $("entity-h").value = Math.round(entity.h);
    $("entity-rotation").value = entity.rotation || 0;
    $("entity-scale").value = entity.scale || 1;
    $("entity-collider").checked = !!entity.collider;
    $("entity-trigger").checked = !!entity.trigger;

    const clipSelect = $("entity-clip");
    clipSelect.innerHTML = '<option value="">无</option>';
    project.animations.forEach(function (c) {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      clipSelect.appendChild(opt);
    });
    clipSelect.value = clipById(entity.clip) ? entity.clip : "";
  }

  function clipSpriteKind(clip) {
    if (!clip) return "hero";
    const key = (clip.id + " " + clip.name).toLowerCase();
    if (key.indexOf("slime") >= 0 || key.indexOf("苔") >= 0 || key.indexOf("怪") >= 0) return "slime";
    if (key.indexOf("bat") >= 0 || key.indexOf("蝠") >= 0) return "bat";
    if (key.indexOf("crystal") >= 0 || key.indexOf("晶") >= 0) return "crystal";
    if (key.indexOf("orb") >= 0 || key.indexOf("能量") >= 0) return "orb";
    return "hero";
  }

  function renderClipTabs() {
    const wrap = $("clip-tabs");
    wrap.innerHTML = "";
    project.animations.forEach(function (clip) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "clip-tab" + (clip.id === ui.activeClipId ? " active" : "");
      btn.textContent = clip.name;
      btn.title = clip.frames.length + " 帧 · " + clip.loop;
      btn.addEventListener("click", function () {
        if (ui.activeClipId === clip.id) return;
        ui.activeClipId = clip.id;
        ui.selectedFrame = 0;
        ui.clipFrame = 0;
        ui.clipDir = 1;
        ui.clipAccum = 0;
        ui.playingClip = false;
        syncPlayButton();
        ensureLoop();
        renderTimeline();
        renderCanvas();
      });
      wrap.appendChild(btn);
    });
  }

  function renderFrameStrip() {
    const strip = $("frame-strip");
    const clip = activeClip();
    strip.innerHTML = "";
    if (!clip) {
      strip.innerHTML = '<div class="frame-empty">没有动画片段</div>';
      return;
    }
    const kind = clipSpriteKind(clip);
    const activeIndex = displayFrame();
    clip.frames.forEach(function (frame, index) {
      const item = document.createElement("div");
      item.className = "frame-item" + (index === activeIndex ? " active" : "");
      item.dataset.frameIndex = String(index);
      item.title = "第 " + (index + 1) + " 帧 · " + frame.duration + "ms";
      const canvas = document.createElement("canvas");
      canvas.width = 44;
      canvas.height = 48;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = "#f4ecdc";
      ctx.fillRect(0, 0, 44, 48);
      ctx.fillStyle = "rgba(111,74,38,0.16)";
      ctx.fillRect(0, 37, 44, 11);
      const size = Art.spriteSize(kind, 3);
      Art.drawSprite(ctx, kind, Math.round((44 - size.w) / 2), Math.round((38 - size.h) / 2), index, 3);
      const no = document.createElement("span");
      no.className = "frame-no";
      no.textContent = String(index + 1).padStart(2, "0") + " · " + frame.duration + "ms";
      const del = document.createElement("button");
      del.type = "button";
      del.className = "frame-del";
      del.title = "删除此帧";
      del.setAttribute("aria-label", "删除第 " + (index + 1) + " 帧");
      del.textContent = "×";
      del.addEventListener("click", function (ev) {
        ev.stopPropagation();
        deleteFrame(index);
      });
      item.appendChild(del);
      item.appendChild(canvas);
      item.appendChild(no);
      item.addEventListener("click", function () {
        ui.selectedFrame = index;
        ui.clipFrame = index;
        ui.playingClip = false;
        ui.clipAccum = 0;
        syncPlayButton();
        ensureLoop();
        renderFrameStrip();
        syncClipFields();
        renderCanvas();
      });
      strip.appendChild(item);
    });

    const add = document.createElement("button");
    add.type = "button";
    add.className = "frame-add";
    add.title = "添加一帧";
    add.setAttribute("aria-label", "添加一帧");
    add.textContent = "+";
    add.addEventListener("click", addFrame);
    strip.appendChild(add);
  }

  function syncClipFields() {
    const clip = activeClip();
    if (!clip) return;
    $("clip-loop").value = clip.loop;
    const frame = clip.frames[Math.min(ui.selectedFrame, clip.frames.length - 1)] || clip.frames[0];
    $("frame-duration").value = frame ? frame.duration : 150;
    $("clip-anchor-x").value = clip.anchor ? clip.anchor.x : 5;
    $("clip-anchor-y").value = clip.anchor ? clip.anchor.y : 12;
    $("clip-events").value = (clip.events || []).join(", ");
  }

  function renderTimeline() {
    renderClipTabs();
    renderFrameStrip();
    syncClipFields();
    syncPlayButton();
  }

  function syncPlayButton() {
    const icon = $("play-clip-icon");
    const label = $("play-clip-label");
    if (ui.playingClip) {
      icon.setAttribute("href", "#i-pause");
      label.textContent = "暂停";
    } else {
      icon.setAttribute("href", "#i-play");
      label.textContent = "播放";
    }
  }

  function updateActiveFrameDom() {
    const strip = $("frame-strip");
    const activeIndex = displayFrame();
    strip.querySelectorAll(".frame-item").forEach(function (item) {
      item.classList.toggle("active", Number(item.dataset.frameIndex) === activeIndex);
    });
  }

  function refreshAll() {
    if (!project) return;
    sanitizeUi();
    syncHeader();
    renderProjectSettings();
    renderStats();
    renderLayers();
    updateTilePaletteActive();
    updateEntityPaletteActive();
    renderAssets();
    renderInspector();
    renderTimeline();
    updateHistoryButtons();
    applyZoom();
    updateHoverHint();
    renderCanvas();
  }

  // ---------------------------------------------------------------------------
  // Editing actions
  // ---------------------------------------------------------------------------
  function selectEntity(id) {
    if (ui.selectedEntityId === id) {
      renderInspector();
      renderCanvas();
      return;
    }
    ui.selectedEntityId = id;
    if (id) {
      const e = entityById(id);
      if (e && e.clip && clipById(e.clip) && ui.activeClipId !== e.clip) {
        ui.activeClipId = e.clip;
        ui.selectedFrame = 0;
        ui.clipFrame = 0;
        ui.playingClip = false;
        renderTimeline();
        ensureLoop();
      }
      // Auto-switch to the entity's object layer if it is not active.
      const l = e ? layerById(e.layerId) : null;
      if (l && ui.activeLayerId !== l.id) {
        ui.activeLayerId = l.id;
        renderLayers();
      }
    }
    renderInspector();
    renderCanvas();
  }

  function findEntityAt(wx, wy) {
    const sc = scene();
    let found = null;
    sc.layers.forEach(function (layer) {
      if (layer.type !== "object" || !layer.visible) return;
      sc.entities.forEach(function (e) {
        if (e.layerId !== layer.id) return;
        if (wx >= e.x && wx <= e.x + e.w && wy >= e.y && wy <= e.y + e.h) found = e;
      });
    });
    return found;
  }

  function ensureEditableTileLayer() {
    const layer = activeLayer();
    if (!layer || layer.type !== "tile") {
      toast("当前图层是对象图层，请切到瓦片图层后绘制", "error");
      return null;
    }
    if (layer.locked) {
      toast("图层已锁定，解锁后才能编辑", "error");
      return null;
    }
    if (!layer.visible) {
      toast("图层已隐藏，显示后才能编辑", "error");
      return null;
    }
    return layer;
  }

  function setTileValue(layer, cx, cy, value) {
    const sc = scene();
    if (cx < 0 || cy < 0 || cx >= sc.cols || cy >= sc.rows) return false;
    const idx = cy * sc.cols + cx;
    if (layer.data[idx] === value) return false;
    layer.data[idx] = value;
    return true;
  }

  function floodFill(layer, cx, cy, value) {
    const sc = scene();
    const cols = sc.cols;
    const rows = sc.rows;
    const idx = cy * cols + cx;
    const old = layer.data[idx];
    if (old === value) return false;
    const stack = [[cx, cy]];
    while (stack.length) {
      const cell = stack.pop();
      const x = cell[0];
      const y = cell[1];
      if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
      const i = y * cols + x;
      if (layer.data[i] !== old) continue;
      layer.data[i] = value;
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    return true;
  }

  function placeEntity(cx, cy) {
    const sc = scene();
    if (sc.entities.length >= LIMITS.entities) {
      toast("实体数量已达上限 " + LIMITS.entities + "，无法继续放置", "error");
      return;
    }
    let layer = activeLayer();
    if (!layer || layer.type !== "object") {
      layer = sc.layers.find(function (l) { return l.type === "object" && l.visible && !l.locked; });
      if (layer) ui.activeLayerId = layer.id;
    }
    if (!layer || layer.type !== "object") {
      toast("没有可用的对象图层；请先新建对象图层", "error");
      return;
    }
    if (layer.locked) { toast("对象图层已锁定，解锁后才能放置实体", "error"); return; }
    if (!layer.visible) { toast("对象图层已隐藏，显示后才能放置实体", "error"); return; }
    const prefab = ui.selectedPrefab;
    const def = Art.PREFABS[prefab] || Art.PREFABS.sign;
    const entity = {
      id: uid("ent"),
      layerId: layer.id,
      prefab: prefab,
      name: def.label,
      x: cx * TILE_PX + Math.round((TILE_PX - def.w) / 2),
      y: cy * TILE_PX + Math.round((TILE_PX - def.h) / 2),
      w: def.w,
      h: def.h,
      rotation: 0,
      scale: 1,
      collider: prefab === "chest" || prefab === "hero",
      trigger: prefab === "flag",
      clip: def.clip || "",
      properties: {}
    };
    applyChange("放置实体 " + def.label, function () {
      sc.entities.push(entity);
      ui.selectedEntityId = entity.id;
      if (entity.clip && clipById(entity.clip)) {
        ui.activeClipId = entity.clip;
        ui.selectedFrame = 0;
        ui.clipFrame = 0;
      }
    });
  }

  function deleteSelectedEntity() {
    const entity = entityById(ui.selectedEntityId);
    if (!entity) return;
    const layer = layerById(entity.layerId);
    if (layer && layer.locked) { toast("图层已锁定，无法删除实体", "error"); return; }
    applyChange("删除实体", function () {
      const sc = scene();
      sc.entities = sc.entities.filter(function (e) { return e.id !== ui.selectedEntityId; });
      ui.selectedEntityId = null;
    });
  }

  function copySelection() {
    const entity = entityById(ui.selectedEntityId);
    if (entity && ui.tool === "select") {
      ui.clipboard = { type: "entity", entity: clone(entity) };
      toast("已复制实体：" + entity.name, "success");
      return;
    }
    if (ui.rectSelection) {
      const layer = ensureEditableTileLayer();
      if (!layer) return;
      const sc = scene();
      const rect = normalizeRect(ui.rectSelection);
      const w = rect.x1 - rect.x0 + 1;
      const h = rect.y1 - rect.y0 + 1;
      const data = [];
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          data.push(layer.data[(rect.y0 + y) * sc.cols + (rect.x0 + x)]);
        }
      }
      ui.clipboard = { type: "tiles", w: w, h: h, data: data };
      toast("已复制 " + w + "×" + h + " 瓦片区域", "success");
      return;
    }
    if (entity) {
      ui.clipboard = { type: "entity", entity: clone(entity) };
      toast("已复制实体：" + entity.name, "success");
      return;
    }
    toast("没有可复制的选区或实体", "");
  }

  function pasteClipboard() {
    if (!ui.clipboard) { toast("剪贴板为空", ""); return; }
    const sc = scene();
    if (ui.clipboard.type === "entity") {
      if (sc.entities.length >= LIMITS.entities) { toast("实体数量已达上限 " + LIMITS.entities, "error"); return; }
      const source = ui.clipboard.entity;
      const targetLayer = layerById(source.layerId);
      if (!targetLayer || targetLayer.locked) { toast("目标图层已锁定，无法粘贴", "error"); return; }
      const copy = clone(source);
      copy.id = uid("ent");
      copy.name = source.name + " 副本";
      copy.x = Math.min(sc.cols * TILE_PX - copy.w, copy.x + TILE_PX);
      copy.y = Math.min(sc.rows * TILE_PX - copy.h, copy.y + TILE_PX);
      applyChange("粘贴实体", function () {
        sc.entities.push(copy);
        ui.selectedEntityId = copy.id;
      });
      toast("已粘贴实体", "success");
      return;
    }
    const layer = ensureEditableTileLayer();
    if (!layer) return;
    const clip = ui.clipboard;
    let baseC = 0;
    let baseR = 0;
    if (ui.rectSelection) {
      const rect = normalizeRect(ui.rectSelection);
      baseC = rect.x0 + 1;
      baseR = rect.y0 + 1;
    } else if (ui.hover) {
      baseC = ui.hover.cx;
      baseR = ui.hover.cy;
    }
    applyChange("粘贴瓦片区域", function () {
      for (let y = 0; y < clip.h; y++) {
        for (let x = 0; x < clip.w; x++) {
          const c = baseC + x;
          const r = baseR + y;
          if (c >= 0 && r >= 0 && c < sc.cols && r < sc.rows) {
            layer.data[r * sc.cols + c] = clip.data[y * clip.w + x];
          }
        }
      }
    });
    ui.rectSelection = {
      x0: Math.max(0, baseC),
      y0: Math.max(0, baseR),
      x1: Math.min(sc.cols - 1, baseC + clip.w - 1),
      y1: Math.min(sc.rows - 1, baseR + clip.h - 1)
    };
    toast("已粘贴 " + clip.w + "×" + clip.h + " 瓦片区域", "success");
  }

  function deleteSelection() {
    if (ui.rectSelection) {
      const layer = ensureEditableTileLayer();
      if (!layer) return;
      const sc = scene();
      const rect = normalizeRect(ui.rectSelection);
      const layerId = layer.id;
      let changed = false;
      for (let r = rect.y0; r <= rect.y1; r++) {
        for (let c = rect.x0; c <= rect.x1; c++) {
          if (layer.data[r * sc.cols + c] !== 0) { changed = true; break; }
        }
        if (changed) break;
      }
      if (!changed) { toast("选区内没有可清除的瓦片", ""); return; }
      applyChange("清除选区瓦片", function () {
        const target = layerById(layerId);
        const cols = sc.cols;
        for (let r = rect.y0; r <= rect.y1; r++) {
          for (let c = rect.x0; c <= rect.x1; c++) {
            target.data[r * cols + c] = 0;
          }
        }
      });
      return;
    }
    if (ui.selectedEntityId) {
      deleteSelectedEntity();
      return;
    }
    toast("没有可删除的选中实体或区域", "");
  }

  function moveLayer(layerId, delta) {
    const sc = scene();
    const idx = sc.layers.findIndex(function (l) { return l.id === layerId; });
    const next = idx + delta;
    if (idx < 0 || next < 0 || next >= sc.layers.length) return;
    applyChange("调整图层顺序", function () {
      const tmp = sc.layers[idx];
      sc.layers[idx] = sc.layers[next];
      sc.layers[next] = tmp;
    });
  }

  function addLayerModal() {
    if (scene().layers.length >= LIMITS.layers) {
      toast("图层数量已达上限 " + LIMITS.layers, "error");
      return;
    }
    openModal(
      "新建图层",
      "<p>选择要新建的图层类型。瓦片图层可绘制图块，对象图层用于放置实体、碰撞体与触发器。</p>",
      [
        { label: "新瓦片图层", cls: "btn btn-sm", action: function () { addLayer("tile"); } },
        { label: "新对象图层", cls: "btn btn-sm", action: function () { addLayer("object"); } },
        { label: "取消", cls: "btn btn-ghost btn-sm" }
      ]
    );
  }

  function addLayer(type) {
    const sc = scene();
    if (sc.layers.length >= LIMITS.layers) { toast("图层数量已达上限 " + LIMITS.layers, "error"); return; }
    const tileIndex = sc.layers.filter(function (l) { return l.type === "tile"; }).length + 1;
    const objectIndex = sc.layers.filter(function (l) { return l.type === "object"; }).length + 1;
    const layer = makeLayer(
      uid("layer"),
      type === "tile" ? "瓦片图层 " + tileIndex : "对象图层 " + objectIndex,
      type,
      type === "tile" ? new Array(sc.cols * sc.rows).fill(0) : null
    );
    const activeIdx = sc.layers.findIndex(function (l) { return l.id === ui.activeLayerId; });
    const insertAt = Math.min(sc.layers.length, Math.max(0, activeIdx + 1));
    applyChange("新建" + (type === "tile" ? "瓦片" : "对象") + "图层", function () {
      sc.layers.splice(insertAt, 0, layer);
      ui.activeLayerId = layer.id;
    });
    toast("已新建图层：" + layer.name, "success");
  }

  function deleteActiveLayer() {
    const sc = scene();
    if (sc.layers.length <= 1) { toast("至少保留一个图层", "error"); return; }
    const layer = activeLayer();
    if (!layer) return;
    const hasEntities = layer.type === "object" && sc.entities.some(function (e) { return e.layerId === layer.id; });
    openModal(
      "删除图层",
      "<p>确定删除图层 <b>" + escapeHtml(layer.name) + "</b> 吗？" +
        (hasEntities ? "该对象图层上的实体也会一并移除。" : (layer.type === "tile" ? "该图层上的瓦片数据会一并移除。" : "")) +
        "</p><p>你可以立即撤销此操作。</p>",
      [
        { label: "删除图层", cls: "btn btn-sm", action: function () {
          applyChange("删除图层", function () {
            sc.layers = sc.layers.filter(function (l) { return l.id !== layer.id; });
            if (layer.type === "object") {
              sc.entities = sc.entities.filter(function (e) { return e.layerId !== layer.id; });
            }
            ui.rectSelection = null;
          });
        } },
        { label: "取消", cls: "btn btn-ghost btn-sm" }
      ]
    );
  }

  function addFrame() {
    const clip = activeClip();
    if (!clip) return;
    if (clip.frames.length >= LIMITS.frames) { toast("当前片段帧数已达上限 " + LIMITS.frames, "error"); return; }
    const current = clip.frames[Math.min(ui.selectedFrame, clip.frames.length - 1)];
    const duration = current ? current.duration : 150;
    applyChange("添加动画帧", function () {
      clip.frames.push({ duration: duration });
      ui.selectedFrame = clip.frames.length - 1;
    });
  }

  function deleteFrame(index) {
    const clip = activeClip();
    if (!clip) return;
    if (clip.frames.length <= 1) { toast("至少保留一帧", "error"); return; }
    applyChange("删除动画帧", function () {
      clip.frames.splice(index, 1);
      ui.selectedFrame = Math.max(0, Math.min(ui.selectedFrame, clip.frames.length - 1));
      ui.clipFrame = Math.max(0, Math.min(ui.clipFrame, clip.frames.length - 1));
    });
  }

  function addClip() {
    if (project.animations.length >= LIMITS.clips) { toast("动画片段数量已达上限 " + LIMITS.clips, "error"); return; }
    const clip = createClip(uid("clip"), "动画 " + (project.animations.length + 1), [150, 150, 150], "loop", { x: 5, y: 12 }, []);
    applyChange("新建动画片段", function () {
      project.animations.push(clip);
      ui.activeClipId = clip.id;
      ui.selectedFrame = 0;
      ui.clipFrame = 0;
    });
    toast("已新建动画片段", "success");
  }

  function deleteActiveClip() {
    if (project.animations.length <= 1) { toast("至少保留一个动画片段", "error"); return; }
    const clip = activeClip();
    if (!clip) return;
    openModal(
      "删除动画片段",
      "<p>确定删除片段 <b>" + escapeHtml(clip.name) + "</b> 吗？引用它的实体将改为“无”动画。</p>",
      [
        { label: "删除片段", cls: "btn btn-sm", action: function () {
          applyChange("删除动画片段", function () {
            project.animations = project.animations.filter(function (c) { return c.id !== clip.id; });
            scene().entities.forEach(function (e) { if (e.clip === clip.id) e.clip = ""; });
            ui.activeClipId = project.animations[0] ? project.animations[0].id : null;
            ui.selectedFrame = 0;
            ui.clipFrame = 0;
            ui.playingClip = false;
          });
          ensureLoop();
        } },
        { label: "取消", cls: "btn btn-ghost btn-sm" }
      ]
    );
  }

  function toggleClipPlay() {
    if (ui.preview.active) return;
    const clip = activeClip();
    if (!clip) return;
    ui.playingClip = !ui.playingClip;
    if (ui.playingClip) {
      if (ui.clipFrame >= clip.frames.length) ui.clipFrame = 0;
      ui.clipAccum = 0;
      ui.clipDir = 1;
    } else {
      ui.selectedFrame = ui.clipFrame;
      renderFrameStrip();
      syncClipFields();
    }
    syncPlayButton();
    ensureLoop();
    renderCanvas();
  }

  function updateClipPlayback(dt) {
    const clip = activeClip();
    if (!clip || !clip.frames.length) {
      ui.playingClip = false;
      syncPlayButton();
      return;
    }
    ui.clipAccum += dt;
    let changed = false;
    let guard = 0;
    while (guard < 64) {
      guard += 1;
      const frame = clip.frames[ui.clipFrame] || clip.frames[0];
      const duration = Math.max(20, frame.duration || 150);
      if (ui.clipAccum < duration) break;
      ui.clipAccum -= duration;
      if (clip.loop === "once") {
        if (ui.clipFrame >= clip.frames.length - 1) {
          ui.playingClip = false;
          ui.selectedFrame = clip.frames.length - 1;
          ui.clipFrame = ui.selectedFrame;
          syncPlayButton();
          updateActiveFrameDom();
          changed = false;
          break;
        }
        ui.clipFrame += 1;
      } else if (clip.loop === "pingpong") {
        if (ui.clipFrame + ui.clipDir >= clip.frames.length || ui.clipFrame + ui.clipDir < 0) {
          ui.clipDir *= -1;
        }
        ui.clipFrame += ui.clipDir;
        ui.clipFrame = Math.max(0, Math.min(clip.frames.length - 1, ui.clipFrame));
      } else {
        ui.clipFrame = (ui.clipFrame + 1) % clip.frames.length;
      }
      changed = true;
    }
    if (changed) {
      updateActiveFrameDom();
      syncClipFields();
    }
  }

  function ensureLoop() {
    const need = ui.preview.active || ui.playingClip;
    if (need && !ui.loopRaf) {
      ui.lastTick = performance.now();
      ui.loopRaf = requestAnimationFrame(loopTick);
    } else if (!need && ui.loopRaf) {
      cancelAnimationFrame(ui.loopRaf);
      ui.loopRaf = 0;
      renderCanvas();
    }
  }

  function loopTick(now) {
    const dt = Math.min(50, Math.max(0, now - ui.lastTick));
    ui.lastTick = now;
    if (ui.preview.active) updatePreview(dt);
    if (ui.playingClip) updateClipPlayback(dt);
    renderCanvas();
    if (ui.preview.active || ui.playingClip) {
      ui.loopRaf = requestAnimationFrame(loopTick);
    } else {
      ui.loopRaf = 0;
    }
  }

  // ---------------------------------------------------------------------------
  // Pointer interaction
  // ---------------------------------------------------------------------------
  function eventToWorld(evt) {
    const canvas = $("editor-canvas");
    const rect = canvas.getBoundingClientRect();
    const sc = scene();
    const x = ((evt.clientX - rect.left) / Math.max(1, rect.width)) * sc.cols * TILE_PX;
    const y = ((evt.clientY - rect.top) / Math.max(1, rect.height)) * sc.rows * TILE_PX;
    return {
      x: x,
      y: y,
      cx: Math.floor(x / TILE_PX),
      cy: Math.floor(y / TILE_PX)
    };
  }

  function clampCellToScene(cell) {
    const sc = scene();
    return {
      cx: Math.max(0, Math.min(sc.cols - 1, cell.cx)),
      cy: Math.max(0, Math.min(sc.rows - 1, cell.cy))
    };
  }

  function onCanvasPointerDown(evt) {
    if (ui.preview.active) return;
    if (evt.button === 1 || ui.spaceDown || ui.tool === "pan") {
      evt.preventDefault();
      const vp = $("canvas-viewport");
      ui.panning = {
        startX: evt.clientX,
        startY: evt.clientY,
        scrollLeft: vp.scrollLeft,
        scrollTop: vp.scrollTop
      };
      $("canvas-stage").classList.add("panning");
      if (evt.target.setPointerCapture) {
        try { evt.target.setPointerCapture(evt.pointerId); } catch (e) { /* ignore */ }
      }
      return;
    }
    if (evt.button !== 0 && evt.button !== 2) return;
    evt.preventDefault();
    closeMenus();
    const pos = eventToWorld(evt);
    const cell = clampCellToScene(pos);

    if (ui.tool === "select") {
      if (evt.button === 2) { selectEntity(null); return; }
      const hit = findEntityAt(pos.x, pos.y);
      selectEntity(hit ? hit.id : null);
      if (hit) {
        const layer = layerById(hit.layerId);
        if (layer && layer.locked) {
          toast("图层已锁定，无法移动实体", "error");
          return;
        }
        ui.dragging = {
          type: "entity",
          entityId: hit.id,
          origX: hit.x,
          origY: hit.y,
          startWorldX: pos.x,
          startWorldY: pos.y,
          moved: false,
          before: snapshot()
        };
        try { evt.target.setPointerCapture(evt.pointerId); } catch (e) { /* ignore */ }
      }
      renderCanvas();
      return;
    }

    if (ui.tool === "entity") {
      if (evt.button === 0) placeEntity(cell.cx, cell.cy);
      return;
    }

    const layer = ensureEditableTileLayer();
    if (!layer) return;
    const erase = evt.button === 2 || ui.tool === "eraser";
    const value = erase ? 0 : ui.brushTile;

    if (ui.tool === "fill") {
      if (evt.button === 0) {
        applyChange("填充瓦片", function () { floodFill(layer, cell.cx, cell.cy, ui.brushTile); });
      }
      return;
    }

    if (ui.tool === "rect") {
      ui.dragging = {
        type: "rect",
        startCx: cell.cx,
        startCy: cell.cy
      };
      ui.rectSelection = { x0: cell.cx, y0: cell.cy, x1: cell.cx, y1: cell.cy };
      try { evt.target.setPointerCapture(evt.pointerId); } catch (e) { /* ignore */ }
      renderCanvas();
      return;
    }

    if (ui.tool === "brush" || ui.tool === "eraser") {
      beginTx(erase ? "擦除瓦片" : "绘制瓦片");
      ui.dragging = {
        type: "paint",
        layerId: layer.id,
        value: value,
        erase: erase,
        visited: {}
      };
      if (setTileValue(layer, cell.cx, cell.cy, value)) renderCanvas();
      ui.dragging.visited[cell.cx + "," + cell.cy] = true;
      ui.hover = cell;
      try { evt.target.setPointerCapture(evt.pointerId); } catch (e) { /* ignore */ }
      renderCanvas();
    }
  }

  function onWindowPointerMove(evt) {
    if (ui.panning) {
      const vp = $("canvas-viewport");
      vp.scrollLeft = ui.panning.scrollLeft - (evt.clientX - ui.panning.startX);
      vp.scrollTop = ui.panning.scrollTop - (evt.clientY - ui.panning.startY);
      return;
    }
    const canvas = $("editor-canvas");
    const isOverCanvas = evt.target === canvas;
    if ((isOverCanvas || ui.dragging) && !ui.preview.active) {
      const pos = eventToWorld(evt);
      const cell = clampCellToScene(pos);
      ui.hover = cell;
      if (ui.dragging && ui.dragging.type === "paint") {
        const layer = layerById(ui.dragging.layerId);
        if (layer) {
          const key = cell.cx + "," + cell.cy;
          if (!ui.dragging.visited[key]) {
            ui.dragging.visited[key] = true;
            if (setTileValue(layer, cell.cx, cell.cy, ui.dragging.value)) renderCanvas();
          }
        }
        return;
      }
      if (ui.dragging && ui.dragging.type === "rect") {
        ui.rectSelection = {
          x0: ui.dragging.startCx,
          y0: ui.dragging.startCy,
          x1: cell.cx,
          y1: cell.cy
        };
        renderCanvas();
        return;
      }
      if (ui.dragging && ui.dragging.type === "entity") {
        const e = entityById(ui.dragging.entityId);
        if (e) {
          let dx = pos.x - ui.dragging.startWorldX;
          let dy = pos.y - ui.dragging.startWorldY;
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) ui.dragging.moved = true;
          let nx = ui.dragging.origX + dx;
          let ny = ui.dragging.origY + dy;
          ui.dragGuides = { v: null, h: null };
          if (project.settings.snap) {
            nx = Math.round(nx / TILE_PX) * TILE_PX;
            ny = Math.round(ny / TILE_PX) * TILE_PX;
          } else {
            // Basic alignment guides against other entities.
            const threshold = 3;
            scene().entities.forEach(function (other) {
              if (other.id === e.id) return;
              const xCandidates = [other.x, other.x + other.w / 2, other.x + other.w];
              const xMine = [nx, nx + e.w / 2, nx + e.w];
              xCandidates.forEach(function (oc, oi) {
                xMine.forEach(function (mc) {
                  if (Math.abs(mc - oc) <= threshold) {
                    nx += oc - mc;
                    ui.dragGuides.v = oc;
                  }
                });
              });
              const yCandidates = [other.y, other.y + other.h / 2, other.y + other.h];
              const yMine = [ny, ny + e.h / 2, ny + e.h];
              yCandidates.forEach(function (oc) {
                yMine.forEach(function (mc) {
                  if (Math.abs(mc - oc) <= threshold) {
                    ny += oc - mc;
                    ui.dragGuides.h = oc;
                  }
                });
              });
            });
            nx = Math.round(nx);
            ny = Math.round(ny);
          }
          e.x = nx;
          e.y = ny;
          $("entity-x").value = Math.round(e.x);
          $("entity-y").value = Math.round(e.y);
          renderCanvas();
        }
        return;
      }
      if (ui.tool === "select") {
        canvas.style.cursor = findEntityAt(pos.x, pos.y) ? "move" : "default";
      } else if (ui.tool === "brush" || ui.tool === "eraser" || ui.tool === "fill") {
        canvas.style.cursor = "crosshair";
      } else if (ui.tool === "entity") {
        canvas.style.cursor = "copy";
      }
      renderCanvas();
      return;
    }
    if (!ui.dragging) {
      if (isOverCanvas) return;
      if (ui.hover) {
        ui.hover = null;
        renderCanvas();
      }
    }
  }

  function onWindowPointerUp(evt) {
    if (ui.panning) {
      ui.panning = null;
      $("canvas-stage").classList.remove("panning");
      return;
    }
    const drag = ui.dragging;
    if (!drag) return;
    ui.dragging = null;
    if (drag.type === "paint") {
      ui.dragGuides = null;
      endTx();
      return;
    }
    if (drag.type === "rect") {
      if (ui.rectSelection) {
        const rect = normalizeRect(ui.rectSelection);
        ui.rectSelection = rect;
      }
      renderCanvas();
      return;
    }
    if (drag.type === "entity") {
      ui.dragGuides = null;
      const e = entityById(drag.entityId);
      if (drag.moved && e) {
        const after = snapshot();
        if (after !== drag.before) {
          pushHistory("移动实体", drag.before, after);
          afterChange();
        }
      } else {
        renderCanvas();
      }
    }
  }

  function onCanvasContextMenu(evt) {
    evt.preventDefault();
  }

  // ---------------------------------------------------------------------------
  // Preview (playtest) mode
  // ---------------------------------------------------------------------------
  function syncPreviewButton() {
    const active = ui.preview.active;
    $("preview-btn-symbol").textContent = active ? "■" : "▶";
    $("preview-btn-label").textContent = active ? "退出预览" : "试玩预览";
    $("preview-hud").hidden = !active;
    const stage = $("canvas-stage");
    stage.classList.toggle("preview", active);
    if (active) {
      stage.className = "canvas-stage preview";
    } else {
      stage.className = "canvas-stage tool-" + ui.tool;
    }
  }

  function enterPreview() {
    if (ui.preview.active) return;
    if (ui.tx) endTx();
    ui.rectSelection = null;
    ui.dragging = null;
    ui.playingClip = false;
    const hero = scene().entities.find(function (e) { return e.prefab === "hero"; });
    const spawnX = hero ? hero.x : 32;
    const spawnY = hero ? hero.y : 32;
    const w = hero ? hero.w : 12;
    const h = hero ? hero.h : 14;
    if (hero && hero.clip && clipById(hero.clip)) {
      ui.activeClipId = hero.clip;
      ui.selectedFrame = 0;
      ui.clipFrame = 0;
    }
    ui.preview = {
      active: true,
      player: { x: spawnX, y: spawnY, w: w, h: h, vx: 0, vy: 0, onGround: false, facing: 1 },
      spawn: { x: spawnX, y: spawnY },
      keys: { left: false, right: false },
      jumpQueued: false,
      animFrame: 0,
      animAccum: 0,
      clock: 0,
      messageUntil: 0,
      lockedMsg: "",
      triggeredId: null
    };
    $("preview-message").textContent = hero ? DEFAULT_PREVIEW_MSG : "场景中没有旅行者实体，已使用临时角色 · " + DEFAULT_PREVIEW_MSG;
    syncPreviewButton();
    syncPlayButton();
    renderTimeline();
    updateHoverHint();
    ensureLoop();
    renderCanvas();
    toast("试玩预览：方向键 / A D 移动，空格 / W / ↑ 跳跃", "");
  }

  function exitPreview() {
    if (!ui.preview.active) return;
    ui.preview.active = false;
    ui.preview.keys.left = false;
    ui.preview.keys.right = false;
    ui.preview.jumpQueued = false;
    ui.preview.player = null;
    syncPreviewButton();
    syncPlayButton();
    updateHoverHint();
    ensureLoop();
    renderCanvas();
  }

  function isSolidCell(cx, cy) {
    const sc = scene();
    if (cx < 0 || cx >= sc.cols || cy >= sc.rows) return true;
    if (cy < 0) return false;
    for (let i = 0; i < sc.layers.length; i++) {
      const layer = sc.layers[i];
      if (!layer.visible || layer.type !== "tile") continue;
      const id = layer.data[cy * sc.cols + cx];
      if (Art.solidTile(id)) return true;
    }
    return false;
  }

  function isWaterCell(cx, cy) {
    const sc = scene();
    if (cx < 0 || cy < 0 || cx >= sc.cols || cy >= sc.rows) return false;
    for (let i = 0; i < sc.layers.length; i++) {
      const layer = sc.layers[i];
      if (!layer.visible || layer.type !== "tile") continue;
      if (Art.isWaterTile(layer.data[cy * sc.cols + cx])) return true;
    }
    return false;
  }

  function solidEntities() {
    const sc = scene();
    const result = [];
    const visibleObjects = {};
    sc.layers.forEach(function (l) { if (l.type === "object" && l.visible) visibleObjects[l.id] = true; });
    sc.entities.forEach(function (e) {
      if (e.prefab === "hero") return;
      if (!visibleObjects[e.layerId]) return;
      if (e.collider) result.push(e);
    });
    return result;
  }

  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function resolveAxis(p, delta, axis) {
    const boxes = solidEntities();
    let guard = 0;
    let collided = false;
    if (axis === "x") p.x += delta; else p.y += delta;
    while (guard < 6) {
      guard += 1;
      let changed = false;
      const sc = scene();
      const minC = Math.floor(p.x / TILE_PX);
      const maxC = Math.floor((p.x + p.w - 0.001) / TILE_PX);
      const minR = Math.floor(p.y / TILE_PX);
      const maxR = Math.floor((p.y + p.h - 0.001) / TILE_PX);
      for (let r = minR; r <= maxR && !changed; r++) {
        for (let c = minC; c <= maxC && !changed; c++) {
          if (!isSolidCell(c, r)) continue;
          collided = true;
          changed = true;
          if (axis === "x") {
            if (delta > 0) p.x = c * TILE_PX - p.w;
            else if (delta < 0) p.x = (c + 1) * TILE_PX;
            p.vx = 0;
          } else {
            if (delta > 0) {
              p.y = r * TILE_PX - p.h;
              p.vy = 0;
              p.onGround = true;
            } else if (delta < 0) {
              p.y = (r + 1) * TILE_PX;
              p.vy = 0;
            }
          }
        }
      }
      if (!changed) {
        for (let i = 0; i < boxes.length; i++) {
          const box = boxes[i];
          if (!overlaps(p, { x: box.x, y: box.y, w: box.w, h: box.h })) continue;
          collided = true;
          changed = true;
          if (axis === "x") {
            if (delta > 0) p.x = box.x - p.w;
            else if (delta < 0) p.x = box.x + box.w;
            p.vx = 0;
          } else {
            if (delta > 0) {
              p.y = box.y - p.h;
              p.vy = 0;
              p.onGround = true;
            } else if (delta < 0) {
              p.y = box.y + box.h;
              p.vy = 0;
            }
          }
          break;
        }
      }
      if (!changed) break;
    }
    return collided;
  }

  function updatePreview(dt) {
    const pv = ui.preview;
    if (!pv || !pv.active || !pv.player) return;
    const p = pv.player;
    const sc = scene();
    pv.clock += dt;
    const ms = dt;

    // Horizontal input
    const dir = (pv.keys.right ? 1 : 0) - (pv.keys.left ? 1 : 0);
    const accel = 900;
    const maxSpeed = 108;
    if (dir !== 0) {
      p.vx += dir * accel * (dt / 1000);
      p.vx = Math.max(-maxSpeed, Math.min(maxSpeed, p.vx));
      p.facing = dir;
    } else {
      const friction = 1300 * (dt / 1000);
      if (Math.abs(p.vx) <= friction) p.vx = 0;
      else p.vx -= Math.sign(p.vx) * friction;
    }
    // Jump
    if (pv.jumpQueued) {
      if (p.onGround) {
        p.vy = -245;
        p.onGround = false;
      }
      pv.jumpQueued = false;
    }
    // Gravity
    p.vy = Math.min(380, p.vy + 780 * (dt / 1000));

    p.onGround = false;
    resolveAxis(p, p.vx * (dt / 1000), "x");
    resolveAxis(p, p.vy * (dt / 1000), "y");

    // Keep player inside horizontal bounds (tile collisions usually handle this).
    if (p.x < -p.w) p.x = 0;

    // Water hazard & falling out of bounds
    let inWater = false;
    const centerC = Math.floor((p.x + p.w / 2) / TILE_PX);
    const footR = Math.floor((p.y + p.h - 2) / TILE_PX);
    if (isWaterCell(centerC, footR) || isWaterCell(Math.floor(p.x / TILE_PX), footR) || isWaterCell(Math.floor((p.x + p.w - 1) / TILE_PX), footR)) {
      inWater = true;
    }
    if (inWater || p.y > sc.rows * TILE_PX + 48) {
      p.x = pv.spawn.x;
      p.y = pv.spawn.y;
      p.vx = 0;
      p.vy = 0;
      p.onGround = false;
      pv.lockedMsg = inWater ? "落水了，已回到出生点" : "掉出关卡边界，已回到出生点";
      pv.messageUntil = pv.clock + 1300;
    }

    // Triggers
    const triggerBoxes = [];
    const visibleObjects = {};
    sc.layers.forEach(function (l) { if (l.type === "object" && l.visible) visibleObjects[l.id] = true; });
    sc.entities.forEach(function (e) {
      if (visibleObjects[e.layerId] && e.trigger && overlaps(p, { x: e.x, y: e.y, w: e.w, h: e.h })) triggerBoxes.push(e);
    });
    const triggered = triggerBoxes.length ? triggerBoxes[0] : null;
    pv.triggeredId = triggered ? triggered.id : null;
    let msg = DEFAULT_PREVIEW_MSG;
    if (pv.clock < pv.messageUntil) msg = pv.lockedMsg;
    else if (triggered) msg = "触发区域：" + triggered.name + "（" + triggered.prefab + "）";
    const msgEl = $("preview-message");
    if (msgEl.textContent !== msg) msgEl.textContent = msg;

    // Animation frame
    const hero = sc.entities.find(function (e) { return e.prefab === "hero"; });
    const clip = clipById(hero && hero.clip) || activeClip();
    const frameCount = clip && clip.frames.length ? clip.frames.length : 4;
    pv.animAccum += dt;
    const currentDuration = clip && clip.frames.length ? Math.max(20, clip.frames[pv.animFrame % frameCount].duration) : 140;
    if (pv.animAccum >= currentDuration) {
      pv.animAccum = 0;
      pv.animFrame = (pv.animFrame + 1) % frameCount;
    }
    if (Math.abs(p.vx) > 8) {
      // Slightly speed up animation while walking by advancing accumulator.
      pv.animAccum += dt * 0.6;
    }
  }

  // ---------------------------------------------------------------------------
  // Imports and exports
  // ---------------------------------------------------------------------------
  function projectSlug() {
    return (project.name || "pixel-tessera").replace(/[\\/:*?"<>|]+/g, "-").trim() || "pixel-tessera";
  }

  function exportProjectFile() {
    downloadText(projectSlug() + ".ptproj", JSON.stringify(project, null, 2), "application/json;charset=utf-8");
    toast("已下载项目文件 " + projectSlug() + ".ptproj", "success");
  }

  function exportNeutralJSON() {
    const sc = scene();
    const neutral = {
      schema_version: project.schema_version,
      scene: {
        id: sc.id,
        name: sc.name,
        cols: sc.cols,
        rows: sc.rows,
        tile_size: sc.tile_size,
        bounds: sc.bounds
      },
      layers: sc.layers.map(function (l) {
        return l.type === "tile"
          ? { id: l.id, name: l.name, type: "tile", visible: l.visible, locked: l.locked, data: l.data.slice() }
          : { id: l.id, name: l.name, type: "object", visible: l.visible, locked: l.locked };
      }),
      entities: sc.entities.map(function (e) {
        const components = [];
        if (e.collider) components.push({ type: "Collider", width: e.w, height: e.h });
        if (e.trigger) components.push({ type: "Trigger", width: e.w, height: e.h });
        if (e.clip) components.push({ type: "Animator", clip: e.clip });
        return {
          id: e.id,
          name: e.name,
          prefab: e.prefab,
          layer: e.layerId,
          transform: { x: e.x, y: e.y, w: e.w, h: e.h, rotation: e.rotation, scale: e.scale },
          components: components,
          properties: e.properties || {}
        };
      }),
      assets: project.assets,
      animations: project.animations.map(function (c) {
        return {
          id: c.id,
          name: c.name,
          frames: c.frames.map(function (f) { return { duration: f.duration }; }),
          loop: c.loop,
          anchor: { x: c.anchor.x, y: c.anchor.y },
          events: c.events.slice()
        };
      })
    };
    downloadText(projectSlug() + "-scene.json", JSON.stringify(neutral, null, 2), "application/json;charset=utf-8");
    toast("已导出中性 JSON：scene.json", "success");
  }

  function mbtString(value) {
    return '"' + String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "") + '"';
  }

  function exportMoonBitModule() {
    const sc = scene();
    const lines = [];
    lines.push("// Generated by PixelTessera — schema v" + project.schema_version);
    lines.push("// Source project: " + project.name);
    lines.push("// Copyright (c) 2026 苹果喵喵 · MIT License (see LICENSE)");
    lines.push("");
    lines.push("pub struct EntityDef {");
    lines.push("  id : String");
    lines.push("  name : String");
    lines.push("  prefab : String");
    lines.push("  layer : String");
    lines.push("  x : Int");
    lines.push("  y : Int");
    lines.push("  width : Int");
    lines.push("  height : Int");
    lines.push("  rotation : Int");
    lines.push("  scale : Double");
    lines.push("  collider : Bool");
    lines.push("  trigger : Bool");
    lines.push("  clip : String");
    lines.push("}");
    lines.push("");
    lines.push("pub struct TileLayerDef {");
    lines.push("  id : String");
    lines.push("  name : String");
    lines.push("  visible : Bool");
    lines.push("  locked : Bool");
    lines.push("  data : Array[Int]");
    lines.push("}");
    lines.push("");
    lines.push("pub struct FrameDef {");
    lines.push("  duration : Int");
    lines.push("}");
    lines.push("");
    lines.push("pub struct AnimationDef {");
    lines.push("  id : String");
    lines.push("  name : String");
    lines.push("  loop : String");
    lines.push("  anchor_x : Int");
    lines.push("  anchor_y : Int");
    lines.push("  frames : Array[FrameDef]");
    lines.push("  events : Array[String]");
    lines.push("}");
    lines.push("");
    lines.push("pub struct SceneData {");
    lines.push("  schema_version : Int");
    lines.push("  name : String");
    lines.push("  cols : Int");
    lines.push("  rows : Int");
    lines.push("  tile_size : Int");
    lines.push("  layers : Array[TileLayerDef]");
    lines.push("  entities : Array[EntityDef]");
    lines.push("  animations : Array[AnimationDef]");
    lines.push("}");
    lines.push("");
    lines.push("pub let schema_version : Int = " + project.schema_version);
    lines.push("pub let scene_name : String = " + mbtString(sc.name));
    lines.push("pub let scene_cols : Int = " + sc.cols);
    lines.push("pub let scene_rows : Int = " + sc.rows);
    lines.push("pub let tile_size : Int = " + sc.tile_size);
    lines.push("");
    const tileLayers = sc.layers.filter(function (l) { return l.type === "tile"; });
    lines.push("pub let tile_layers : Array[TileLayerDef] = [");
    tileLayers.forEach(function (l) {
      lines.push("  {");
      lines.push("    id: " + mbtString(l.id) + ",");
      lines.push("    name: " + mbtString(l.name) + ",");
      lines.push("    visible: " + (l.visible ? "true" : "false") + ",");
      lines.push("    locked: " + (l.locked ? "true" : "false") + ",");
      lines.push("    data: [" + l.data.join(", ") + "],");
      lines.push("  },");
    });
    lines.push("]");
    lines.push("");
    lines.push("pub let entities : Array[EntityDef] = [");
    sc.entities.forEach(function (e) {
      lines.push("  {");
      lines.push("    id: " + mbtString(e.id) + ",");
      lines.push("    name: " + mbtString(e.name) + ",");
      lines.push("    prefab: " + mbtString(e.prefab) + ",");
      lines.push("    layer: " + mbtString(e.layerId) + ",");
      lines.push("    x: " + Math.round(e.x) + ",");
      lines.push("    y: " + Math.round(e.y) + ",");
      lines.push("    width: " + Math.round(e.w) + ",");
      lines.push("    height: " + Math.round(e.h) + ",");
      lines.push("    rotation: " + Math.round(e.rotation || 0) + ",");
      lines.push("    scale: " + Number(e.scale || 1).toFixed(2) + ",");
      lines.push("    collider: " + (e.collider ? "true" : "false") + ",");
      lines.push("    trigger: " + (e.trigger ? "true" : "false") + ",");
      lines.push("    clip: " + mbtString(e.clip || "") + ",");
      lines.push("  },");
    });
    lines.push("]");
    lines.push("");
    lines.push("pub let animations : Array[AnimationDef] = [");
    project.animations.forEach(function (c) {
      lines.push("  {");
      lines.push("    id: " + mbtString(c.id) + ",");
      lines.push("    name: " + mbtString(c.name) + ",");
      lines.push("    loop: " + mbtString(c.loop) + ",");
      lines.push("    anchor_x: " + Math.round(c.anchor.x) + ",");
      lines.push("    anchor_y: " + Math.round(c.anchor.y) + ",");
      lines.push("    frames: [" + c.frames.map(function (f) { return "{ duration: " + Math.round(f.duration) + " }"; }).join(", ") + "],");
      lines.push("    events: [" + (c.events || []).map(mbtString).join(", ") + "],");
      lines.push("  },");
    });
    lines.push("]");
    lines.push("");
    lines.push("pub fn load() -> SceneData {");
    lines.push("  {");
    lines.push("    schema_version: schema_version,");
    lines.push("    name: scene_name,");
    lines.push("    cols: scene_cols,");
    lines.push("    rows: scene_rows,");
    lines.push("    tile_size: tile_size,");
    lines.push("    layers: tile_layers,");
    lines.push("    entities: entities,");
    lines.push("    animations: animations,");
    lines.push("  }");
    lines.push("}");
    lines.push("");
    downloadText(projectSlug() + "-scene_data.mbt", lines.join("\n"), "text/plain;charset=utf-8");
    toast("已导出 MoonBit 数据模块 " + projectSlug() + "-scene_data.mbt", "success");
  }

  function exportTiledJSON() {
    const sc = scene();
    const layers = [];
    let layerId = 1;
    let objectId = 1;
    sc.layers.forEach(function (l) {
      if (l.type === "tile") {
        layers.push({
          id: layerId++,
          name: l.name,
          type: "tilelayer",
          visible: l.visible,
          locked: l.locked,
          opacity: 1,
          x: 0,
          y: 0,
          width: sc.cols,
          height: sc.rows,
          data: l.data.map(function (v) { return v > 0 ? v : 0; })
        });
      } else {
        const objects = sc.entities.filter(function (e) { return e.layerId === l.id; }).map(function (e) {
          return {
            id: objectId++,
            name: e.name,
            type: e.prefab,
            x: e.x,
            y: e.y,
            width: e.w,
            height: e.h,
            rotation: e.rotation || 0,
            visible: true,
            properties: [
              { name: "collider", type: "bool", value: !!e.collider },
              { name: "trigger", type: "bool", value: !!e.trigger },
              { name: "clip", type: "string", value: e.clip || "" },
              { name: "scale", type: "float", value: e.scale || 1 }
            ]
          };
        });
        layers.push({
          id: layerId++,
          name: l.name,
          type: "objectgroup",
          visible: l.visible,
          locked: l.locked,
          opacity: 1,
          x: 0,
          y: 0,
          draworder: "topdown",
          objects: objects
        });
      }
    });
    const tiled = {
      type: "map",
      version: "1.10",
      tiledversion: "1.10.2",
      orientation: "orthogonal",
      renderorder: "right-down",
      infinite: false,
      width: sc.cols,
      height: sc.rows,
      tilewidth: sc.tile_size,
      tileheight: sc.tile_size,
      nextlayerid: layerId,
      nextobjectid: objectId,
      tilesets: [{
        firstgid: 1,
        name: "PixelTessera Tiles",
        image: "atlas/pixel-tiles.png",
        imagewidth: 128,
        imageheight: 32,
        tilewidth: 16,
        tileheight: 16,
        tilecount: 8,
        columns: 8
      }],
      layers: layers
    };
    downloadText(projectSlug() + "-tiled.json", JSON.stringify(tiled, null, 2), "application/json;charset=utf-8");
    toast("已导出 Tiled JSON：" + projectSlug() + "-tiled.json", "success");
  }

  function inferPrefabFromName(name, type, props) {
    const text = (String(name || "") + " " + String(type || "")).toLowerCase();
    if (/hero|player|角色|玩家|旅行/.test(text)) return "hero";
    if (/bat|蝠/.test(text)) return "bat";
    if (/crystal|晶/.test(text)) return "crystal";
    if (/lantern|灯/.test(text)) return "lantern";
    if (/slime|怪|史莱姆/.test(text)) return "slime";
    if (/chest|宝箱|箱/.test(text)) return "chest";
    if (/flag|check|trigger|检查|触发/.test(text)) return "flag";
    if (/orb|能量|光球/.test(text)) return "orb";
    void props;
    return "sign";
  }

  function importTiledData(data, baseName) {
    if (!data || typeof data !== "object" || !Array.isArray(data.layers)) {
      throw new Error("不是有效的 Tiled JSON：缺少 layers 数组");
    }
    const width = Number(data.width);
    const height = Number(data.height);
    if (!Number.isFinite(width) || !Number.isFinite(height) || width < LIMITS.minCols || width > LIMITS.maxCols || height < LIMITS.minRows || height > LIMITS.maxRows) {
      throw new Error("Tiled 地图尺寸 " + width + "×" + height + " 超出当前支持范围（" + LIMITS.minCols + "–" + LIMITS.maxCols + " 列，" + LIMITS.minRows + "–" + LIMITS.maxRows + " 行）");
    }
    const notes = [];
    const tileWidth = Number(data.tilewidth) || 16;
    if (tileWidth !== TILE_PX || (Number(data.tileheight) || 16) !== TILE_PX) {
      notes.push("瓦片尺寸 " + tileWidth + "×" + (data.tileheight || 16) + " 已按内部 16×16 归一化。");
    }
    if (data.infinite === true) notes.push("无限地图（infinite）已按固定尺寸截取为 " + width + "×" + height + "。");
    const layers = [];
    const entities = [];
    let tileLayerCount = 0;
    let objectLayerCount = 0;
    let gidOobCount = 0;
    data.layers.forEach(function (layer, idx) {
      if (!layer || typeof layer !== "object") return;
      if (layer.type === "tilelayer" && Array.isArray(layer.data)) {
        if (tileLayerCount >= LIMITS.layers - 1) {
          notes.push("瓦片图层“" + (layer.name || idx) + "”超出图层上限，已跳过。");
          return;
        }
        const mapped = new Array(width * height).fill(0);
        layer.data.forEach(function (gid, i) {
          if (i >= mapped.length) return;
          const raw = Number(gid) || 0;
          if (raw <= 0) return;
          const index = raw - 1;
          if (index >= TILE_KINDS) gidOobCount++;
          mapped[i] = (index % TILE_KINDS) + 1;
        });
        layers.push({
          id: layer.id ? "tiled-layer-" + layer.id : uid("layer"),
          name: layer.name || ("瓦片图层 " + (tileLayerCount + 1)),
          type: "tile",
          visible: layer.visible !== false,
          locked: layer.locked === true,
          data: mapped
        });
        tileLayerCount++;
      } else if (layer.type === "objectgroup" && Array.isArray(layer.objects)) {
        objectLayerCount++;
        const layerId = layer.id ? "tiled-objects-" + layer.id : uid("layer");
        layers.push({
          id: layerId,
          name: layer.name || "实体",
          type: "object",
          visible: layer.visible !== false,
          locked: layer.locked === true
        });
        layer.objects.forEach(function (obj) {
          if (!obj || typeof obj !== "object") return;
          if (entities.length >= LIMITS.entities) return;
          const props = {};
          if (Array.isArray(obj.properties)) {
            obj.properties.forEach(function (p) { if (p && p.name) props[p.name] = p.value; });
          }
          const prefab = inferPrefabFromName(obj.name, obj.type, props);
          const def = Art.PREFABS[prefab];
          const w = Number(obj.width) > 0 ? Number(obj.width) : def.w;
          const h = Number(obj.height) > 0 ? Number(obj.height) : def.h;
          const hasTriggerType = /trigger|触发/i.test(String(obj.type || "") + " " + String(obj.name || ""));
          entities.push({
            id: uid("ent"),
            layerId: layerId,
            prefab: prefab,
            name: obj.name ? String(obj.name) : def.label,
            x: Number(obj.x) || 0,
            y: Number(obj.y) || 0,
            w: Math.round(w) || def.w,
            h: Math.round(h) || def.h,
            rotation: Number(obj.rotation) || 0,
            scale: 1,
            collider: props.collider === true || (!hasTriggerType && prefab === "chest"),
            trigger: props.trigger === true || hasTriggerType,
            clip: def.clip || "",
            properties: props
          });
        });
      } else if (layer.type === "group") {
        notes.push("嵌套分组图层“" + (layer.name || idx) + "”未展开，其内容被忽略。");
      }
    });
    if (!tileLayerCount) {
      layers.unshift(makeLayer(uid("layer"), "地面", "tile", new Array(width * height).fill(0)));
      notes.push("未找到瓦片图层，已创建空白地面图层。");
    }
    if (!objectLayerCount) {
      layers.push(makeLayer(uid("layer"), "实体", "object", null));
    }
    if (layers.length > LIMITS.layers) {
      throw new Error("导入的图层数量超过上限 " + LIMITS.layers);
    }
    if (gidOobCount > 0) notes.push(gidOobCount + " 个图块 GID 超出内置 " + TILE_KINDS + " 种图块范围，已按 " + TILE_KINDS + " 循环映射。");
    const tileset = Array.isArray(data.tilesets) && data.tilesets.length ? data.tilesets[0] : null;
    if (tileset) {
      notes.push("外部 tileset 图像未导入；统一映射为内置 " + TILE_KINDS + " 种图块，原图集记录在资源表中并标记为缺失。");
    } else {
      notes.push("源文件未包含 tileset 信息，使用内置图块。");
    }
    const assets = makeBuiltinAssets();
    if (tileset) {
      assets.push({
        id: "tiled-tileset",
        name: tileset.name || "Tiled 图集",
        path: tileset.image || tileset.source || "tileset.png",
        kind: "tile-atlas",
        builtin: false,
        missing: true
      });
    }
    const projectName = (baseName || "").trim() || project.name || "导入项目";
    return {
      project: normalizeProject({
        format: "pixel-tessera-project",
        schema_version: 1,
        name: projectName,
        scenes: [{
          id: "scene-1",
          name: projectName,
          cols: width,
          rows: height,
          tile_size: TILE_PX,
          layers: layers,
          entities: entities,
          bounds: { width: width * TILE_PX, height: height * TILE_PX }
        }],
        animations: project.animations && project.animations.length ? project.animations : createSampleProject().animations,
        assets: assets,
        settings: { grid: true, snap: true, showColliders: true }
      }),
      notes: notes
    };
  }

  function importAsepriteData(data, baseName) {
    if (!data || typeof data !== "object") throw new Error("不是有效的 Aseprite JSON");
    const rawFrames = data.frames;
    let durations = [];
    if (Array.isArray(rawFrames)) {
      durations = rawFrames.map(function (f) {
        const d = Number(f && f.duration);
        return Number.isFinite(d) ? d : 150;
      });
    } else if (rawFrames && typeof rawFrames === "object") {
      Object.keys(rawFrames).forEach(function (key) {
        const d = Number(rawFrames[key] && rawFrames[key].duration);
        durations.push(Number.isFinite(d) ? d : 150);
      });
    }
    if (!durations.length) throw new Error("Aseprite JSON 中没有 frames 帧数据");
    if (durations.length > LIMITS.frames) {
      throw new Error("Aseprite 动画帧数 " + durations.length + " 超过上限 " + LIMITS.frames);
    }
    const meta = data.meta && typeof data.meta === "object" ? data.meta : {};
    const tags = Array.isArray(meta.frameTags) ? meta.frameTags : [];
    const tag = tags[0] && typeof tags[0] === "object" ? tags[0] : null;
    const notes = [];
    const clipName = (tag && tag.name) || baseName || ("导入动画 " + (project.animations.length + 1));
    let loop = "loop";
    if (tag && tag.direction === "pingpong") loop = "pingpong";
    else if (tag && (tag.direction === "forward" || tag.direction === "reverse")) loop = "loop";
    else if (meta && meta.loop === false) loop = "once";
    const clip = createClip(uid("clip"), String(clipName), durations.map(function (d) {
      return Math.max(20, Math.min(2000, Math.round(d)));
    }), loop, { x: 5, y: 12 }, []);
    if (tags.length > 1) notes.push("共发现 " + tags.length + " 个标签，仅导入首个标签“" + clipName + "”。");
    if (tags.length === 0) notes.push("未发现 frameTags，使用文件名作为片段名称。");
    notes.push("已导入帧数量与帧时长；帧图像仍使用内置像素精灵渲染。");
    if (rawFrames && !Array.isArray(rawFrames)) notes.push("frames 对象已按文件顺序解析。");
    if (meta && meta.slices) notes.push("meta.slices 切片信息未导入（V1 不支持切片）。");
    if (meta && meta.layers) notes.push("meta.layers 图层信息未导入。");
    return { clip: clip, notes: notes };
  }

  function loadNewProject(newProject, message, clearHistory) {
    if (ui.preview.active) exitPreview();
    if (ui.tx) { ui.tx = null; }
    project = newProject;
    if (clearHistory) {
      history.undo = [];
      history.redo = [];
    }
    ui.selectedEntityId = null;
    ui.rectSelection = null;
    ui.playingClip = false;
    ui.clipFrame = 0;
    ui.selectedFrame = 0;
    ui.selectedFrame = 0;
    ui.activeLayerId = null;
    ui.activeClipId = null;
    ensureLoop();
    refreshAll();
    updateSaveStatus("正在编辑…");
    scheduleAutosave();
    if (message) toast(message, "success");
  }

  function showReportModal(title, summary, notes) {
    const body = "<p>" + escapeHtml(summary) + "</p>" +
      (notes && notes.length ? "<ul>" + notes.map(function (n) { return "<li>" + escapeHtml(n) + "</li>"; }).join("") + "</ul>" : "") +
      "<p style=\"margin-top:10px;color:#8b7a66\">导入只支持固定子集；未识别字段已在此报告，不会静默丢失。</p>";
    openModal(title, body, [{ label: "知道了", cls: "btn btn-primary btn-sm" }]);
  }

  function readFileAsText(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || "")); };
      reader.onerror = function () { reject(new Error("无法读取文件")); };
      reader.readAsText(file, "utf-8");
    });
  }

  function handleProjectFile(file) {
    if (!file) return;
    readFileAsText(file).then(function (text) {
      let data;
      try { data = JSON.parse(text); } catch (err) {
        openModal("打开失败", "<p>项目文件不是有效的 JSON：" + escapeHtml(err.message) + "</p>");
        return;
      }
      try {
        const normalized = normalizeProject(data);
        loadNewProject(normalized, "已打开项目：" + normalized.name, true);
        if (Number(data.schema_version) !== 1) {
          openModal("schema 版本提示", "<p>文件 schema_version 为 <code>" + escapeHtml(String(data.schema_version)) + "</code>，当前编辑器为 <code>1</code>。已尽量按兼容方式载入，请检查字段与导出结果。</p>");
        }
      } catch (err) {
        openModal("打开失败", "<p>无法载入项目：" + escapeHtml(err.message) + "</p>");
      }
    }).catch(function (err) {
      openModal("打开失败", "<p>" + escapeHtml(err.message) + "</p>");
    });
  }

  function handleTiledFile(file) {
    if (!file) return;
    const baseName = file.name.replace(/\.[^.]+$/, "");
    readFileAsText(file).then(function (text) {
      let data;
      try { data = JSON.parse(text); } catch (err) {
        openModal("Tiled 导入失败", "<p>文件不是有效的 JSON：" + escapeHtml(err.message) + "</p>");
        return;
      }
      try {
        const result = importTiledData(data, baseName);
        const before = snapshot();
        loadNewProject(result.project, "", true);
        // Keep this import undoable if possible: replace history with a before/after pair for this project load.
        history.undo = [{ label: "导入 Tiled JSON", before: before, after: snapshot() }];
        history.redo = [];
        updateHistoryButtons();
        saveLocal(true);
        showReportModal("Tiled JSON 导入完成", "已导入 " + result.project.scenes[0].cols + "×" + result.project.scenes[0].rows + " 地图、图层与对象。", result.notes);
      } catch (err) {
        openModal("Tiled 导入失败", "<p>" + escapeHtml(err.message) + "</p>");
      }
    }).catch(function (err) {
      openModal("Tiled 导入失败", "<p>" + escapeHtml(err.message) + "</p>");
    });
  }

  function handleAsepriteFile(file) {
    if (!file) return;
    const baseName = file.name.replace(/\.[^.]+$/, "");
    readFileAsText(file).then(function (text) {
      let data;
      try { data = JSON.parse(text); } catch (err) {
        openModal("Aseprite 导入失败", "<p>文件不是有效的 JSON：" + escapeHtml(err.message) + "</p>");
        return;
      }
      try {
        if (project.animations.length >= LIMITS.clips) {
          openModal("Aseprite 导入失败", "<p>动画片段数量已达上限 " + LIMITS.clips + "，无法继续导入。</p>");
          return;
        }
        const result = importAsepriteData(data, baseName);
        applyChange("导入 Aseprite JSON", function () {
          project.animations.push(result.clip);
          ui.activeClipId = result.clip.id;
          ui.selectedFrame = 0;
          ui.clipFrame = 0;
          ui.playingClip = false;
        });
        showReportModal("Aseprite JSON 导入完成", "已创建动画片段“" + result.clip.name + "”，共 " + result.clip.frames.length + " 帧。", result.notes);
      } catch (err) {
        openModal("Aseprite 导入失败", "<p>" + escapeHtml(err.message) + "</p>");
      }
    }).catch(function (err) {
      openModal("Aseprite 导入失败", "<p>" + escapeHtml(err.message) + "</p>");
    });
  }

  // ---------------------------------------------------------------------------
  // Keyboard shortcuts
  // ---------------------------------------------------------------------------
  function isTextInput(target) {
    if (!target) return false;
    const tag = target.tagName ? target.tagName.toLowerCase() : "";
    return tag === "input" || tag === "textarea" || tag === "select" || target.isContentEditable;
  }

  function nudgeSelected(dx, dy) {
    const e = entityById(ui.selectedEntityId);
    if (!e) return;
    const layer = layerById(e.layerId);
    if (layer && layer.locked) { toast("图层已锁定，无法移动实体", "error"); return; }
    applyChange("微调实体位置", function () {
      e.x = Math.round(e.x + dx);
      e.y = Math.round(e.y + dy);
    });
  }

  function onKeyDown(evt) {
    if (!$("modal-backdrop").hidden) {
      if (evt.key === "Escape") {
        evt.preventDefault();
        closeModal();
      }
      return;
    }
    if (isTextInput(evt.target)) {
      if (evt.key === "Escape") evt.target.blur();
      return;
    }
    if (ui.preview.active) {
      const key = evt.key;
      if (key === "Escape" || key === "p" || key === "P") {
        evt.preventDefault();
        exitPreview();
        return;
      }
      if (key === "ArrowLeft" || key === "a" || key === "A") { ui.preview.keys.left = true; evt.preventDefault(); return; }
      if (key === "ArrowRight" || key === "d" || key === "D") { ui.preview.keys.right = true; evt.preventDefault(); return; }
      if (key === " " || key === "ArrowUp" || key === "w" || key === "W") {
        if (!evt.repeat) ui.preview.jumpQueued = true;
        evt.preventDefault();
        return;
      }
      return;
    }
    if (evt.key === " " || evt.code === "Space") {
      ui.spaceDown = true;
      $("canvas-stage").classList.add("tool-pan");
      evt.preventDefault();
      return;
    }
    const key = evt.key;
    const lower = key.length === 1 ? key.toLowerCase() : key;
    const mod = evt.ctrlKey || evt.metaKey;
    if (mod) {
      if (lower === "z") {
        evt.preventDefault();
        if (evt.shiftKey) redo(); else undo();
        return;
      }
      if (lower === "y") {
        evt.preventDefault();
        redo();
        return;
      }
      if (lower === "s") {
        evt.preventDefault();
        saveLocal(false);
        return;
      }
      if (lower === "c") {
        evt.preventDefault();
        copySelection();
        return;
      }
      if (lower === "v") {
        evt.preventDefault();
        pasteClipboard();
        return;
      }
      return;
    }
    if (evt.key === "Escape") {
      if (ui.dragging) return;
      if (ui.rectSelection) { ui.rectSelection = null; renderCanvas(); return; }
      if (ui.selectedEntityId) { selectEntity(null); return; }
      return;
    }
    if (key === "Delete" || key === "Backspace") {
      evt.preventDefault();
      deleteSelection();
      return;
    }
    if (key === "Enter") {
      evt.preventDefault();
      toggleClipPlay();
      return;
    }
    if (key === "ArrowLeft" || key === "ArrowRight" || key === "ArrowUp" || key === "ArrowDown") {
      if (!ui.selectedEntityId) return;
      evt.preventDefault();
      const step = evt.shiftKey ? 8 : 1;
      if (key === "ArrowLeft") nudgeSelected(-step, 0);
      else if (key === "ArrowRight") nudgeSelected(step, 0);
      else if (key === "ArrowUp") nudgeSelected(0, -step);
      else if (key === "ArrowDown") nudgeSelected(0, step);
      return;
    }
    if (key === "+" || key === "=") { evt.preventDefault(); zoomBy(1); return; }
    if (key === "-" || key === "_") { evt.preventDefault(); zoomBy(-1); return; }
    if (lower === "v") { setTool("select"); return; }
    if (lower === "b") { setTool("brush"); return; }
    if (lower === "e") { setTool("eraser"); return; }
    if (lower === "g") { setTool("fill"); return; }
    if (lower === "m") { setTool("rect"); return; }
    if (lower === "h") { setTool("pan"); return; }
    if (lower === "x") { setTool("entity"); return; }
    if (lower === "p") { evt.preventDefault(); enterPreview(); return; }
  }

  function onKeyUp(evt) {
    if (evt.key === " " || evt.code === "Space") {
      ui.spaceDown = false;
      if (!ui.preview.active && ui.tool !== "pan") $("canvas-stage").classList.remove("tool-pan");
      if (ui.preview.active) evt.preventDefault();
    }
    if (ui.preview.active) {
      const key = evt.key;
      if (key === "ArrowLeft" || key === "a" || key === "A") ui.preview.keys.left = false;
      if (key === "ArrowRight" || key === "d" || key === "D") ui.preview.keys.right = false;
    }
  }

  // ---------------------------------------------------------------------------
  // Menus, bindings, init
  // ---------------------------------------------------------------------------
  function closeMenus() {
    document.querySelectorAll(".menu-wrap.open").forEach(function (wrap) {
      wrap.classList.remove("open");
      const btn = wrap.querySelector("button[aria-haspopup]");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function bindMenu(wrapId) {
    const wrap = $(wrapId);
    const btn = wrap.querySelector("button[aria-haspopup]");
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      const willOpen = !wrap.classList.contains("open");
      closeMenus();
      if (willOpen) {
        wrap.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
    wrap.querySelectorAll(".menu-panel button").forEach(function (item) {
      item.addEventListener("click", function (ev) {
        ev.stopPropagation();
        closeMenus();
        handleAction(item.dataset.action);
      });
    });
  }

  function handleAction(action) {
    if (action === "new") {
      openModal("新建项目", "<p>新建空白项目会替换当前编辑内容。需要保留当前项目时，请先另存为项目文件。</p>", [
        { label: "新建空白项目", cls: "btn btn-primary btn-sm", action: function () {
          loadNewProject(createBlankProject(), "已新建空白项目", true);
        } },
        { label: "取消", cls: "btn btn-ghost btn-sm" }
      ]);
    } else if (action === "open-project") {
      $("file-project").click();
    } else if (action === "save-local") {
      saveLocal(false);
    } else if (action === "download-project") {
      exportProjectFile();
    } else if (action === "reset-sample") {
      openModal("重置为示例项目", "<p>会替换当前项目内容为示例关卡“苔原小径”，并清空撤销历史。</p>", [
        { label: "重置示例", cls: "btn btn-primary btn-sm", action: function () {
          loadNewProject(createSampleProject(), "已重置为示例项目", true);
        } },
        { label: "取消", cls: "btn btn-ghost btn-sm" }
      ]);
    } else if (action === "import-tiled") {
      $("file-tiled").click();
    } else if (action === "import-aseprite") {
      $("file-aseprite").click();
    } else if (action === "export-neutral") {
      exportNeutralJSON();
    } else if (action === "export-mbt") {
      exportMoonBitModule();
    } else if (action === "export-tiled") {
      exportTiledJSON();
    }
  }

  function bindEvents() {
    // Tool buttons
    document.querySelectorAll("#tool-list .tool-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { setTool(btn.dataset.tool); });
    });

    // Header actions
    $("btn-undo").addEventListener("click", undo);
    $("btn-redo").addEventListener("click", redo);
    bindMenu("menu-file");
    bindMenu("menu-import");
    bindMenu("menu-export");
    $("btn-preview").addEventListener("click", function () {
      if (ui.preview.active) exitPreview(); else enterPreview();
    });
    $("btn-exit-preview").addEventListener("click", exitPreview);

    // Project name and settings
    $("project-name").addEventListener("change", function (ev) {
      const value = String(ev.target.value || "").trim().slice(0, 48) || "未命名项目";
      applyChange("重命名项目", function () {
        project.name = value;
      });
    });
    $("project-name").addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") ev.target.blur();
    });

    $("toggle-grid").addEventListener("change", function (ev) {
      applyChange("切换网格显示", function () { project.settings.grid = ev.target.checked; });
    });
    $("toggle-snap").addEventListener("change", function (ev) {
      applyChange("切换网格吸附", function () { project.settings.snap = ev.target.checked; });
    });
    $("toggle-colliders").addEventListener("change", function (ev) {
      applyChange("切换碰撞叠加层", function () { project.settings.showColliders = ev.target.checked; });
    });

    $("btn-apply-size").addEventListener("click", applySceneSize);

    // Layers
    $("btn-add-layer").addEventListener("click", addLayerModal);
    $("btn-del-layer").addEventListener("click", deleteActiveLayer);

    // Timeline
    $("btn-add-clip").addEventListener("click", addClip);
    $("btn-del-clip").addEventListener("click", deleteActiveClip);
    $("btn-play-clip").addEventListener("click", toggleClipPlay);
    $("clip-loop").addEventListener("change", function (ev) {
      const clip = activeClip();
      if (!clip) return;
      applyChange("修改循环模式", function () { clip.loop = ev.target.value; });
    });
    $("frame-duration").addEventListener("change", function (ev) {
      const clip = activeClip();
      if (!clip) return;
      const value = clampInt(ev.target.value, 20, 2000);
      if (value === (clip.frames[ui.selectedFrame] && clip.frames[ui.selectedFrame].duration)) return;
      applyChange("修改帧时长", function () {
        if (clip.frames[ui.selectedFrame]) clip.frames[ui.selectedFrame].duration = value;
      });
    });
    $("clip-anchor-x").addEventListener("change", function (ev) {
      const clip = activeClip();
      if (!clip) return;
      const value = clampInt(ev.target.value, 0, 64);
      applyChange("修改动画锚点", function () { clip.anchor.x = value; });
    });
    $("clip-anchor-y").addEventListener("change", function (ev) {
      const clip = activeClip();
      if (!clip) return;
      const value = clampInt(ev.target.value, 0, 64);
      applyChange("修改动画锚点", function () { clip.anchor.y = value; });
    });
    $("clip-events").addEventListener("change", function (ev) {
      const clip = activeClip();
      if (!clip) return;
      const events = String(ev.target.value || "").split(/[,，]/).map(function (s) { return s.trim(); }).filter(Boolean);
      applyChange("修改事件标记", function () { clip.events = events; });
    });

    // Inspector fields
    function bindEntityField(id, eventName, handler) {
      $(id).addEventListener(eventName, function (ev) {
        const entity = entityById(ui.selectedEntityId);
        if (!entity) return;
        handler(entity, ev.target);
      });
    }
    bindEntityField("entity-name", "change", function (e, input) {
      const value = String(input.value || "").trim().slice(0, 40) || (Art.PREFABS[e.prefab] || Art.PREFABS.sign).label;
      applyChange("重命名实体", function () { e.name = value; });
    });
    bindEntityField("entity-prefab", "change", function (e, input) {
      const prefab = Art.PREFABS[input.value] ? input.value : "sign";
      const oldDef = Art.PREFABS[e.prefab] || Art.PREFABS.sign;
      const newDef = Art.PREFABS[prefab];
      applyChange("修改实体预制体", function () {
        if (e.w === oldDef.w) e.w = newDef.w;
        if (e.h === oldDef.h) e.h = newDef.h;
        e.prefab = prefab;
        if (!e.clip && newDef.clip) e.clip = newDef.clip;
      });
    });
    bindEntityField("entity-x", "change", function (e, input) {
      applyChange("修改实体位置", function () { e.x = Math.round(clampNumber(input.value, -4096, 8192, e.x)); });
    });
    bindEntityField("entity-y", "change", function (e, input) {
      applyChange("修改实体位置", function () { e.y = Math.round(clampNumber(input.value, -4096, 8192, e.y)); });
    });
    bindEntityField("entity-w", "change", function (e, input) {
      applyChange("修改实体尺寸", function () { e.w = Math.round(clampNumber(input.value, 4, 256, e.w)); });
    });
    bindEntityField("entity-h", "change", function (e, input) {
      applyChange("修改实体尺寸", function () { e.h = Math.round(clampNumber(input.value, 4, 256, e.h)); });
    });
    bindEntityField("entity-rotation", "change", function (e, input) {
      applyChange("旋转实体", function () { e.rotation = clampNumber(input.value, -360, 360, 0); });
    });
    bindEntityField("entity-scale", "change", function (e, input) {
      applyChange("缩放实体", function () { e.scale = clampNumber(input.value, 0.25, 4, 1); });
    });
    bindEntityField("entity-collider", "change", function (e, input) {
      applyChange("修改 Collider 组件", function () { e.collider = input.checked; });
    });
    bindEntityField("entity-trigger", "change", function (e, input) {
      applyChange("修改 Trigger 组件", function () { e.trigger = input.checked; });
    });
    bindEntityField("entity-clip", "change", function (e, input) {
      applyChange("修改实体动画", function () { e.clip = input.value; });
    });
    $("btn-copy-entity").addEventListener("click", function () {
      const entity = entityById(ui.selectedEntityId);
      if (!entity) return;
      ui.clipboard = { type: "entity", entity: clone(entity) };
      toast("已复制实体：" + entity.name, "success");
    });
    $("btn-paste-entity").addEventListener("click", pasteClipboard);
    $("btn-delete-entity").addEventListener("click", deleteSelectedEntity);

    // Canvas pointer events
    const canvas = $("editor-canvas");
    canvas.addEventListener("pointerdown", onCanvasPointerDown);
    canvas.addEventListener("contextmenu", onCanvasContextMenu);
    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);

    // Zoom controls
    $("zoom-in").addEventListener("click", function () { zoomBy(1); });
    $("zoom-out").addEventListener("click", function () { zoomBy(-1); });
    $("zoom-fit").addEventListener("click", zoomFit);

    // File inputs
    $("file-project").addEventListener("change", function (ev) {
      const file = ev.target.files && ev.target.files[0];
      handleProjectFile(file);
      ev.target.value = "";
    });
    $("file-tiled").addEventListener("change", function (ev) {
      const file = ev.target.files && ev.target.files[0];
      handleTiledFile(file);
      ev.target.value = "";
    });
    $("file-aseprite").addEventListener("change", function (ev) {
      const file = ev.target.files && ev.target.files[0];
      handleAsepriteFile(file);
      ev.target.value = "";
    });

    // Modal
    $("modal-close").addEventListener("click", closeModal);
    $("modal-backdrop").addEventListener("click", function (ev) {
      if (ev.target === $("modal-backdrop")) closeModal();
    });

    // Keyboard
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", function () {
      ui.spaceDown = false;
      $("canvas-stage").classList.remove("tool-pan");
      if (ui.preview.active) {
        ui.preview.keys.left = false;
        ui.preview.keys.right = false;
      }
    });

    // Close menus on outside click
    document.addEventListener("click", function () { closeMenus(); });

    // Persist immediately on page hide
    window.addEventListener("beforeunload", function () {
      if (EMBED) return;
      try { localStorage.setItem(STORAGE_KEY, snapshot()); } catch (e) { /* ignore */ }
    });

    // Resize handler for embed fit (only if not manually zoomed? keep simple: applyZoom)
    let resizeTimer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        applyZoom();
      }, 120);
    });
  }

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------
  function loadInitialProject() {
    if (!EMBED) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const stored = JSON.parse(raw);
          const normalized = normalizeProject(stored);
          ui.activeLayerId = normalized.scenes[0].layers.find(function (l) { return l.type === "tile"; }).id;
          ui.activeClipId = normalized.animations[0].id;
          return { project: normalized, restored: true };
        }
      } catch (err) {
        // Corrupt autosave: fall back to sample instead of crashing.
        console.warn("PixelTessera: could not restore autosave", err);
      }
    }
    const sample = createSampleProject();
    ui.activeLayerId = "layer-ground";
    ui.activeClipId = "clip-walk";
    return { project: sample, restored: false };
  }

  function boot() {
    buildPalettes();
    bindEvents();
    const initial = loadInitialProject();
    project = initial.project;
    ui.selectedEntityId = null;
    ui.selectedFrame = 0;
    ui.clipFrame = 0;
    ui.activeLayerId = layerById(ui.activeLayerId) ? ui.activeLayerId : scene().layers.find(function (l) { return l.type === "tile"; }).id;
    ui.activeClipId = clipById(ui.activeClipId) ? ui.activeClipId : project.animations[0].id;
    refreshAll();
    if (EMBED) updateSaveStatus("演示模式");
    else updateSaveStatus(initial.restored ? "已恢复上次自动保存 " + formatTime(new Date()) : "已自动保存示例项目");
    // Fit zoom for embed / narrow viewport on first paint.
    requestAnimationFrame(function () {
      const vp = $("canvas-viewport");
      if (EMBED || vp.clientWidth < scene().cols * TILE_PX * RENDER_SCALE + 40) zoomFit();
      else { ui.zoom = 1; applyZoom(); }
      renderCanvas();
      if (initial.restored && !EMBED) setTimeout(function () { toast("已恢复上次自动保存的项目", "success"); }, 350);
    });
  }

  // Fix canvas dimension preservation for the apply-size button by re-binding accurately.
  function applySceneSize() {
    const sc = scene();
    const cols = Number($("scene-cols").value);
    const rows = Number($("scene-rows").value);
    if (!Number.isInteger(cols) || !Number.isInteger(rows) || cols < LIMITS.minCols || cols > LIMITS.maxCols || rows < LIMITS.minRows || rows > LIMITS.maxRows) {
      toast("画布尺寸必须在 " + LIMITS.minCols + "–" + LIMITS.maxCols + " 列、" + LIMITS.minRows + "–" + LIMITS.maxRows + " 行之间", "error");
      $("scene-cols").value = sc.cols;
      $("scene-rows").value = sc.rows;
      return;
    }
    if (cols === sc.cols && rows === sc.rows) { toast("画布尺寸未变化", ""); return; }
    const oldCols = sc.cols;
    const oldRows = sc.rows;
    applyChange("调整画布尺寸", function () {
      sc.layers.forEach(function (l) {
        if (l.type !== "tile") return;
        const next = new Array(cols * rows).fill(0);
        const copyCols = Math.min(oldCols, cols);
        const copyRows = Math.min(oldRows, rows);
        for (let r = 0; r < copyRows; r++) {
          for (let c = 0; c < copyCols; c++) {
            next[r * cols + c] = l.data[r * oldCols + c] || 0;
          }
        }
        l.data = next;
      });
      sc.cols = cols;
      sc.rows = rows;
      sc.bounds = { width: cols * TILE_PX, height: rows * TILE_PX };
      ui.rectSelection = null;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
