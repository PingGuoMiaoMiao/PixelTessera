/*
 * PixelTessera — original procedural pixel art for the editor and showcase.
 * Copyright (c) 2026 苹果喵喵
 * SPDX-License-Identifier: MIT
 * Licensed under the MIT License; see the LICENSE file in this repository.
 */
(function () {
  "use strict";

  const BASE_PALETTE = {
    o: "#3c2b20",
    g: "#8cc56a",
    G: "#4f9a4c",
    d: "#c98a4e",
    D: "#98603a",
    s: "#ded8c8",
    S: "#9d988a",
    w: "#62c3cf",
    W: "#2f96ab",
    y: "#f2d488",
    Y: "#cda45e",
    f: "#ef8d8f",
    F: "#ffd45a",
    l: "#69b765",
    L: "#3d7f4c",
    t: "#b77f4c",
    T: "#85572f",
    c: "#f7dfc2",
    r: "#d65c4b",
    b: "#4f9bb5",
    B: "#2e7089",
    p: "#a37dd6",
    k: "#262019",
    m: "#fffcf5",
    e: "#e8c84a",
    E: "#b48820"
  };

  // Tiles are 8×8 patterns; the editor draws each cell as a 16×16 logical tile.
  const TILES = {
    0: { name: "空", solid: false, rows: [] },
    1: {
      name: "草地",
      solid: true,
      rows: [
        "gggggggg",
        "gGggGggg",
        "GgGGggGg",
        "dddddddd",
        "ddDddddD",
        "dDddddDd",
        "ddddDddd",
        "dDdddddd"
      ]
    },
    2: {
      name: "泥土",
      solid: true,
      rows: [
        "dddddddd",
        "dDdddddD",
        "ddddDddd",
        "Dddddddd",
        "ddDddDdd",
        "ddddDddd",
        "DDdddddD",
        "dddddddd"
      ]
    },
    3: {
      name: "石块",
      solid: true,
      rows: [
        "SSSSSSSS",
        "SsssSssS",
        "SsssSssS",
        "SSSSSSSS",
        "SssSSssS",
        "SssSSssS",
        "SSSSSSSS",
        "SsssSssS"
      ]
    },
    4: {
      name: "水面",
      solid: false,
      rows: [
        "wwwwwwww",
        "wWwwwwWw",
        "wwwwwWww",
        "Wwwwwwww",
        "wwwWwwww",
        "wwwwwwWw",
        "wWwwwwww",
        "wwwwwwww"
      ]
    },
    5: {
      name: "沙土",
      solid: true,
      rows: [
        "yyyyyyyy",
        "yYyyyyYy",
        "yyyyYyyy",
        "Yyyyyyyy",
        "yyyyyYyy",
        "yyYyyyyy",
        "yyyyYyyy",
        "Yyyyyyyy"
      ]
    },
    6: {
      name: "花草",
      solid: false,
      rows: [
        "........",
        "..g..f..",
        ".gGg.f..",
        "..g.....",
        "....g...",
        ".f.gGg..",
        ".f..g...",
        "........"
      ]
    },
    7: {
      name: "灌木",
      solid: false,
      rows: [
        "........",
        "..LLLL..",
        ".LllllL.",
        ".LlgglL.",
        "LllllllL",
        "LlglllLL",
        ".LLllLL.",
        "..LLLL.."
      ]
    },
    8: {
      name: "木板",
      solid: true,
      rows: [
        "TTTTTTTT",
        "tttttttt",
        "ttTttttt",
        "TTTTTTTT",
        "tttttttt",
        "tttTtttt",
        "TTTTTTTT",
        "tttttttt"
      ]
    },
    9: {
      name: "砖墙",
      solid: true,
      rows: [
        "tttttttt",
        "tttTtttt",
        "tttTtttt",
        "TTTTTTTT",
        "tttttttt",
        "tttttTtt",
        "tttttTtt",
        "TTTTTTTT"
      ]
    },
    10: {
      name: "苔石",
      solid: true,
      rows: [
        "SSSSSSSS",
        "SgsssSsS",
        "SggssssS",
        "SSSSSSSS",
        "SssSSsgS",
        "SssSSggS",
        "SSSSSSSS",
        "SsssSssS"
      ]
    },
    11: {
      name: "深水",
      solid: false,
      rows: [
        "bbbbbbbb",
        "bBbbbbBb",
        "bbbbBbbb",
        "Bbbbbbbb",
        "bbBbbbbb",
        "bbbbbbBb",
        "bBbbbbbb",
        "bbbbbbbb"
      ]
    },
    12: {
      name: "蘑菇",
      solid: false,
      rows: [
        "........",
        "...rr...",
        "..rrrr..",
        "...rr...",
        "..mmmm..",
        "...mm...",
        "...mm...",
        "........"
      ]
    }
  };

  const SPRITE_PALETTES = {
    hero: { o: "#3c2b20", y: "#f4c54e", Y: "#cf9a2c", c: "#f7dfc2", b: "#4f9bb5", B: "#2e7089", r: "#d65c4b", k: "#262019" },
    slime: { o: "#3c2b20", l: "#8fd16f", L: "#4f9b4f", g: "#b9e8a0", k: "#262019", m: "#fffcf5" },
    chest: { o: "#3c2b20", y: "#f0bd4a", Y: "#b67c2c", t: "#9a633c", T: "#6e4428", c: "#fff3c4" },
    sign: { o: "#3c2b20", t: "#b77f4c", T: "#85572f", y: "#f1d59a", Y: "#c8a05e" },
    flag: { o: "#3c2b20", r: "#e05b50", R: "#a63836", y: "#f4c54e", t: "#b77f4c", m: "#fffcf5" },
    orb: { o: "#3c2b20", p: "#a37dd6", P: "#6b4d9a", m: "#fffcf5", y: "#ffd45a" },
    bat: { o: "#3c2b20", p: "#8b6cc9", P: "#5c438a", m: "#fffcf5", y: "#ffd45a" },
    crystal: { o: "#3c2b20", p: "#a37dd6", P: "#6b4d9a", m: "#fffcf5", b: "#62c3cf", y: "#ffd45a" },
    lantern: { o: "#3c2b20", t: "#b77f4c", T: "#85572f", y: "#f4c54e", Y: "#cf9a2c", F: "#ffd45a", m: "#fffcf5" }
  };

  const SPRITES = {
    hero: [
      [
        "..oooooo..",
        ".oyyyyyyo.",
        ".oyyyyyyo.",
        ".occcccco.",
        ".ococcoco.",
        ".occcccco.",
        ".oobbbboo.",
        "..obbbbo..",
        "..obbbbo..",
        "..o.oo.o..",
        "..o....o..",
        "..o....o.."
      ],
      [
        "..oooooo..",
        ".oyyyyyyo.",
        ".oyyyyyyo.",
        ".occcccco.",
        ".ococcoco.",
        ".occcccco.",
        ".oobbbboo.",
        "..obbbbo..",
        "..obbbbo..",
        "..oo..oo..",
        "..o....o..",
        "..o....o.."
      ],
      [
        "..oooooo..",
        ".oyyyyyyo.",
        ".oyyyyyyo.",
        ".occcccco.",
        ".ococcoco.",
        ".occcccco.",
        ".oobbbboo.",
        "..obbbbo..",
        "..obbbbo..",
        "...o..o...",
        "..oo..oo..",
        "..o....o.."
      ],
      [
        "..oooooo..",
        ".oyyyyyyo.",
        ".oyyyyyyo.",
        ".occcccco.",
        ".ococcoco.",
        ".occcccco.",
        ".oobbbboo.",
        "..obbbbo..",
        "..obbbbo..",
        "..o..oo...",
        "..o....o..",
        "..o....o.."
      ]
    ],
    slime: [
      [
        "...oooo...",
        "..ollllo..",
        ".ollllllo.",
        ".olmllmlo.",
        "ollLllLLlo",
        "ollllllllo",
        "oLllllllLo",
        ".oooooooo."
      ],
      [
        "...oooo...",
        "..ollllo..",
        ".ollllllo.",
        ".olmllmlo.",
        "ollLllLLlo",
        "ollllllllo",
        "oLllllllLo",
        "..oooooo.."
      ]
    ],
    chest: [
      [
        "..oooooo..",
        ".oyyyyyyo.",
        "oYYyyyyYYo",
        "otttttttto",
        "otttccttto",
        "otttccttto",
        "otttttttto",
        ".oooooooo."
      ]
    ],
    sign: [
      [
        ".oooooooo.",
        "oyyyyyyyyo",
        "oyYyyyyYyo",
        "oyyyyyyyyo",
        "oYyyyyYYyo",
        ".oooooooo.",
        "....oo....",
        "....tt....",
        "....tT....",
        "...otTo..."
      ]
    ],
    flag: [
      [
        "..oooo....",
        "..oyeo....",
        "..oyeyo...",
        "..oyeyyo..",
        "..oyeeyo..",
        "..oyyyo...",
        "..oyyo....",
        "..oo......",
        "..tt......",
        "..tt......"
      ],
      [
        "..oooo....",
        "..oyeo....",
        "..oyeyo...",
        "..oyeyyo..",
        "..oyeeyo..",
        "..oyyyo...",
        "..oyyo....",
        "..oo......",
        "..tt......",
        "..tt......"
      ]
    ],
    orb: [
      [
        "....oo....",
        "...oppo...",
        "..oppppo..",
        ".oppmpppo.",
        ".opmppppo.",
        ".oppppppo.",
        "..oppppo..",
        "...oppo...",
        "....oo...."
      ],
      [
        "....oo....",
        "...oppo...",
        "..opoppo..",
        ".oppmpppo.",
        ".opmppppo.",
        ".oppppppo.",
        "..oppppo..",
        "...oppo...",
        "....oo...."
      ]
    ],
    bat: [
      [
        "..o....o..",
        ".opo..opo.",
        ".oppooppo.",
        "ooppppppoo",
        "oppmppmppo",
        "oppppppppo",
        ".oPPPPPPo.",
        "..o....o.."
      ],
      [
        ".oo....oo.",
        "oppo..oppo",
        ".oppooppo.",
        "ooppppppoo",
        "oppmppmppo",
        "oppppppppo",
        ".oPPPPPPo.",
        "..o....o.."
      ]
    ],
    crystal: [
      [
        "....oo....",
        "...oppo...",
        "..opmppo..",
        "..oppppo..",
        ".opmppppo.",
        ".oppmpppo.",
        "opmppppppo",
        "opppmppppo",
        ".oppppppo.",
        "..oPPPPo..",
        "...oPPo...",
        "...oooo..."
      ],
      [
        "....oo....",
        "...ompo...",
        "..opmppo..",
        "..oppppo..",
        ".opmppppo.",
        ".oppymppo.",
        "opmppppppo",
        "opppmppppo",
        ".oppppppo.",
        "..oPPPPo..",
        "...oPPo...",
        "...oooo..."
      ]
    ],
    lantern: [
      [
        "..oooooo..",
        ".oTTTTTTo.",
        "..oTTTTo..",
        ".oyyyyyyo.",
        "oyFyyyyFyo",
        "oyyymmyyyo",
        "oyFyyyyFyo",
        ".oyyyyyyo.",
        "..oTTTTo..",
        "...oTTTo..",
        "....oTo...",
        "....oTo...",
        "....oTo...",
        "...oTTTo..",
        "..oTTTTTo.",
        ".oTTTTTTo."
      ]
    ]
  };

  const PREFABS = {
    hero: { label: "旅行者", kind: "hero", w: 12, h: 14, color: "#4f9bb5", clip: "clip-walk" },
    slime: { label: "苔团怪", kind: "slime", w: 14, h: 12, color: "#4f9a4c", clip: "clip-slime" },
    chest: { label: "宝箱", kind: "chest", w: 14, h: 12, color: "#b67c2c", clip: null },
    sign: { label: "路牌", kind: "sign", w: 12, h: 12, color: "#85572f", clip: null },
    flag: { label: "检查点", kind: "flag", w: 14, h: 16, color: "#e05b50", clip: null },
    orb: { label: "能量球", kind: "orb", w: 12, h: 12, color: "#a37dd6", clip: "clip-orb" },
    bat: { label: "夜行蝠", kind: "bat", w: 12, h: 10, color: "#8b6cc9", clip: "clip-bat" },
    crystal: { label: "晶簇", kind: "crystal", w: 12, h: 14, color: "#6b4d9a", clip: "clip-crystal" },
    lantern: { label: "提灯", kind: "lantern", w: 12, h: 16, color: "#f4c54e", clip: null }
  };

  function drawPattern(ctx, rows, palette, x, y, pixel) {
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === "." || ch === " ") continue;
        const color = palette[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(x + c * pixel, y + r * pixel, pixel, pixel);
      }
    }
  }

  function drawTile(ctx, id, x, y, size) {
    const tile = TILES[id];
    if (!tile || !tile.rows || tile.rows.length === 0) return;
    const cell = (size || 16) / 8;
    drawPattern(ctx, tile.rows, BASE_PALETTE, x, y, cell);
  }

  function drawSprite(ctx, kind, x, y, frame, pixel, flip) {
    const frames = SPRITES[kind];
    if (!frames || frames.length === 0) return;
    const f = ((frame || 0) % frames.length + frames.length) % frames.length;
    const rows = frames[f];
    const pal = SPRITE_PALETTES[kind] || BASE_PALETTE;
    const px = pixel || 1;
    if (flip) {
      const w = rows[0].length * px;
      ctx.save();
      ctx.translate(Math.round(x + w), Math.round(y));
      ctx.scale(-1, 1);
      drawPattern(ctx, rows, pal, 0, 0, px);
      ctx.restore();
    } else {
      drawPattern(ctx, rows, pal, Math.round(x), Math.round(y), px);
    }
  }

  function spriteSize(kind, pixel) {
    const frames = SPRITES[kind];
    const px = pixel || 1;
    if (!frames || !frames.length) return { w: 12 * px, h: 12 * px };
    return { w: frames[0][0].length * px, h: frames[0].length * px };
  }

  const TILE_IDS = Object.keys(TILES).map(Number).filter(function (n) { return n > 0; }).sort(function (a, b) { return a - b; });

  window.PixelTesseraArt = {
    PALETTE: BASE_PALETTE,
    TILES: TILES,
    TILE_IDS: TILE_IDS,
    SPRITES: SPRITES,
    PREFABS: PREFABS,
    drawPattern: drawPattern,
    drawTile: drawTile,
    drawSprite: drawSprite,
    spriteSize: spriteSize,
    solidTile: function (id) { return !!(TILES[id] && TILES[id].solid); },
    isWaterTile: function (id) { return id === 4 || id === 11; },
    tileName: function (id) { return (TILES[id] && TILES[id].name) || "空"; }
  };
})();
