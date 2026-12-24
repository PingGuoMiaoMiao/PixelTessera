// PixelTessera · MoonBit × Rabbita page — reference-aligned layout.
// Copyright (c) 2026 苹果喵喵
// SPDX-License-Identifier: MIT

///|
fn mark_text(text : String) -> @html.Html {
  @html.span(class="mark", text)
}

///|
fn check_icon() -> @html.Html {
  @html.span(class="check-icon", "✓")
}

///|
fn page_marketing_header() -> @html.Html {
  @html.header(class="site-header", id="top", [
    @html.div(class="header-inner", [
      brand(),
      @html.nav(class="site-nav", [
        @html.a(href="#stage", "功能"),
        @html.a(href="#details", "细节"),
        @html.a(href="#how", "工作流"),
        @html.a(href="#modules", "模块"),
        @html.a(href="#faq", "常见问题"),
      ]),
      @html.div(class="header-actions", [
        @html.a(
          href="https://github.com/moonbit-community/rabbita",
          target=@html.Target::Blank,
          rel="noreferrer",
          class="btn btn-ghost btn-sm",
          "Rabbita 0.20",
        ),
        @html.a(href="../index.html", class="btn btn-sm", "打开 PixelTessera"),
      ]),
    ]),
  ])
}

///|
fn page_marketing_hero() -> @html.Html {
  @html.section(class="wrap hero", [
    @html.nav(class="crumbs", [
      @html.span(class="crumbs-muted", "功能"),
      @html.span(class="crumbs-sep", "/"),
      @html.span("关卡草稿工作台"),
    ]),
    @html.h1(class="display", [
      @html.text("这张 8×5 像素草稿，"),
      @html.br(),
      mark_text("点一下就能改"),
      @html.text("。"),
    ]),
    @html.p(
      class="lead",
      "选图块、点格子、撤销重做，状态一直留在同一个 Model 里。它是一个由 MoonBit 编写的真实小页面：Rabbita 负责声明式视图和增量更新，编译成单个 JavaScript 文件后直接打开就能用。",
    ),
    @html.div(class="actions", [
      @html.a(href="#stage", class="btn btn-primary", "开始编辑"),
      @html.a(href="#how", class="btn", "看看怎么实现"),
    ]),
    @html.ul(class="hero-checks", [
      @html.li("纯 MoonBit 状态与视图"),
      @html.li("类型化消息更新"),
      @html.li("可离线打开的静态页面"),
    ]),
  ])
}

///|
fn page_palette_panel(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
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
            @html.span(class="palette-badge", "已选")
          } else {
            @html.nothing
          },
        ],
      ),
    )
  }
  @html.aside(class="editor-panel palette-panel", [
    @html.div(class="editor-panel-head", [
      @html.span(class="panel-kicker", "PALETTE"),
      @html.strong("图块"),
    ]),
    @html.div(class="palette-list", items),
    @html.p(
      class="panel-note",
      "先选图块，再点画布格子；空地 / 橡皮可擦除。",
    ),
  ])
}

///|
fn page_canvas_panel(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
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
  @html.section(class="editor-panel canvas-panel", [
    @html.div(class="canvas-head", [
      @html.div([
        @html.span(class="panel-kicker", "CANVAS"),
        @html.strong("迷你关卡 8 × 5"),
      ]),
      @html.div(class="canvas-tools", [
        @html.span(
          class="tool-chip",
          "当前：\{tile_name(model.selected_tile)}",
        ),
        @html.button(
          type_="button",
          class="mini-btn",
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
fn page_inspector_panel(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  let canvas_total = COLS * ROWS
  @html.aside(class="editor-panel inspector", [
    @html.div(class="editor-panel-head", [
      @html.span(class="panel-kicker", "INSPECTOR"),
      @html.strong("当前状态"),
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
        class="mini-btn",
        disabled=model.undo_stack.length() == 0,
        on_click=emit(Undo),
        "撤销",
      ),
      @html.button(
        type_="button",
        class="mini-btn",
        disabled=model.redo_stack.length() == 0,
        on_click=emit(Redo),
        "重做",
      ),
      @html.button(
        type_="button",
        class="mini-btn",
        on_click=emit(Clear),
        "清空画布",
      ),
      @html.button(
        type_="button",
        class="mini-btn",
        on_click=emit(LoadSample),
        "载入示例",
      ),
    ]),
  ])
}

///|
fn page_stage(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  @html.section(class="wrap stage-section", id="stage", [
    @html.div(class="stage-shell", [
      @html.div(class="stage-frame", [
        @html.div(class="stage-bar", [
          @html.span(class="stage-light", ""),
          @html.span(class="stage-name", "苔原小径 · 迷你草稿"),
          @html.span(class="stage-live", "实时演示"),
          @html.button(
            type_="button",
            class="stage-take",
            on_click=emit(LoadSample),
            "重置示例",
          ),
        ]),
        @html.div(class="stage-view", [
          @html.div(class="editor-grid", [
            page_palette_panel(model, emit),
            page_canvas_panel(model, emit),
            page_inspector_panel(model, emit),
          ]),
        ]),
      ]),
    ]),
  ])
}

///|
fn stat_item(value : String, label : String) -> @html.Html {
  @html.div(class="stat-item", [
    @html.dt(class="stat-label", label),
    @html.dd(class="stat-number", value),
  ])
}

///|
fn page_stats() -> @html.Html {
  @html.section(class="wrap stats-wrap", [
    @html.dl(class="stats", [
      stat_item("40", "个可编辑格，8 × 5 迷你画布"),
      stat_item("5", "个图块选项，包含空地 / 橡皮"),
      stat_item("2", "条历史栈：撤销与重做"),
      stat_item("1", "个 IIFE 脚本，离线直接打开"),
    ]),
  ])
}

///|
fn pain_row(left : String, right : String) -> @html.Html {
  @html.div(class="pain-row", [
    @html.dt(class="pain-question", left),
    @html.dd(class="pain-answer", [check_icon(), @html.span(right)]),
  ])
}

///|
fn page_pains() -> @html.Html {
  @html.section(class="wrap section", id="compare", [
    @html.header(class="section-head", [
      @html.h2(class="section-title", [
        @html.text("这些"),
        mark_text("是不是很熟悉"),
        @html.text("？"),
      ]),
    ]),
    @html.div(class="pains", [
      @html.div(class="pains-head", [
        @html.span("一般的前端做法"),
        @html.span("在这张 MoonBit 页面里"),
      ]),
      @html.dl(class="pains-list", [
        pain_row(
          "状态散落在各个 DOM 节点里，改一处要到处同步。", "Model 集中保存页面状态，每次交互只返回新的 Model。",
        ),
        pain_row(
          "事件监听和手工 DOM 操作越写越多，行为难以追踪。",
          "按钮通过 emit(Msg) 发出类型化消息，纯函数 step 统一处理。",
        ),
        pain_row(
          "想做像素风格页面，只能逐页拼样式，细节很难统一。",
          "共享 CSS 变量、像素描边、点阵画布与 Fusion Pixel 字体。",
        ),
        pain_row(
          "前端项目往往要装 Node 和一长串构建依赖才能跑。", "MoonBit 编译成单个 IIFE 脚本，打开 index.html 即可运行。",
        ),
      ]),
    ]),
  ])
}

///|
fn page_parts_nav() -> @html.Html {
  @html.nav(class="wrap parts-nav", [
    @html.ol(class="parts-list", [
      @html.li(
        @html.a(href="#part-1", [
          @html.span(class="part-n", "01"),
          @html.text("状态模型"),
        ]),
      ),
      @html.li(
        @html.a(href="#part-2", [
          @html.span(class="part-n", "02"),
          @html.text("交互预览"),
        ]),
      ),
      @html.li(
        @html.a(href="#part-3", [
          @html.span(class="part-n", "03"),
          @html.text("消息更新"),
        ]),
      ),
      @html.li(
        @html.a(href="#part-4", [
          @html.span(class="part-n", "04"),
          @html.text("统一样式"),
        ]),
      ),
      @html.li(
        @html.a(href="#part-5", [
          @html.span(class="part-n", "05"),
          @html.text("编译运行"),
        ]),
      ),
    ]),
  ])
}

///|
fn how_box(label : String, steps : Array[String]) -> @html.Html {
  let items : Array[@html.Html] = []
  for s in steps {
    items.push(@html.li(s))
  }
  @html.div(class="f-how", [
    @html.span(class="how-label", label),
    @html.ol(class="how-steps", items),
  ])
}

///|
fn preview_visual() -> @html.Html {
  let scene = [
    0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 2, 2,
    4, 4, 2, 2,
  ]
  let cells : Array[@html.Html] = []
  for tile in scene {
    cells.push(@html.span(class="scene-cell tile-\{tile}", ""))
  }
  @html.div(class="f-visual", [
    @html.div(class="visual-frame", [
      @html.div(class="visual-bar", [
        @html.span(class="visual-dot", ""),
        @html.span("playtest / preview"),
        @html.span(class="visual-spacer", ""),
        @html.span("MoonBit UI"),
      ]),
      @html.div(class="preview-stage", [
        @html.div(class="scene-grid", cells),
        @html.span(class="scene-player", ""),
        @html.div(class="preview-hud", [
          @html.span(class="hud-chip", "实时预览"),
          @html.span("← → 移动 · 空格 跳跃"),
        ]),
      ]),
      @html.div(
        class="visual-caption",
        "画完直接预览，不用导出、也不用写控制器。",
      ),
    ]),
  ])
}

///|
fn palette_visual() -> @html.Html {
  let names = ["草地", "泥土", "石块", "水面", "橡皮"]
  let cards : Array[@html.Html] = []
  for i in 0..<5 {
    let tile = if i == 4 { 0 } else { i + 1 }
    cards.push(
      @html.div(class="showcase-card" + (if i == 1 { " active" } else { "" }), [
        @html.span(class="swatch swatch-lg tile-\{tile}", ""),
        @html.span(class="showcase-name", names[i]),
      ]),
    )
  }
  @html.div(class="f-visual", [
    @html.div(class="visual-frame", [
      @html.div(class="visual-bar", [
        @html.span(class="visual-dot", ""),
        @html.span("tile palette / css"),
        @html.span(class="visual-spacer", ""),
        @html.span("5 tiles"),
      ]),
      @html.div(class="palette-showcase", cards),
      @html.div(
        class="visual-caption",
        "每个图块是独立 CSS 类，与 MoonBit 状态解耦。",
      ),
    ]),
  ])
}

///|
fn page_features() -> @html.Html {
  @html.div(class="wrap feature-rows", [
    @html.article(id="part-1", class="feature-row plain", [
      @html.div(class="feature-copy", [
        @html.span(class="part-tag", "01 / 状态模型"),
        @html.h2(class="section-title", [
          @html.text("把状态、视图与交互，"),
          @html.br(),
          mark_text("放进同一个模型"),
          @html.text("。"),
        ]),
        @html.p(
          class="body-copy",
          "页面只维护一个 Model：8×5 的格子数组、当前图块、撤销与重做栈、网格开关和最近操作。视图从 Model 推导，任何按钮都只发出一个 Msg。",
        ),
        how_box("状态长这样", [
          "Model：grid · selected_tile · undo_stack · redo_stack", "Msg：SelectTile / Paint / Undo / Redo / Clear / ToggleGrid",
          "step：纯函数，输入旧 Model 与 Msg，返回新 Model",
        ]),
      ]),
    ]),
    @html.article(id="part-2", class="feature-row split flip", [
      preview_visual(),
      @html.div(class="feature-copy", [
        @html.span(class="part-tag", "02 / 交互预览"),
        @html.h2(class="section-title", [
          @html.text("点一下格子，"),
          mark_text("马上看到变化"),
          @html.text("。"),
        ]),
        @html.p(
          class="body-copy",
          "选择图块后点击画布格子，Rabbita 会发出 Paint(row, col) 消息；纯函数 step 生成新 Model，框架只更新发生变化的 DOM 节点。",
        ),
        @html.div(class="mini-checks", [
          @html.div([
            check_icon(),
            @html.span("5 个图块选项，包含空地 / 橡皮"),
          ]),
          @html.div([
            check_icon(),
            @html.span("点击即可绘制，状态实时反映到统计面板"),
          ]),
          @html.div([
            check_icon(),
            @html.span("桌面与窄屏布局都能操作"),
          ]),
        ]),
        @html.a(href="#stage", class="more-link", "回到工作台 ↗"),
      ]),
    ]),
    @html.article(id="part-3", class="feature-row plain", [
      @html.div(class="feature-copy", [
        @html.span(class="part-tag", "03 / 消息更新"),
        @html.h2(class="section-title", [
          @html.text("每个操作，都是"),
          @html.br(),
          mark_text("一条可追踪的消息"),
          @html.text("。"),
        ]),
        @html.p(
          class="body-copy",
          "撤销、重做、清空、重载示例与网格开关全部走同一条更新路径；历史栈只保存格子快照，行为可预测、也方便在 MoonBit 里单独测试。",
        ),
        how_box("交互路径", [
          "点击 → emit(Msg) → Rabbita 调度 → step(model, msg)", "修改格子时先把当前 grid 压入 undo_stack，再清空 redo_stack",
          "撤销 / 重做只交换两条栈顶快照，不触碰任何 DOM",
        ]),
      ]),
    ]),
    @html.article(id="part-4", class="feature-row split flip", [
      palette_visual(),
      @html.div(class="feature-copy", [
        @html.span(class="part-tag", "04 / 统一样式"),
        @html.h2(class="section-title", [
          @html.text("五块图块，"),
          mark_text("一套统一的视觉语言"),
          @html.text("。"),
        ]),
        @html.p(
          class="body-copy",
          "纸张底色、1.5px 描边、黄色强调与 Fusion Pixel 字体都来自同一组 CSS 变量；图块图案用纯 CSS 渐变绘制，不引入外部图片资源。",
        ),
        @html.div(class="mini-checks", [
          @html.div([
            check_icon(),
            @html.span("点阵背景、像素描边卡片与纸质面板"),
          ]),
          @html.div([
            check_icon(),
            @html.span("字体随页面本地打包，保留 OFL 许可"),
          ]),
          @html.div([
            check_icon(),
            @html.span("MIT 许可与版权声明完整保留"),
          ]),
        ]),
      ]),
    ]),
    @html.article(id="part-5", class="feature-row plain", [
      @html.div(class="feature-copy", [
        @html.span(class="part-tag", "05 / 编译运行"),
        @html.h2(class="section-title", [
          @html.text("从 MoonBit 源码，到一个"),
          @html.br(),
          mark_text("可离线打开的单页"),
          @html.text("。"),
        ]),
        @html.p(
          class="body-copy",
          "页面使用 MoonBit 的声明式前端框架 Rabbita 构建：moonbit-community/rabbita@0.20.0。视图由 @html 构造，状态由 @rabbita.create_pure_state 管理。",
        ),
        @html.pre(class="code-block", [
          @html.code(
            "cd moonbit-web\nmoon check --target js\nmoon build --target js --release\ncp _build/js/release/build/web.js app.js",
          ),
        ]),
      ]),
    ]),
  ])
}

///|
fn detail_item(title : String, body : String) -> @html.Html {
  @html.div(class="detail-item", [@html.dt(title), @html.dd(body)])
}

///|
fn page_details() -> @html.Html {
  @html.section(class="wrap section", id="details", [
    @html.header(class="section-head", [
      @html.h2(class="section-title", [
        @html.text("小地方，"),
        mark_text("也做到位"),
        @html.text("。"),
      ]),
    ]),
    @html.dl(class="details-grid", [
      detail_item(
        "纯 MoonBit 状态", "一个 Model 包含网格、当前图块、撤销与重做栈，交互逻辑集中在 step 中。",
      ),
      detail_item(
        "声明式视图", "所有元素由 Rabbita 的 @html 构造器生成，不需要手写 DOM 操作。",
      ),
      detail_item(
        "单文件产物", "编译结果是一个 IIFE JavaScript 文件，直接挂到页面上的 #app 节点。",
      ),
      detail_item(
        "离线可用", "字体、样式与脚本都随目录提供，不需要 Node 或在线服务即可打开。",
      ),
      detail_item(
        "可撤销历史", "每次绘制前保存快照，撤销与重做互不干扰，状态面板显示剩余步数。",
      ),
      detail_item(
        "图块统计", "草地、泥土、石块、水面与已绘制数量实时从 Model 推导。",
      ),
      detail_item(
        "响应式布局", "桌面、平板与移动端都有对应断点，不出现横向溢出。",
      ),
      detail_item(
        "许可合规", "代码采用 MIT License；Fusion Pixel 字体采用 SIL OFL 1.1 并附带许可文本。",
      ),
    ]),
  ])
}

///|
fn step_card(num : String, title : String, body : String) -> @html.Html {
  @html.li(class="step-card", [
    @html.span(class="step-no", num),
    @html.h3(class="step-title", title),
    @html.p(class="step-text", body),
  ])
}

///|
fn page_how() -> @html.Html {
  @html.section(class="wrap section", id="how", [
    @html.header(class="section-head", [
      @html.h2(class="section-title", [
        @html.text("从空白画布到"),
        mark_text("你的小关卡"),
        @html.text("。"),
      ]),
    ]),
    @html.ol(class="steps", [
      step_card(
        "01", "选一个图块", "在左侧图块面板选择草地、泥土、石块、水面或空地 / 橡皮。",
      ),
      step_card(
        "02", "点一下格子", "点击画布里的任意格子，发出 Paint(row, col) 消息更新 Model。",
      ),
      step_card(
        "03", "撤销或重做", "用右侧操作按钮回退与重放；历史栈会记录每一步。",
      ),
      step_card(
        "04", "重载示例", "随时回到初始的 8×5 示例关卡，继续下一轮尝试。",
      ),
    ]),
  ])
}

///|
fn key_row(label : String, keys : Array[String]) -> @html.Html {
  let badges : Array[@html.Html] = []
  for k in keys {
    badges.push(@html.span(class="kbd", k))
  }
  @html.div(class="key-row", [
    @html.span(class="key-label", label),
    @html.span(class="kbd-list", badges),
  ])
}

///|
fn page_keys() -> @html.Html {
  @html.section(class="wrap section", id="keys", [
    @html.header(class="section-head", [
      @html.h2(class="section-title", [
        @html.text("几个动作，"),
        mark_text("一眼就懂"),
        @html.text("。"),
      ]),
    ]),
    @html.div(class="keys-box", [
      @html.div(class="keys-grid", [
        key_row("选择图块", ["Click"]),
        key_row("绘制格子", ["Click"]),
        key_row("撤销", ["Button"]),
        key_row("重做", ["Button"]),
        key_row("清空 / 载入示例", ["Button"]),
        key_row("显示 / 隐藏网格", ["Button"]),
      ]),
    ]),
    @html.p(
      class="keys-note",
      "当前页面只依赖鼠标与触控；所有操作都会即时更新右侧统计与最近操作日志。",
    ),
  ])
}

///|
fn module_card(
  icon : String,
  title : String,
  code : String,
  body : String,
) -> @html.Html {
  @html.article(class="module-card", [
    @html.span(class="module-icon", icon),
    @html.h3(title),
    @html.span(class="module-code", code),
    @html.p(body),
  ])
}

///|
fn page_modules() -> @html.Html {
  @html.section(class="wrap section", id="modules", [
    @html.header(class="section-head", [
      @html.h2(class="section-title", [
        @html.text("小模块，"),
        mark_text("拼成完整页面"),
        @html.text("。"),
      ]),
    ]),
    @html.div(class="module-grid", [
      module_card(
        "R", "Rabbita", "moonbit-community/rabbita", "声明式 Web UI 框架，提供组件状态、命令和增量 DOM 更新。",
      ),
      module_card(
        "H", "@html 视图", "rabbita/html", "用 MoonBit 函数构造 HTML 元素与属性，不需要拼接模板字符串。",
      ),
      module_card(
        "M", "Model", "grid · selected_tile · stacks", "页面的唯一事实来源，包含格子、当前图块和历史栈。",
      ),
      module_card(
        "G", "Msg", "enum Msg", "描述用户意图的类型化消息：选择、绘制、撤销、重做、清空、切换网格。",
      ),
      module_card(
        "S", "step", "step(model, msg) -> Model", "纯函数更新逻辑，收到旧状态和消息后返回新状态。",
      ),
      module_card(
        "J", "app.js", "moon build --target js", "编译产物，单个 IIFE 脚本挂载到 index.html 的 #app 节点。",
      ),
    ]),
  ])
}

///|
fn faq_item(question : String, answer : String, open : Bool) -> @html.Html {
  @html.details(open~, class="faq-item", [
    @html.summary(question),
    @html.p(class="faq-answer", answer),
  ])
}

///|
fn page_faq() -> @html.Html {
  @html.section(class="wrap section", id="faq", [
    @html.header(class="section-head", [
      @html.h2(class="section-title", "你可能想问。"),
    ]),
    @html.div(class="faq-box", [
      faq_item(
        "这个页面用了什么 MoonBit 库？", "使用 moonbit-community/rabbita@0.20.0，通过 @html 构造视图、create_pure_state 管理状态；API 均通过 moon ide doc 查询并由编译器验证。",
        true,
      ),
      faq_item(
        "怎么运行这个页面？", "直接打开 moonbit-web/index.html 即可。它加载同目录的 app.js，不需要服务器，也不需要安装 Node。",
        false,
      ),
      faq_item(
        "如何修改页面内容？", "编辑 moonbit-web/main.mbt 与 page.mbt，然后执行 moon build --target js --release，并把 _build/js/release/build/web.js 复制为 app.js。",
        false,
      ),
      faq_item(
        "数据会保存到服务器吗？", "不会。这个示例的所有状态都在浏览器内存里，刷新页面会回到初始的 8×5 示例关卡。",
        false,
      ),
      faq_item(
        "为什么页面只有一个 app.js？", "MoonBit 的 JS 后端把整个程序编译成一个 IIFE 脚本，适合直接放进静态页面或 GitHub Pages。",
        false,
      ),
      faq_item(
        "许可证是什么？", "代码采用 MIT License，版权声明保留在仓库 LICENSE 与源文件头部；Fusion Pixel 字体使用 SIL OFL 1.1，许可文本位于 assets/fonts/OFL.txt。",
        false,
      ),
    ]),
  ])
}

///|
fn page_finale() -> @html.Html {
  @html.section(class="wrap finale-wrap", [
    @html.div(class="finale", [
      @html.h2(class="display", [
        @html.text("你的 MoonBit 页面，值得"),
        @html.br(),
        mark_text("亲手点一下"),
        @html.text("。"),
      ]),
      @html.p(
        "回到工作台，选一块图块，点一下格子；然后看看它是怎么由 Model、Msg 和 step 驱动起来的。",
      ),
      @html.div(class="actions", [
        @html.a(href="#stage", class="btn btn-primary", "回到工作台"),
        @html.a(
          href="https://github.com/PingGuoMiaoMiao/PixelTessera/tree/main/moonbit-web",
          target=@html.Target::Blank,
          rel="noreferrer",
          class="btn",
          "查看源码",
        ),
      ]),
    ]),
  ])
}

///|
fn footer_col(title : String, links : Array[@html.Html]) -> @html.Html {
  @html.nav(class="footer-col", [@html.h3(title), @html.ul(links)])
}

///|
fn footer_link(href : String, label : String) -> @html.Html {
  @html.li(@html.a(href~, label))
}

///|
fn footer_text(label : String) -> @html.Html {
  @html.li(@html.span(label))
}

///|
fn page_marketing_footer() -> @html.Html {
  @html.footer(class="site-footer", [
    @html.div(class="footer-inner", [
      @html.div(class="footer-brand", [
        @html.span(class="brand-name", "PixelTessera"),
        @html.p(
          "MoonBit × Rabbita 迷你网页示例：纯 MoonBit 状态与视图、类型化交互、离线可运行。",
        ),
      ]),
      footer_col("页面", [
        footer_link("#stage", "迷你工作台"),
        footer_link("#details", "细节"),
        footer_link("#how", "工作流"),
        footer_link("#faq", "常见问题"),
      ]),
      footer_col("技术", [
        footer_link("https://github.com/moonbit-community/rabbita", "Rabbita"),
        footer_link("https://moonbitlang.com/", "MoonBit"),
        footer_link("../index.html", "PixelTessera 主页"),
        footer_link("../editor.html", "PixelTessera 编辑器"),
      ]),
      footer_col("许可", [
        footer_link("../LICENSE", "MIT License"),
        footer_link("../assets/fonts/OFL.txt", "字体许可 OFL"),
        footer_text("Copyright (c) 2026 苹果喵喵"),
      ]),
    ]),
    @html.div(class="footer-bottom-wrap", [
      @html.div(class="footer-bottom", [
        @html.span("MIT License · Copyright (c) 2026 苹果喵喵"),
        @html.span("由 MoonBit + Rabbita 编译生成 · 单页静态站点"),
      ]),
    ]),
  ])
}

///|
fn page_view(model : Model, emit : @cmd.Emit[Msg]) -> @html.Html {
  @html.div(class="page", [
    page_marketing_header(),
    @html.main_(class="page-main", [
      page_marketing_hero(),
      page_stage(model, emit),
      page_stats(),
      page_pains(),
      page_parts_nav(),
      page_features(),
      page_details(),
      page_how(),
      page_keys(),
      page_modules(),
      page_faq(),
      page_finale(),
    ]),
    page_marketing_footer(),
  ])
}
