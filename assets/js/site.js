/*
 * PixelTessera — showcase canvases and small page interactions.
 * Copyright (c) 2026 苹果喵喵 · MIT License (see LICENSE).
 * SPDX-License-Identifier: MIT
 */
(function () {
  "use strict";

  const Art = window.PixelTesseraArt;
  if (!Art) return;

  const TILE = 32;
  const COLS = 20;
  const ROWS = 11;

  // 0 empty · 1 grass · 2 dirt · 3 stone · 4 water · 5 sand · 6 flowers · 7 bush · 8 plank
  const GROUND = [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [9,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,9],
    [9,10,0,0,0,3,10,3,0,0,0,0,0,0,0,0,0,0,10,9],
    [10,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,10],
    [1,1,1,1,1,4,4,4,1,10,10,1,1,1,1,4,4,1,1,1],
    [2,2,2,2,2,11,11,11,2,2,2,2,2,2,2,11,11,2,2,2]
  ];
  const DECOR = [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,7,12,0,0,0,0,6,0,12,0,0,7,6,12,0,0,7,6,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  ];

  const ENTITIES = [
    { kind: "hero", col: 2.1, row: 8, collision: { x: 2.1 * TILE + 6, y: 8 * TILE + 4, w: 20, h: 28 } },
    { kind: "slime", col: 8.3, row: 8.45, collision: { x: 8.3 * TILE + 4, y: 8.45 * TILE + 8, w: 24, h: 20 } },
    { kind: "chest", col: 12.1, row: 8.3, collision: { x: 12.1 * TILE + 4, y: 8.3 * TILE + 8, w: 24, h: 22 } },
    { kind: "sign", col: 18.1, row: 8.25, collision: null },
    { kind: "flag", col: 14.1, row: 8.15, collision: { x: 14.1 * TILE + 5, y: 8.15 * TILE + 2, w: 22, h: 28, trigger: true } },
    { kind: "bat", col: 5.2, row: 4.6, collision: null },
    { kind: "bat", col: 15.7, row: 3.9, collision: null },
    { kind: "crystal", col: 4.85, row: 6.05, collision: null },
    { kind: "crystal", col: 10.7, row: 8, collision: null },
    { kind: "lantern", col: 3.6, row: 8, collision: null },
    { kind: "lantern", col: 17.2, row: 8, collision: null }
  ];

  function setupCanvas(canvas) {
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    return ctx;
  }

  function drawPaper(ctx, w, h) {
    ctx.fillStyle = "#f3eee5";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#ddd0bc";
    for (let y = 8; y < h; y += 16) {
      for (let x = 8; x < w; x += 16) {
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  function drawCloud(ctx, x, y, scale) {
    ctx.fillStyle = "#f4ecdc";
    ctx.fillRect(x, y + 6 * scale, 26 * scale, 8 * scale);
    ctx.fillRect(x + 4 * scale, y + 2 * scale, 16 * scale, 8 * scale);
    ctx.fillRect(x + 10 * scale, y, 8 * scale, 6 * scale);
    ctx.fillStyle = "#fffcf5";
    ctx.fillRect(x + 6 * scale, y + 4 * scale, 12 * scale, 4 * scale);
    ctx.fillRect(x + 16 * scale, y + 8 * scale, 6 * scale, 3 * scale);
  }

  function drawSky(ctx) {
    drawCloud(ctx, 90, 54, 2);
    drawCloud(ctx, 386, 42, 2);
    drawCloud(ctx, 268, 102, 1);
    drawCloud(ctx, 528, 112, 1);
  }

  function drawGround(ctx) {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const id = GROUND[r][c];
        if (id) Art.drawTile(ctx, id, c * TILE, r * TILE, TILE);
      }
    }
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const id = DECOR[r][c];
        if (id) Art.drawTile(ctx, id, c * TILE, r * TILE, TILE);
      }
    }
  }

  function entityPos(e) {
    const size = Art.spriteSize(e.kind, 2);
    return {
      x: Math.round(e.col * TILE + (TILE - size.w) / 2),
      y: Math.round(e.row * TILE + (TILE - size.h) - 2)
    };
  }

  function drawEntities(ctx, frame, skipHero) {
    // Draw in back-to-front order.
    for (const e of ENTITIES) {
      if (e.kind === "hero") continue;
      const p = entityPos(e);
      const frames = Art.SPRITES[e.kind] ? Art.SPRITES[e.kind].length : 1;
      const f = frames > 1 ? (frame % frames) : 0;
      ctx.save();
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = "#2e2319";
      ctx.beginPath();
      ctx.ellipse(p.x + 10, p.y + Art.spriteSize(e.kind, 2).h + 1, 10, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      Art.drawSprite(ctx, e.kind, p.x, p.y, f, 2);
    }
    if (skipHero) return;
    const hero = ENTITIES[0];
    const hp = entityPos(hero);
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "#2e2319";
    ctx.beginPath();
    ctx.ellipse(hp.x + 10, hp.y + 26, 10, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    Art.drawSprite(ctx, "hero", hp.x, hp.y, frame % 4, 2);
  }

  function drawLevelVisual(canvas) {
    canvas.width = COLS * TILE;
    canvas.height = ROWS * TILE;
    const ctx = setupCanvas(canvas);
    drawPaper(ctx, canvas.width, canvas.height);
    drawGround(ctx);
    drawEntities(ctx, 0);

    // Grid overlay
    ctx.strokeStyle = "rgba(111, 74, 38, 0.13)";
    ctx.lineWidth = 1;
    for (let c = 1; c < COLS; c++) {
      ctx.beginPath();
      ctx.moveTo(c * TILE + 0.5, 0);
      ctx.lineTo(c * TILE + 0.5, canvas.height);
      ctx.stroke();
    }
    for (let r = 1; r < ROWS; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * TILE + 0.5);
      ctx.lineTo(canvas.width, r * TILE + 0.5);
      ctx.stroke();
    }

    // Selected entity outline + handles
    const hero = ENTITIES[0];
    const hp = entityPos(hero);
    const hw = 20;
    const hh = 28;
    ctx.save();
    ctx.strokeStyle = "#6f4a26";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 3]);
    ctx.strokeRect(hp.x - 4.5, hp.y - 4.5, hw + 9, hh + 29);
    ctx.setLineDash([]);
    ctx.fillStyle = "#fffcf5";
    const corners = [
      [hp.x - 7.5, hp.y - 7.5], [hp.x + hw + 4.5, hp.y - 7.5],
      [hp.x - 7.5, hp.y + hh + 21.5], [hp.x + hw + 4.5, hp.y + hh + 21.5]
    ];
    for (const [x, y] of corners) {
      ctx.fillRect(x, y, 6, 6);
      ctx.strokeRect(x + 0.5, y + 0.5, 5, 5);
    }
    ctx.restore();

    // Hover cell highlight
    ctx.save();
    ctx.fillStyle = "rgba(255, 197, 73, 0.28)";
    ctx.strokeStyle = "#b48820";
    ctx.lineWidth = 2;
    ctx.fillRect(13 * TILE, 4 * TILE, TILE, TILE);
    ctx.strokeRect(13 * TILE + 1, 4 * TILE + 1, TILE - 2, TILE - 2);
    ctx.restore();
  }

  function drawPreviewVisual(canvas, frame) {
    canvas.width = COLS * TILE;
    canvas.height = ROWS * TILE;
    const ctx = setupCanvas(canvas);
    drawPaper(ctx, canvas.width, canvas.height);
    drawSky(ctx);
    drawGround(ctx);
    drawEntities(ctx, frame, true);
    // Moving preview hero with a tiny hop loop
    const hop = Math.abs(Math.sin(frame * 0.8)) * 8;
    const x = 5 * TILE + 8;
    const y = 8 * TILE - hop + 2;
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = "#2e2319";
    ctx.beginPath();
    ctx.ellipse(x + 10, 9 * TILE + 2, 11 - hop * 0.3, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    Art.drawSprite(ctx, "hero", x, y, frame % 4, 2);
    // Trigger ping
    const flag = ENTITIES.find(function (e) { return e.kind === "flag"; });
    if (flag) {
      const fp = entityPos(flag);
      ctx.save();
      ctx.strokeStyle = "rgba(47, 125, 92, 0.75)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(fp.x - 7, fp.y - 3, 34, 27);
      ctx.restore();
    }
  }

  function drawCollisionVisual(canvas) {
    canvas.width = COLS * TILE;
    canvas.height = ROWS * TILE;
    const ctx = setupCanvas(canvas);
    drawPaper(ctx, canvas.width, canvas.height);
    drawGround(ctx);
    // Solid tile tints
    ctx.save();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (GROUND[r][c] && Art.solidTile(GROUND[r][c])) {
          ctx.fillStyle = "rgba(184, 79, 64, 0.16)";
          ctx.fillRect(c * TILE, r * TILE, TILE, TILE);
          ctx.strokeStyle = "rgba(184, 79, 64, 0.55)";
          ctx.lineWidth = 1;
          ctx.strokeRect(c * TILE + 0.5, r * TILE + 0.5, TILE - 1, TILE - 1);
        }
      }
    }
    ctx.restore();
    drawEntities(ctx, 0);
    // Entity colliders
    for (const e of ENTITIES) {
      if (!e.collision) continue;
      const box = e.collision;
      const isTrigger = !!box.trigger;
      ctx.save();
      ctx.fillStyle = isTrigger ? "rgba(50, 127, 137, 0.14)" : "rgba(255, 197, 73, 0.22)";
      ctx.strokeStyle = isTrigger ? "#327f89" : "#b84f40";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.fillRect(box.x, box.y, box.w, box.h);
      ctx.strokeRect(box.x + 0.5, box.y + 0.5, box.w - 1, box.h - 1);
      ctx.restore();
    }
    // Labels drawn with tiny pixel-ish font if available
    ctx.save();
    ctx.font = "10px ui-monospace, Consolas, monospace";
    const flagEntity = ENTITIES.find(function (e) { return e.kind === "flag"; });
    const slimeEntity = ENTITIES.find(function (e) { return e.kind === "slime"; });
    if (flagEntity && flagEntity.collision) {
      ctx.fillStyle = "#6f4a26";
      ctx.fillText("trigger", flagEntity.collision.x, flagEntity.collision.y - 5);
    }
    if (slimeEntity && slimeEntity.collision) {
      ctx.fillStyle = "#b84f40";
      ctx.fillText("collider", slimeEntity.collision.x, slimeEntity.collision.y - 5);
    }
    ctx.restore();
  }

  function drawFrameCards() {
    const cards = document.querySelectorAll("[data-frames-art] .frame-card");
    cards.forEach(function (card, index) {
      const canvas = card.querySelector("canvas");
      if (!canvas) return;
      const ctx = setupCanvas(canvas);
      ctx.fillStyle = "#f4ecdc";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(111, 74, 38, 0.18)";
      ctx.fillRect(0, canvas.height - 12, canvas.width, 12);
      ctx.fillStyle = "rgba(46, 35, 25, 0.14)";
      ctx.beginPath();
      ctx.ellipse(28, 58, 15, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      Art.drawSprite(ctx, "hero", 9, 8, index, 4);
    });
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  function init() {
    const level = document.querySelector('[data-art="level"]');
    const preview = document.querySelector('[data-art="preview"]');
    const collision = document.querySelector('[data-art="collision"]');
    if (level) drawLevelVisual(level);
    if (collision) drawCollisionVisual(collision);
    drawFrameCards();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 1;
    if (preview) drawPreviewVisual(preview, frame);

    const cards = Array.from(document.querySelectorAll("[data-frames-art] .frame-card"));
    if (cards.length) {
      let active = 1;
      const setActive = function (i) {
        active = i % cards.length;
        cards.forEach(function (card, idx) {
          card.classList.toggle("active", idx === active);
        });
      };
      setActive(1);
      if (!reduce) {
        let acc = 0;
        let last = performance.now();
        const durations = [150, 120, 150, 120];
        const tick = function (now) {
          const dt = Math.min(now - last, 120);
          last = now;
          acc += dt;
          if (acc > durations[active]) {
            acc = 0;
            setActive(active + 1);
          }
          if (preview) {
            frame = active;
            drawPreviewVisual(preview, frame);
          }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    } else if (preview && !reduce) {
      let last = 0;
      const tick = function (now) {
        if (now - last > 140) {
          last = now;
          frame = (frame + 1) % 4;
          drawPreviewVisual(preview, frame);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
