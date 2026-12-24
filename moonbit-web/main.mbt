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
fn view(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  page_view(model, emit)
}

///|
fn main {
  @rabbita.new(fn() {
    let (model, emit) = @rabbita.create_pure_state(initial_model(), update=step)
    model.view(model => view(model, emit))
  }).mount("app")
}
