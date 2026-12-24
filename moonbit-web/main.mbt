// PixelTessera · MoonBit × Rabbita mini page
// Copyright (c) 2026 苹果喵喵
// SPDX-License-Identifier: MIT
// Licensed under the MIT License; see ../LICENSE.

///|
const COLS : Int32 = 8

///|
const ROWS : Int32 = 5

///|
const TILE_COUNT : Int32 = 5

///|
#derive(Eq)
priv struct Model {
  grid : Array[Int32]
  selected_tile : Int32
  undo_stack : Array[Array[Int32]]
  redo_stack : Array[Array[Int32]]
  show_grid : Bool
  last_action : String
}

///|
priv enum Msg {
  SelectTile(Int32)
  Paint(Int32, Int32)
  Undo
  Redo
  Clear
  LoadSample
  ToggleGrid
}

///|
fn initial_sample() -> Array[Int32] {
  [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 1, 1, 0, 3, 3,
    0, 0, 1, 1, 2, 2, 2, 2, 4, 4, 2, 2, 2, 2,
  ]
}

///|
fn initial_model() -> Model {
  {
    grid: initial_sample(),
    selected_tile: 1,
    undo_stack: [],
    redo_stack: [],
    show_grid: true,
    last_action: "已载入示例关卡",
  }
}

///|
fn copy_ints(source : Array[Int32]) -> Array[Int32] {
  let out : Array[Int32] = []
  for value in source {
    out.push(value)
  }
  out
}

///|
fn copy_stack(source : Array[Array[Int32]]) -> Array[Array[Int32]] {
  let out : Array[Array[Int32]] = []
  for grid in source {
    out.push(copy_ints(grid))
  }
  out
}

///|
fn empty_grid() -> Array[Int32] {
  let out : Array[Int32] = []
  let total = COLS * ROWS
  for _ in 0..<total {
    out.push(0)
  }
  out
}

///|
fn tile_name(tile : Int32) -> String {
  match tile {
    0 => "空地 / 橡皮"
    1 => "草地"
    2 => "泥土"
    3 => "石块"
    4 => "水面"
    _ => "未知"
  }
}

///|
fn count_tile(grid : Array[Int32], tile : Int32) -> Int32 {
  let mut total = 0
  for value in grid {
    if value == tile {
      total += 1
    }
  }
  total
}

///|
fn count_tiles(grid : Array[Int32]) -> Int32 {
  let mut total = 0
  for value in grid {
    if value != 0 {
      total += 1
    }
  }
  total
}

///|
fn step(model : Model, msg : Msg) -> Model {
  match msg {
    SelectTile(tile) => {
      if tile < 0 || tile >= TILE_COUNT {
        return model
      }
      {
        ..model,
        selected_tile: tile,
        last_action: "选择图块：" + tile_name(tile),
      }
    }
    Paint(row, col) => {
      if row < 0 || row >= ROWS || col < 0 || col >= COLS {
        return model
      }
      let index = row * COLS + col
      if model.grid[index] == model.selected_tile {
        return model
      }
      let next_grid = copy_ints(model.grid)
      next_grid[index] = model.selected_tile
      let next_undo = copy_stack(model.undo_stack)
      next_undo.push(copy_ints(model.grid))
      {
        ..model,
        grid: next_grid,
        undo_stack: next_undo,
        redo_stack: [],
        last_action: "在第 \{row + 1} 行第 \{col + 1} 列放置：\{tile_name(model.selected_tile)}",
      }
    }
    Undo => {
      let len = model.undo_stack.length()
      if len == 0 {
        return model
      }
      let previous = copy_ints(model.undo_stack[len - 1])
      let next_undo : Array[Array[Int32]] = []
      for i in 0..<(len - 1) {
        next_undo.push(model.undo_stack[i])
      }
      let next_redo = copy_stack(model.redo_stack)
      next_redo.push(copy_ints(model.grid))
      {
        ..model,
        grid: previous,
        undo_stack: next_undo,
        redo_stack: next_redo,
        last_action: "撤销一步",
      }
    }
    Redo => {
      let len = model.redo_stack.length()
      if len == 0 {
        return model
      }
      let next_grid = copy_ints(model.redo_stack[len - 1])
      let next_redo : Array[Array[Int32]] = []
      for i in 0..<(len - 1) {
        next_redo.push(model.redo_stack[i])
      }
      let next_undo = copy_stack(model.undo_stack)
      next_undo.push(copy_ints(model.grid))
      {
        ..model,
        grid: next_grid,
        undo_stack: next_undo,
        redo_stack: next_redo,
        last_action: "重做一步",
      }
    }
    Clear => {
      let next_undo = copy_stack(model.undo_stack)
      next_undo.push(copy_ints(model.grid))
      {
        ..model,
        grid: empty_grid(),
        undo_stack: next_undo,
        redo_stack: [],
        last_action: "清空画布",
      }
    }
    LoadSample => {
      let next_undo = copy_stack(model.undo_stack)
      next_undo.push(copy_ints(model.grid))
      {
        ..model,
        grid: initial_sample(),
        undo_stack: next_undo,
        redo_stack: [],
        last_action: "重新载入示例关卡",
      }
    }
    ToggleGrid =>
      {
        ..model,
        show_grid: !model.show_grid,
        last_action: if model.show_grid {
          "隐藏网格线"
        } else {
          "显示网格线"
        },
      }
  }
}

///|
fn brand() -> @html.Html {
  @html.a(href="#top", class="brand", [
    @html.span(class="brand-mark", [
      @html.span(class="brand-pixel pixel-a", ""),
      @html.span(class="brand-pixel pixel-b", ""),
      @html.span(class="brand-pixel pixel-c", ""),
      @html.span(class="brand-pixel pixel-d", ""),
    ]),
    @html.span(class="brand-text", [
      @html.span(class="brand-name", "PixelTessera"),
      @html.span(class="brand-sub", "MOONBIT WEB"),
    ]),
  ])
}

///|
fn header(emit : @cmd.Emit[Msg]) -> @html.Html {
  @html.header(class="site-header", id="top", [
    @html.div(class="header-inner", [
      brand(),
      @html.nav(class="site-nav", [
        @html.a(href="#workbench", "迷你工作台"),
        @html.a(href="#how", "实现说明"),
        @html.a(
          href="https://github.com/moonbit-community/rabbita",
          target=@html.Target::Blank,
          rel="noreferrer",
          "Rabbita",
        ),
      ]),
      @html.div(class="header-actions", [
        @html.a(
          href="../index.html",
          class="btn btn-ghost",
          "返回 PixelTessera",
        ),
        @html.button(
          type_="button",
          class="btn btn-primary",
          on_click=emit(LoadSample),
          "重载示例",
        ),
      ]),
    ]),
  ])
}

///|
fn hero(emit : @cmd.Emit[Msg]) -> @html.Html {
  @html.section(class="hero", [
    @html.p(class="eyebrow", "MoonBit Native Web · Rabbita 0.20"),
    @html.h1(class="display", [
      @html.text("用 MoonBit 编排一张"),
      @html.br(),
      @html.span(class="highlight", "像素关卡草稿。"),
    ]),
    @html.p(
      class="lead",
      "这是一个完全由 MoonBit 编写的网页示例：视图由 Rabbita 的 @html 构造，交互通过类型化 Msg 进入纯函数 update，再由增量渲染更新界面。选择图块、点击格子、撤销或重做，所有状态变化都走同一条可预测的路径。",
    ),
    @html.div(class="hero-actions", [
      @html.a(href="#workbench", class="btn btn-primary", "开始编辑"),
      @html.button(
        type_="button",
        class="btn",
        on_click=emit(Clear),
        "清空画布",
      ),
    ]),
    @html.ul(class="hero-facts", [
      @html.li("纯 MoonBit 状态与视图"),
      @html.li("类型化消息更新"),
      @html.li("可离线打开的单页应用"),
    ]),
  ])
}

///|
fn palette_panel(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  let items : Array[@html.Html] = []
  for tile in 0..<TILE_COUNT {
    let active = tile == model.selected_tile
    items.push(
      @html.button(
        type_="button",
        class="palette-item" + (if active { " active" } else { "" }),
        on_click=emit(SelectTile(tile)),
        attrs=@html.Attrs::build().aria_label(
          "选择图块：\{tile_name(tile)}",
        ),
        [
          @html.span(class="swatch tile-\{tile}", ""),
          @html.span(class="palette-copy", [
            @html.span(class="palette-name", tile_name(tile)),
            @html.span(
              class="palette-code",
              if tile == 0 {
                "ERASE"
              } else {
                "TILE 0\{tile}"
              },
            ),
          ]),
          if active {
            @html.span(class="palette-active", "已选")
          } else {
            @html.nothing
          },
        ],
      ),
    )
  }
  @html.aside(class="panel palette-panel", [
    @html.div(class="panel-title", [
      @html.span(class="panel-kicker", "Palette"),
      @html.h2("图块"),
    ]),
    @html.div(class="palette-list", items),
    @html.p(
      class="panel-note",
      "点击图块后，再点右侧网格即可放置；选择“空地 / 橡皮”可擦除。",
    ),
  ])
}

///|
fn grid_panel(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  let cells : Array[@html.Html] = []
  for row in 0..<ROWS {
    for col in 0..<COLS {
      let index = row * COLS + col
      let tile = model.grid[index]
      cells.push(
        @html.button(
          type_="button",
          class="tile-cell tile-\{tile}",
          on_click=emit(Paint(row, col)),
          attrs=@html.Attrs::build().aria_label(
            "第 \{row + 1} 行第 \{col + 1} 列：\{tile_name(tile)}",
          ),
          "",
        ),
      )
    }
  }
  @html.section(class="panel canvas-panel", [
    @html.div(class="canvas-head", [
      @html.div([
        @html.span(class="panel-kicker", "Canvas"),
        @html.h2("迷你关卡 8 × 5"),
      ]),
      @html.div(class="canvas-tools", [
        @html.span(
          class="tool-chip",
          "当前：\{tile_name(model.selected_tile)}",
        ),
        @html.button(
          type_="button",
          class="btn btn-sm",
          on_click=emit(ToggleGrid),
          if model.show_grid {
            "网格：开"
          } else {
            "网格：关"
          },
        ),
      ]),
    ]),
    @html.div(
      class="tile-grid" + (if model.show_grid { " show-grid" } else { "" }),
      cells,
    ),
    @html.div(class="log-bar", [
      @html.span(class="log-dot", ""),
      @html.span(class="log-label", "最近操作"),
      @html.span(class="log-text", model.last_action),
    ]),
  ])
}

///|
fn stat_line(label : String, value : String, tile : Int32) -> @html.Html {
  @html.div(class="stat-line", [
    @html.span(class="swatch swatch-sm tile-\{tile}", ""),
    @html.span(class="stat-name", label),
    @html.span(class="stat-value", value),
  ])
}

///|
fn inspector_panel(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  let canvas_total = COLS * ROWS
  @html.aside(class="panel inspector", [
    @html.div(class="panel-title", [
      @html.span(class="panel-kicker", "Inspector"),
      @html.h2("当前状态"),
    ]),
    @html.div(class="selected-card", [
      @html.span(class="swatch swatch-lg tile-\{model.selected_tile}", ""),
      @html.div(class="selected-copy", [
        @html.span(class="meta-label", "当前图块"),
        @html.strong(class="meta-value", tile_name(model.selected_tile)),
      ]),
    ]),
    @html.div(class="stat-grid", [
      @html.div(class="stat-card", [
        @html.span(class="stat-card-label", "已绘制"),
        @html.strong(
          class="stat-card-value",
          "\{count_tiles(model.grid)} / \{canvas_total}",
        ),
      ]),
      @html.div(class="stat-card", [
        @html.span(class="stat-card-label", "可撤销"),
        @html.strong(
          class="stat-card-value",
          "\{model.undo_stack.length()} 步",
        ),
      ]),
    ]),
    @html.div(class="stat-list", [
      stat_line("草地", "\{count_tile(model.grid, 1)} 格", 1),
      stat_line("泥土", "\{count_tile(model.grid, 2)} 格", 2),
      stat_line("石块", "\{count_tile(model.grid, 3)} 格", 3),
      stat_line("水面", "\{count_tile(model.grid, 4)} 格", 4),
    ]),
    @html.div(class="action-grid", [
      @html.button(
        type_="button",
        class="btn btn-sm",
        disabled=model.undo_stack.length() == 0,
        on_click=emit(Undo),
        "撤销",
      ),
      @html.button(
        type_="button",
        class="btn btn-sm",
        disabled=model.redo_stack.length() == 0,
        on_click=emit(Redo),
        "重做",
      ),
      @html.button(
        type_="button",
        class="btn btn-sm",
        on_click=emit(Clear),
        "清空画布",
      ),
      @html.button(
        type_="button",
        class="btn btn-sm",
        on_click=emit(LoadSample),
        "载入示例",
      ),
    ]),
  ])
}

///|
fn workbench(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  @html.section(id="workbench", class="workbench", [
    @html.div(class="workbench-head", [
      @html.div([
        @html.p(class="eyebrow", "Interactive Draft"),
        @html.h2(
          class="section-title",
          "一个小画布，完整走通状态流。",
        ),
      ]),
      @html.p(
        class="workbench-note",
        "选择图块 → 点击格子绘制 → 撤销 / 重做 / 清空 / 载入示例。所有按钮都由 Rabbita 的 emit(Msg) 驱动。",
      ),
    ]),
    @html.div(class="workspace", [
      palette_panel(model, emit),
      grid_panel(model, emit),
      inspector_panel(model, emit),
    ]),
  ])
}

///|
fn note_card(kicker : String, title : String, body : String) -> @html.Html {
  @html.article(class="note-card", [
    @html.span(class="note-kicker", kicker),
    @html.h3(title),
    @html.p(body),
  ])
}

///|
fn notes_section() -> @html.Html {
  @html.section(id="how", class="how", [
    @html.div(class="section-head", [
      @html.p(class="eyebrow", "How it works"),
      @html.h2(
        class="section-title",
        "三件小事，说明它是怎么跑起来的。",
      ),
    ]),
    @html.div(class="note-grid", [
      note_card(
        "01 · 库", "moonbit-community/rabbita", "Rabbita 是 MoonBit 的声明式函数式 Web UI 框架，受 Elm 与 Bonsai 启发；本页用 @html 构建视图，用 create_pure_state 管理组件状态。",
      ),
      note_card(
        "02 · 状态", "Model → Msg → update", "模型是带派生的 Eq 数据结构；每次按钮点击发出一个 Msg，纯函数 step 计算下一个 Model，框架负责增量更新 DOM。",
      ),
      note_card(
        "03 · 运行", "MoonBit → JavaScript", "源码编译为一个 IIFE 脚本，index.html 直接加载 app.js，不需要 Node 或前端构建工具即可打开。",
      ),
    ]),
  ])
}

///|
fn footer() -> @html.Html {
  @html.footer(class="site-footer", [
    @html.div(class="footer-inner", [
      @html.div(class="footer-brand", [
        @html.span(class="brand-name", "PixelTessera"),
        @html.p(
          "MoonBit × Rabbita 迷你网页示例：纯 MoonBit 视图与状态、类型化交互、离线可运行。",
        ),
      ]),
      @html.div(class="footer-meta", [
        @html.span("MIT License · Copyright (c) 2026 苹果喵喵"),
        @html.a(
          href="https://github.com/PingGuoMiaoMiao/PixelTessera",
          target=@html.Target::Blank,
          rel="noreferrer",
          "GitHub",
        ),
      ]),
    ]),
  ])
}

///|
fn view(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  @html.div(class="page", [
    header(emit),
    @html.main_(class="wrap", [
      hero(emit),
      workbench(model, emit),
      notes_section(),
    ]),
    footer(),
  ])
}

///|
fn main {
  @rabbita.new(fn() {
    let (model, emit) = @rabbita.create_pure_state(initial_model(), update=step)
    model.view(model => view(model, emit))
  }).mount("app")
}
