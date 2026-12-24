/*! PixelTessera MoonBit × Rabbita mini page — Copyright (c) 2026 苹果喵喵 — MIT License (see ../LICENSE). */
(() => {
  function _M0TP319moonbit_2dcommunity7rabbita3cmd2Op(param0, param1, param2, param3, param4) {
    this.invoke = param0;
    this.settle = param1;
    this.resume_ = param2;
    this.identify = param3;
    this.debug = param4;
  }
  function _M0DTP319moonbit_2dcommunity7rabbita3cmd3Cmd5Batch(param0) {
    this._0 = param0;
  }
  _M0DTP319moonbit_2dcommunity7rabbita3cmd3Cmd5Batch.prototype.$tag = 0;
  function _M0DTP319moonbit_2dcommunity7rabbita3cmd3Cmd6Invoke(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP319moonbit_2dcommunity7rabbita3cmd3Cmd6Invoke.prototype.$tag = 1;
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita3cmd3CmdE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPC13ref3RefGiE(param0) {
    this.val = param0;
  }
  function _M0TPC16string10StringView(param0, param1, param2) {
    this.str = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem.prototype.$tag = 0;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Text(param0) {
    this._0 = param0;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Text.prototype.$tag = 1;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Frag(param0) {
    this._0 = param0;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Frag.prototype.$tag = 2;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode5Thunk(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode5Thunk.prototype.$tag = 3;
  function _M0TP419moonbit_2dcommunity7rabbita8internal6duplix5Scope(param0, param1, param2, param3) {
    this.id = param0;
    this.parent = param1;
    this.sub_scopes = param2;
    this.cleanups = param3;
  }
  function _M0TPB9ArrayViewGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGWEuE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
    this.coro_id = param0;
    this.curr_coro = param1;
    this.run_later = param2;
    this.all_coros = param3;
  }
  function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHost(param0) {
    this.stores = param0;
  }
  function _M0TPB9ArrayViewGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function $oob() {
    throw new Error("Index out of bounds");
  }
  class $PanicError extends Error {}
  function $panic(message) {
    throw new $PanicError(message);
  }
  function _M0TPB13StringBuilder(param0) {
    this.val = param0;
  }
  var _M0FPB12random__seed = () => {
    const cryptoObj = globalThis.crypto;
    if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
      try {
        const array = new Uint32Array(1);
        cryptoObj.getRandomValues(array);
        return array[0] | 0; // Convert to signed 32
      } catch (_) {
        // The host refuses Web Crypto here, e.g. Workers at module load
      }
    }
    return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
  };
  function _M0TPB6Hasher(param0) {
    this.acc = param0;
  }
  var _M0FPB19int__to__string__js = (x, radix) => {
    return x.toString(radix);
  };
  function _M0TPB4IterGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function _M0TPB5ArrayGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  function _M0TPB3MapGssE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB3MapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB8MutLocalGORPB5EntryGssEE(param0) {
    this.val = param0;
  }
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
  }
  function _M0TPB8MutLocalGORPB5EntryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(param0) {
    this.val = param0;
  }
  function _M0TPB3MapGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB9ArrayViewGsE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPC15deque5DequeGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(param0, param1, param2) {
    this.buf = param0;
    this.len = param1;
    this.head = param2;
  }
  function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
  }
  function _M0TPC13set5EntryGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(param0, param1, param2, param3, param4) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
  }
  function _M0TPB8MutLocalGORPC13set5EntryGRPC35async8internal9coroutine9CoroutineEE(param0) {
    this.val = param0;
  }
  function _M0DTPC35async8internal9coroutine5State4Done() {}
  _M0DTPC35async8internal9coroutine5State4Done.prototype.$tag = 0;
  var _M0DTPC35async8internal9coroutine5State4Done__ = new _M0DTPC35async8internal9coroutine5State4Done();
  function _M0DTPC35async8internal9coroutine5State4Fail(param0) {
    this._0 = param0;
  }
  _M0DTPC35async8internal9coroutine5State4Fail.prototype.$tag = 1;
  function _M0DTPC35async8internal9coroutine5State9Cancelled() {}
  _M0DTPC35async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
  var _M0DTPC35async8internal9coroutine5State9Cancelled__ = new _M0DTPC35async8internal9coroutine5State9Cancelled();
  function _M0DTPC35async8internal9coroutine5State7Running() {}
  _M0DTPC35async8internal9coroutine5State7Running.prototype.$tag = 3;
  var _M0DTPC35async8internal9coroutine5State7Running__ = new _M0DTPC35async8internal9coroutine5State7Running();
  function _M0DTPC35async8internal9coroutine5State7Suspend(param0) {
    this._0 = param0;
  }
  _M0DTPC35async8internal9coroutine5State7Suspend.prototype.$tag = 4;
  function _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
  function _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
  function _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
  function _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
  function _M0TPC35async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
    this.coro_id = param0;
    this.state = param1;
    this.shielded = param2;
    this.cancelled = param3;
    this.ready = param4;
    this.downstream = param5;
    this.loc = param6;
  }
  function _M0DTPC16result6ResultGOOuRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOOuRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16option6OptionGOuE4None() {}
  _M0DTPC16option6OptionGOuE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGOuE4None__ = new _M0DTPC16option6OptionGOuE4None();
  function _M0DTPC16option6OptionGOuE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGOuE4Some.prototype.$tag = 1;
  function _M0DTPC35async8internal9coroutine75_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176(param0) {
    this._0 = param0;
  }
  _M0DTPC35async8internal9coroutine75_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176.prototype.$tag = 0;
  function _M0DTPC35async8internal9coroutine75_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1(param0) {
    this._0 = param0;
  }
  _M0DTPC35async8internal9coroutine75_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1.prototype.$tag = 1;
  var _M0FPC35async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
  function _M0TPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(param0) {
    this.val = param0;
  }
  function _M0TPC13ref3RefGdE(param0) {
    this.val = param0;
  }
  function _M0TP319moonbit_2dcommunity7rabbita6common5Mouse(param0, param1, param2) {
    this.screen = param0;
    this.offset = param1;
    this.client = param2;
  }
  function _M0TP319moonbit_2dcommunity7rabbita6common8Keyboard(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this.key_value = param0;
    this.code_value = param1;
    this.alt_pressed = param2;
    this.ctrl_pressed = param3;
    this.shift_pressed = param4;
    this.meta_pressed = param5;
    this.composing = param6;
    this.repeated = param7;
    this.location_value = param8;
  }
  function _M0TP319moonbit_2dcommunity7rabbita6common6Scroll(param0, param1, param2) {
    this.scroll_offset = param0;
    this.scroll_width = param1;
    this.scroll_height = param2;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal3any7WrapperGRP212pixeltessera3web3MsgE(param0) {
    this.value = param0;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMapGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(param0, param1, param2) {
    this.slots = param0;
    this.gens = param1;
    this.free = param2;
  }
  function _M0TPB5ArrayGORP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGjE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGiE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal7slotmap2Id(param0, param1) {
    this.gen = param0;
    this.idx = param1;
  }
  var _M0MPC25async9js__async11AbortSignal7aborted = (signal) => signal.aborted;
  var _M0MPC25async9js__async11AbortSignal9on__abort = (signal, f) => signal.addEventListener('abort', f, { once: true });
  var _M0MPC25async9js__async11AbortSignal23remove__abort__listener = (signal, f) => signal.removeEventListener('abort', f);
  var _M0MPC25async9js__async7JsValue12abort__error = () => {
     const err = new Error()
     err.name = 'AbortError'
     return err
   };
  var _M0MPC25async9js__async7JsValue12new__promise = (f) => new Promise(f);
  function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE19_2adefer__try_2f150(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE19_2adefer__try_2f150.prototype.$tag = 0;
  function _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__1(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__1.prototype.$tag = 1;
  function _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE12_2atry_2f155(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE12_2atry_2f155.prototype.$tag = 2;
  function _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__3(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__3.prototype.$tag = 3;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE4None();
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE4Some.prototype.$tag = 1;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd3CmdRP319moonbit_2dcommunity7rabbita3cmd10HydrateExnE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd3CmdRP319moonbit_2dcommunity7rabbita3cmd10HydrateExnE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd3CmdRP319moonbit_2dcommunity7rabbita3cmd10HydrateExnE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd3CmdRP319moonbit_2dcommunity7rabbita3cmd10HydrateExnE2Ok.prototype.$tag = 1;
  function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
  _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 4;
  function _M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eUnhandled_2eUnhandled() {}
  _M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eUnhandled_2eUnhandled.prototype.$tag = 3;
  var _M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eUnhandled_2eUnhandled__ = new _M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eUnhandled_2eUnhandled();
  function _M0DTPC15error5Error60moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eUnhandled() {}
  _M0DTPC15error5Error60moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eUnhandled.prototype.$tag = 2;
  var _M0DTPC15error5Error60moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eUnhandled__ = new _M0DTPC15error5Error60moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eUnhandled();
  function _M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eFallback() {}
  _M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eFallback.prototype.$tag = 1;
  function _M0DTPC15error5Error55moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eSkip() {}
  _M0DTPC15error5Error55moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eSkip.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGURPC14json4JsonRP319moonbit_2dcommunity7rabbita3cmd3CmdEERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGURPC14json4JsonRP319moonbit_2dcommunity7rabbita3cmd3CmdEERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGURPC14json4JsonRP319moonbit_2dcommunity7rabbita3cmd3CmdEERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGURPC14json4JsonRP319moonbit_2dcommunity7rabbita3cmd3CmdEERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGsRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGsRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGsRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGsRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGRPC15debug4ReprRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC15debug4ReprRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRPC15debug4ReprRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC15debug4ReprRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGRP319moonbit_2dcommunity7rabbita3cmd3CmdERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGRP319moonbit_2dcommunity7rabbita3cmd3CmdERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGRP319moonbit_2dcommunity7rabbita3cmd3CmdERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGRP319moonbit_2dcommunity7rabbita3cmd3CmdERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE2Ok.prototype.$tag = 1;
  var _M0MP319moonbit_2dcommunity7rabbita3dom6Window12current__url = (self) => { return self.location.href; };
  var _M0MP319moonbit_2dcommunity7rabbita3dom6Window16queue__microtask = (self, f) => self.queueMicrotask(f);
  var _M0MP319moonbit_2dcommunity7rabbita3dom6Window25request__animation__frame = (self,f) => self.requestAnimationFrame(f);
  var _M0FP319moonbit_2dcommunity7rabbita3dom6window = () => window;
  var _M0FP319moonbit_2dcommunity7rabbita3dom21ffi__to__svg__element = (x) => x instanceof SVGElement ? x : null;
  var _M0FP319moonbit_2dcommunity7rabbita3dom10get__style = (self) => self.style;
  var _M0FP319moonbit_2dcommunity7rabbita3dom21ffi__set__node__value = (x,v) => x.nodeValue = v;
  var _M0FP319moonbit_2dcommunity7rabbita3dom18ffi__next__sibling = (x) => x.nextSibling;
  var _M0FP319moonbit_2dcommunity7rabbita3dom22ffi__previous__sibling = (x) => x.previousSibling;
  var _M0FP319moonbit_2dcommunity7rabbita3dom17ffi__parent__node = (x) => x.parentNode;
  var _M0FP319moonbit_2dcommunity7rabbita3dom18ffi__append__child = (p,c) => p.appendChild(c);
  var _M0FP319moonbit_2dcommunity7rabbita3dom18ffi__remove__child = (p,c) => p.removeChild(c);
  var _M0FP319moonbit_2dcommunity7rabbita3dom14insert__before = (p,value,before) => p.insertBefore(value,before);
  var _M0FP319moonbit_2dcommunity7rabbita3dom19ffi__is__same__node = (x, other) => x === other;
  var _M0FP319moonbit_2dcommunity7rabbita3dom21ffi__to__mouse__event = (event) => {
     if (typeof MouseEvent === "undefined") {
       return null
     }
     if (event instanceof MouseEvent) {
       return event
     }
     try {
       // Web IDL operations validate the interface brand across realms.
       MouseEvent.prototype.getModifierState.call(event, "")
       return event
     } catch {
       return null
     }
   };
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__client__x = (e) => e.clientX;
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__client__y = (e) => e.clientY;
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__ctrl__key = (e) => e.ctrlKey;
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__meta__key = (e) => e.metaKey;
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__offset__x = (e) => e.offsetX;
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__offset__y = (e) => e.offsetY;
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__screen__x = (e) => e.screenX;
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__screen__y = (e) => e.screenY;
  var _M0FP319moonbit_2dcommunity7rabbita3dom24ffi__to__keyboard__event = (e) => e instanceof KeyboardEvent ? e : null;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent3key = (e) => e.key;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent4code = (e) => e.code;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent8alt__key = (e) => e.altKey;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent9ctrl__key = (e) => e.ctrlKey;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent10shift__key = (e) => e.shiftKey;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent9meta__key = (e) => e.metaKey;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent13is__composing = (e) => e.isComposing;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent6repeat = (e) => e.repeat;
  var _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent8location = (e) => e.location;
  var _M0FP319moonbit_2dcommunity7rabbita3dom22ffi__to__html__element = (x) => x instanceof HTMLElement ? x : null;
  var _M0FP319moonbit_2dcommunity7rabbita3dom30ffi__html__element__get__style = (s) => s.style;
  var _M0FP319moonbit_2dcommunity7rabbita3dom12console__log = (x) => console.log(x);
  var _M0FP319moonbit_2dcommunity7rabbita3dom25ffi__add__event__listener = (target, type, listener) => target.addEventListener(type, listener);
  var _M0FP319moonbit_2dcommunity7rabbita3dom16ffi__to__element = (x) => x.nodeType===1 ? x : null;
  var _M0FP319moonbit_2dcommunity7rabbita3dom18ffi__event__target = (self) => self.target;
  var _M0FP319moonbit_2dcommunity7rabbita3dom27ffi__event__current__target = (self) => self.currentTarget;
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__event__prevent__default = (self) => self.preventDefault();
  var _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__element__set__attribute = (self,attr,value) => self.setAttribute(attr, value);
  var _M0FP319moonbit_2dcommunity7rabbita3dom31ffi__element__remove__attribute = (self,attr) => self.removeAttribute(attr);
  var _M0FP319moonbit_2dcommunity7rabbita3dom27ffi__element__set__property = (self,prop,value) => self[prop] = value;
  var _M0FP319moonbit_2dcommunity7rabbita3dom27ffi__element__get__property = (self,prop) => self[prop];
  var _M0FP319moonbit_2dcommunity7rabbita3dom30ffi__element__get__scroll__top = (self) => self.scrollTop;
  var _M0FP319moonbit_2dcommunity7rabbita3dom31ffi__element__get__scroll__left = (self) => self.scrollLeft;
  var _M0FP319moonbit_2dcommunity7rabbita3dom32ffi__element__get__scroll__width = (self) => self.scrollWidth;
  var _M0FP319moonbit_2dcommunity7rabbita3dom33ffi__element__get__scroll__height = (self) => self.scrollHeight;
  var _M0FP319moonbit_2dcommunity7rabbita3dom30ffi__element__set__inner__html = (self,html) => self.innerHTML = html;
  var _M0MP319moonbit_2dcommunity7rabbita3dom19CSSStyleDeclaration13set__property = (self, property, value) => self.setProperty(property, value);
  var _M0MP319moonbit_2dcommunity7rabbita3dom19CSSStyleDeclaration16remove__property = (self, property) => self.removeProperty(property);
  var _M0FP319moonbit_2dcommunity7rabbita3dom8document = () => document;
  var _M0MP319moonbit_2dcommunity7rabbita3dom8Document9base__uri = (doc) => doc.baseURI;
  var _M0MP319moonbit_2dcommunity7rabbita3dom8Document15create__element = (doc,tag) => doc.createElement(tag);
  var _M0MP319moonbit_2dcommunity7rabbita3dom8Document27create__element__ns_2einner = (doc,namespace,qualifiedName) => doc.createElementNS(namespace, qualifiedName);
  var _M0MP319moonbit_2dcommunity7rabbita3dom8Document18create__text__node = (doc,str) => doc.createTextNode(str);
  var _M0MP319moonbit_2dcommunity7rabbita3dom8Document15create__comment = (doc,str) => doc.createComment(str);
  var _M0MP319moonbit_2dcommunity7rabbita3dom8Document26create__document__fragment = (doc) => doc.createDocumentFragment();
  var _M0MP319moonbit_2dcommunity7rabbita3dom8Document20get__element__by__id = (doc,id) => doc.getElementById(id);
  var _M0FP319moonbit_2dcommunity7rabbita3dom24ffi__document__get__head = (doc) => doc.head;
  var _M0FP319moonbit_2dcommunity7rabbita3dom24ffi__document__get__body = (doc) => doc.body;
  var _M0FP319moonbit_2dcommunity7rabbita3dom37ffi__document__get__document__element = (doc) => doc.documentElement;
  function _M0TP419moonbit_2dcommunity7rabbita8internal4vdom5Props(param0, param1, param2, param3) {
    this.handlers = param0;
    this.attrs = param1;
    this.props = param2;
    this.styles = param3;
  }
  function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita7variant7VariantEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGUsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGUsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal4vdom6IProps(param0, param1) {
    this.props = param0;
    this.slots = param1;
  }
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem.prototype.$tag = 0;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Text(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Text.prototype.$tag = 1;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Frag(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Frag.prototype.$tag = 2;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode5Thunk(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode5Thunk.prototype.$tag = 3;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array(param0) {
    this._0 = param0;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array.prototype.$tag = 0;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE3Map(param0) {
    this._0 = param0;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE3Map.prototype.$tag = 1;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE7RawHtml(param0) {
    this._0 = param0;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE7RawHtml.prototype.$tag = 2;
  function _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom4NodeE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom4NodeE4None.prototype.$tag = 0;
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom4NodeE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom4NodeE4Some.prototype.$tag = 1;
  function _M0TPB5ArrayGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE5Array(param0) {
    this._0 = param0;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE5Array.prototype.$tag = 0;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE3Map(param0) {
    this._0 = param0;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE3Map.prototype.$tag = 1;
  function _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE7RawHtml(param0) {
    this._0 = param0;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE7RawHtml.prototype.$tag = 2;
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom7ElementE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom7ElementE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom7ElementE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom7ElementE4None();
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom7ElementE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom7ElementE4Some.prototype.$tag = 1;
  function _M0TP419moonbit_2dcommunity7rabbita8internal4vdom4VDom(param0, param1, param2) {
    this.inode = param0;
    this.target_element = param1;
    this.captured_link_listener = param2;
  }
  function _M0TP319moonbit_2dcommunity7rabbita6common3Pos(param0, param1) {
    this.x = param0;
    this.y = param1;
  }
  var _M0FP319moonbit_2dcommunity7rabbita4html28scroll__event__as__ui__event = (event) => event;
  function _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant7Boolean(param0) {
    this._0 = param0;
  }
  _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant7Boolean.prototype.$tag = 0;
  function _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant7Integer(param0) {
    this._0 = param0;
  }
  _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant7Integer.prototype.$tag = 1;
  function _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant8Floating(param0) {
    this._0 = param0;
  }
  _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant8Floating.prototype.$tag = 2;
  function _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant6String(param0) {
    this._0 = param0;
  }
  _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant6String.prototype.$tag = 3;
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlag(param0, param1, param2) {
    this.id = param0;
    this.dirty = param1;
    this.parents = param2;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(param0, param1, param2, param3, param4, param5, param6, param7) {
    this.id = param0;
    this.value = param1;
    this.compute = param2;
    this.changed_at = param3;
    this.recomputed_at = param4;
    this.scope = param5;
    this.childs = param6;
    this.dirty_flag = param7;
  }
  function _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4None() {}
  _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4None__ = new _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4None();
  function _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4Some.prototype.$tag = 1;
  function _M0TPB9ArrayViewGURP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagbEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGORP212pixeltessera3web5ModelE(param0, param1, param2, param3, param4, param5, param6, param7) {
    this.id = param0;
    this.value = param1;
    this.compute = param2;
    this.changed_at = param3;
    this.recomputed_at = param4;
    this.scope = param5;
    this.childs = param6;
    this.dirty_flag = param7;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP212pixeltessera3web5ModelE(param0, param1, param2, param3, param4, param5, param6, param7) {
    this.id = param0;
    this.value = param1;
    this.compute = param2;
    this.changed_at = param3;
    this.recomputed_at = param4;
    this.scope = param5;
    this.childs = param6;
    this.dirty_flag = param7;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP319moonbit_2dcommunity7rabbita4html4HtmlE(param0, param1, param2, param3, param4, param5, param6, param7) {
    this.id = param0;
    this.value = param1;
    this.compute = param2;
    this.changed_at = param3;
    this.recomputed_at = param4;
    this.scope = param5;
    this.childs = param6;
    this.dirty_flag = param7;
  }
  function _M0TPB5ArrayGURP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeiEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension62moonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eLegacyEffect(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension62moonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eLegacyEffect.prototype.$tag = 0;
  function _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension63moonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eLegacyMessage(param0) {
    this._0 = param0;
  }
  _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension63moonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eLegacyMessage.prototype.$tag = 1;
  function _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension55moonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eDelay(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension55moonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eDelay.prototype.$tag = 2;
  function _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension110moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2emoonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eMessage(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension110moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2emoonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eMessage.prototype.$tag = 3;
  function _M0TPB8MutLocalGRPB3MapGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(param0) {
    this.val = param0;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal7runtime5Store(param0) {
    this.on_update = param0;
  }
  function _M0TPB9ArrayViewGWERP319moonbit_2dcommunity7rabbita3cmd3CmdE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
    this.after_render_queue = param0;
    this.task_queue = param1;
    this.stores = param2;
    this.scope = param3;
    this.graph_output = param4;
    this.drain_scheduled = param5;
    this.paint_scheduled = param6;
    this.document = param7;
    this.rendered = param8;
    this.diffed_events = param9;
    this.url_request = param10;
    this.url_changed = param11;
  }
  function _M0DTP419moonbit_2dcommunity7rabbita8internal7runtime95_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eBrowserHost_3a_3arequest__task_2e_2atryL5StateS4648State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP419moonbit_2dcommunity7rabbita8internal7runtime95_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eBrowserHost_3a_3arequest__task_2e_2atryL5StateS4648State__0.prototype.$tag = 0;
  function _M0DTPC16option6OptionGRPC25async9js__async11AbortSignalE4None() {}
  _M0DTPC16option6OptionGRPC25async9js__async11AbortSignalE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRPC25async9js__async11AbortSignalE4None__ = new _M0DTPC16option6OptionGRPC25async9js__async11AbortSignalE4None();
  function _M0DTPC16option6OptionGRPC25async9js__async11AbortSignalE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRPC25async9js__async11AbortSignalE4Some.prototype.$tag = 1;
  function _M0TP219moonbit_2dcommunity7rabbita3App(param0) {
    this.builder = param0;
  }
  function _M0DTP212pixeltessera3web3Msg10SelectTile(param0) {
    this._0 = param0;
  }
  _M0DTP212pixeltessera3web3Msg10SelectTile.prototype.$tag = 0;
  function _M0DTP212pixeltessera3web3Msg5Paint(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP212pixeltessera3web3Msg5Paint.prototype.$tag = 1;
  function _M0DTP212pixeltessera3web3Msg4Undo() {}
  _M0DTP212pixeltessera3web3Msg4Undo.prototype.$tag = 2;
  var _M0DTP212pixeltessera3web3Msg4Undo__ = new _M0DTP212pixeltessera3web3Msg4Undo();
  function _M0DTP212pixeltessera3web3Msg4Redo() {}
  _M0DTP212pixeltessera3web3Msg4Redo.prototype.$tag = 3;
  var _M0DTP212pixeltessera3web3Msg4Redo__ = new _M0DTP212pixeltessera3web3Msg4Redo();
  function _M0DTP212pixeltessera3web3Msg5Clear() {}
  _M0DTP212pixeltessera3web3Msg5Clear.prototype.$tag = 4;
  var _M0DTP212pixeltessera3web3Msg5Clear__ = new _M0DTP212pixeltessera3web3Msg5Clear();
  function _M0DTP212pixeltessera3web3Msg10LoadSample() {}
  _M0DTP212pixeltessera3web3Msg10LoadSample.prototype.$tag = 5;
  var _M0DTP212pixeltessera3web3Msg10LoadSample__ = new _M0DTP212pixeltessera3web3Msg10LoadSample();
  function _M0DTP212pixeltessera3web3Msg10ToggleGrid() {}
  _M0DTP212pixeltessera3web3Msg10ToggleGrid.prototype.$tag = 6;
  var _M0DTP212pixeltessera3web3Msg10ToggleGrid__ = new _M0DTP212pixeltessera3web3Msg10ToggleGrid();
  function _M0TP212pixeltessera3web5Model(param0, param1, param2, param3, param4, param5) {
    this.grid = param0;
    this.selected_tile = param1;
    this.undo_stack = param2;
    this.redo_stack = param3;
    this.show_grid = param4;
    this.last_action = param5;
  }
  function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  var _M0FP0130moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fDummyHost_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eHost = { method_0: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host5flush, method_1: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host7cleanup, method_2: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host11get__stores, method_3: _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3cmd9Scheduler3addGRP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostE, method_4: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command, method_5: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__changed__injector, method_6: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__request__injector, method_7: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd7Context14get__base__uri, method_8: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__changed, method_9: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__request };
  var _M0FP0132moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eHost = { method_0: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host5flush, method_1: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host7cleanup, method_2: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host11get__stores, method_3: _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3cmd9Scheduler3addGRP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostE, method_4: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command, method_5: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__changed__injector, method_6: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__request__injector, method_7: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context14get__base__uri, method_8: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__changed, method_9: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__request };
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FP0190moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bmoonbit_2dcommunity_2frabbita_2finternal_2fvdom_2fVNode_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode = { method_0: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode6childsGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE, method_1: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11changed__atGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE, method_2: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11dirty__flagGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE, method_3: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode9recomputeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE };
  var _M0FP0178moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bmoonbit_2dcommunity_2frabbita_2fhtml_2fHtml_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode = { method_0: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode6childsGRP319moonbit_2dcommunity7rabbita4html4HtmlE, method_1: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11changed__atGRP319moonbit_2dcommunity7rabbita4html4HtmlE, method_2: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11dirty__flagGRP319moonbit_2dcommunity7rabbita4html4HtmlE, method_3: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode9recomputeGRP319moonbit_2dcommunity7rabbita4html4HtmlE };
  var _M0FP0161moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bpixeltessera_2fweb_2fModel_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode = { method_0: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode6childsGRP212pixeltessera3web5ModelE, method_1: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11changed__atGRP212pixeltessera3web5ModelE, method_2: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11dirty__flagGRP212pixeltessera3web5ModelE, method_3: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode9recomputeGRP212pixeltessera3web5ModelE };
  var _M0FP0164moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bpixeltessera_2fweb_2fModel_3f_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode = { method_0: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode6childsGORP212pixeltessera3web5ModelE, method_1: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11changed__atGORP212pixeltessera3web5ModelE, method_2: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11dirty__flagGORP212pixeltessera3web5ModelE, method_3: _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode9recomputeGORP212pixeltessera3web5ModelE };
  var _M0FP0120moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eContext = { method_0: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context14get__base__uri, method_1: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__changed, method_2: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__request };
  var _M0FP0122moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler = { method_0: _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3cmd9Scheduler3addGRP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostE, method_1: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command, method_2: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__changed__injector, method_3: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__request__injector, method_4: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context14get__base__uri, method_5: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__changed, method_6: _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__request };
  var _M0FP0115moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler = { method_0: (_x, _x$2) => {
    _x.method_table.method_3(_x.self, _x$2);
  }, method_1: (_x, _x$2) => {
    _x.method_table.method_4(_x.self, _x$2);
  }, method_2: (_x, _x$2) => {
    _x.method_table.method_5(_x.self, _x$2);
  }, method_3: (_x, _x$2) => {
    _x.method_table.method_6(_x.self, _x$2);
  }, method_4: (_x) => _x.method_table.method_7(_x.self), method_5: (_x, _x$2) => _x.method_table.method_8(_x.self, _x$2), method_6: (_x, _x$2) => _x.method_table.method_9(_x.self, _x$2) };
  function _M0FP15Error22_2ato__string__default(_e) {
    return _M0FP15Error10_2amethods[_e.$tag]._0;
  }
  function _M0FP15Error10to__string(_e) {
    const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
    return _f(_e);
  }
  var _M0FP15Error13_2amethods__0 = { _0: "moonbit-community/rabbita/cmd.HydrateExn.Skip", _1: _M0FP15Error22_2ato__string__default };
  var _M0FP15Error13_2amethods__1 = { _0: "moonbit-community/rabbita/cmd.HydrateExn.Fallback", _1: _M0FP15Error22_2ato__string__default };
  var _M0FP15Error13_2amethods__2 = { _0: "moonbit-community/rabbita/cmd.HydrateExn.Unhandled", _1: _M0FP15Error22_2ato__string__default };
  var _M0FP15Error13_2amethods__3 = { _0: "moonbit-community/rabbita/cmd.Unhandled.Unhandled", _1: _M0FP15Error22_2ato__string__default };
  var _M0FP15Error13_2amethods__4 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
  var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3, _M0FP15Error13_2amethods__4];
  var _M0MPB4Iter4nextN6constrS540GUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE = 0;
  var _M0MPB4Iter4nextN6constrS541GUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE = 0;
  var _M0MPB4Iter4IterN6constrS630GUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE = 0;
  var _M0FP419moonbit_2dcommunity7rabbita8internal3key3key = undefined;
  var _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handler = new _M0TP319moonbit_2dcommunity7rabbita3cmd2Op(_M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2660, _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2657, _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2656, _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2658, _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2659);
  var _M0FP319moonbit_2dcommunity7rabbita3cmd4none = new _M0DTP319moonbit_2dcommunity7rabbita3cmd3Cmd5Batch(new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita3cmd3CmdE([], 0));
  var _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11dom__events = new _M0TPC13ref3RefGiE(0);
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP319moonbit_2dcommunity7rabbita4html11push__styleN6recordS3352 = new _M0TPC16string10StringView(";", 0, 1);
  var _M0FP212pixeltessera3web11footer__colN6constrS5059 = "footer-col";
  var _M0FP212pixeltessera3web23page__marketing__footerN6constrS5065 = "site-footer";
  var _M0FP212pixeltessera3web23page__marketing__footerN6constrS5066 = "footer-inner";
  var _M0FP212pixeltessera3web23page__marketing__footerN6constrS5067 = "footer-brand";
  var _M0FP212pixeltessera3web23page__marketing__footerN6constrS5068 = "brand-name";
  var _M0FP212pixeltessera3web23page__marketing__footerN6constrS5069 = "footer-bottom-wrap";
  var _M0FP212pixeltessera3web23page__marketing__footerN6constrS5070 = "footer-bottom";
  var _M0FP212pixeltessera3web10step__cardN6constrS4998 = "step-card";
  var _M0FP212pixeltessera3web10step__cardN6constrS4999 = "step-no";
  var _M0FP212pixeltessera3web10step__cardN6constrS5000 = "step-title";
  var _M0FP212pixeltessera3web10step__cardN6constrS5001 = "step-text";
  var _M0FP212pixeltessera3web10mark__textN6constrS4730 = "mark";
  var _M0FP212pixeltessera3web9page__howN6constrS5005 = "how";
  var _M0FP212pixeltessera3web9page__howN6constrS5006 = "wrap section";
  var _M0FP212pixeltessera3web9page__howN6constrS5007 = "section-head";
  var _M0FP212pixeltessera3web9page__howN6constrS5008 = "section-title";
  var _M0FP212pixeltessera3web9page__howN6constrS5009 = "steps";
  const _p = new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE([], 0);
  var _M0FP319moonbit_2dcommunity7rabbita4html7nothing = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Frag(_p);
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4762 = "button";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4763 = "palette-copy";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4764 = "palette-name";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4765 = "palette-code";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4766 = "palette-badge";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4767 = "editor-panel palette-panel";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4768 = "editor-panel-head";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4769 = "panel-kicker";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4770 = "palette-list";
  var _M0FP212pixeltessera3web20page__palette__panelN6constrS4771 = "panel-note";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4782 = "button";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4783 = "editor-panel canvas-panel";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4784 = "canvas-head";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4785 = "panel-kicker";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4786 = "canvas-tools";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4787 = "tool-chip";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4788 = "mini-btn";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4789 = "button";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4790 = "log-bar";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4791 = "log-dot";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4792 = "log-label";
  var _M0FP212pixeltessera3web19page__canvas__panelN6constrS4793 = "log-text";
  var _M0FP212pixeltessera3web10stat__lineN6constrS4809 = "stat-line";
  var _M0FP212pixeltessera3web10stat__lineN6constrS4810 = "stat-name";
  var _M0FP212pixeltessera3web10stat__lineN6constrS4811 = "stat-value";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4831 = "editor-panel inspector";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4832 = "editor-panel-head";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4833 = "panel-kicker";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4834 = "selected-card";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4835 = "selected-copy";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4836 = "meta-label";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4837 = "meta-value";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4838 = "stat-grid";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4839 = "stat-card";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4840 = "stat-card-label";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4841 = "stat-card-value";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4842 = "stat-card";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4843 = "stat-card-label";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4844 = "stat-card-value";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4845 = "stat-list";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4846 = "action-grid";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4847 = "mini-btn";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4848 = "button";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4849 = "mini-btn";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4850 = "button";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4851 = "mini-btn";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4852 = "button";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4853 = "mini-btn";
  var _M0FP212pixeltessera3web22page__inspector__panelN6constrS4854 = "button";
  var _M0FP212pixeltessera3web11page__stageN6constrS4868 = "stage";
  var _M0FP212pixeltessera3web11page__stageN6constrS4869 = "wrap stage-section";
  var _M0FP212pixeltessera3web11page__stageN6constrS4870 = "stage-shell";
  var _M0FP212pixeltessera3web11page__stageN6constrS4871 = "stage-frame";
  var _M0FP212pixeltessera3web11page__stageN6constrS4872 = "stage-bar";
  var _M0FP212pixeltessera3web11page__stageN6constrS4873 = "stage-light";
  var _M0FP212pixeltessera3web11page__stageN6constrS4874 = "stage-name";
  var _M0FP212pixeltessera3web11page__stageN6constrS4875 = "stage-live";
  var _M0FP212pixeltessera3web11page__stageN6constrS4876 = "stage-take";
  var _M0FP212pixeltessera3web11page__stageN6constrS4877 = "button";
  var _M0FP212pixeltessera3web11page__stageN6constrS4878 = "stage-view";
  var _M0FP212pixeltessera3web11page__stageN6constrS4879 = "editor-grid";
  var _M0FP212pixeltessera3web11check__iconN6constrS4732 = "check-icon";
  var _M0FP212pixeltessera3web9pain__rowN6constrS4890 = "pain-row";
  var _M0FP212pixeltessera3web9pain__rowN6constrS4891 = "pain-question";
  var _M0FP212pixeltessera3web9pain__rowN6constrS4892 = "pain-answer";
  var _M0FP212pixeltessera3web11page__painsN6constrS4895 = "compare";
  var _M0FP212pixeltessera3web11page__painsN6constrS4896 = "wrap section";
  var _M0FP212pixeltessera3web11page__painsN6constrS4897 = "section-head";
  var _M0FP212pixeltessera3web11page__painsN6constrS4898 = "section-title";
  var _M0FP212pixeltessera3web11page__painsN6constrS4899 = "pains";
  var _M0FP212pixeltessera3web11page__painsN6constrS4900 = "pains-head";
  var _M0FP212pixeltessera3web11page__painsN6constrS4901 = "pains-list";
  var _M0FP212pixeltessera3web5brandN6constrS4733 = "brand";
  var _M0FP212pixeltessera3web5brandN6constrS4734 = "brand-mark";
  var _M0FP212pixeltessera3web5brandN6constrS4735 = "brand-pixel pixel-a";
  var _M0FP212pixeltessera3web5brandN6constrS4736 = "brand-pixel pixel-b";
  var _M0FP212pixeltessera3web5brandN6constrS4737 = "brand-pixel pixel-c";
  var _M0FP212pixeltessera3web5brandN6constrS4738 = "brand-pixel pixel-d";
  var _M0FP212pixeltessera3web5brandN6constrS4739 = "brand-text";
  var _M0FP212pixeltessera3web5brandN6constrS4740 = "brand-name";
  var _M0FP212pixeltessera3web5brandN6constrS4741 = "brand-sub";
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4742 = "top";
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4743 = "site-header";
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4744 = "header-inner";
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4745 = "site-nav";
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4746 = "header-actions";
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4747 = "btn btn-ghost btn-sm";
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4748 = 1;
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4749 = "noreferrer";
  var _M0FP212pixeltessera3web23page__marketing__headerN6constrS4750 = "btn btn-sm";
  var _M0FP212pixeltessera3web15palette__visualN6constrS4940 = "showcase-name";
  var _M0FP212pixeltessera3web15palette__visualN6constrS4941 = "f-visual";
  var _M0FP212pixeltessera3web15palette__visualN6constrS4942 = "visual-frame";
  var _M0FP212pixeltessera3web15palette__visualN6constrS4943 = "visual-bar";
  var _M0FP212pixeltessera3web15palette__visualN6constrS4944 = "visual-dot";
  var _M0FP212pixeltessera3web15palette__visualN6constrS4945 = "visual-spacer";
  var _M0FP212pixeltessera3web15palette__visualN6constrS4946 = "palette-showcase";
  var _M0FP212pixeltessera3web15palette__visualN6constrS4947 = "visual-caption";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4920 = "f-visual";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4921 = "visual-frame";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4922 = "visual-bar";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4923 = "visual-dot";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4924 = "visual-spacer";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4925 = "preview-stage";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4926 = "scene-grid";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4927 = "scene-player";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4928 = "preview-hud";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4929 = "hud-chip";
  var _M0FP212pixeltessera3web15preview__visualN6constrS4930 = "visual-caption";
  var _M0FP212pixeltessera3web8how__boxN6constrS4909 = "f-how";
  var _M0FP212pixeltessera3web8how__boxN6constrS4910 = "how-label";
  var _M0FP212pixeltessera3web8how__boxN6constrS4911 = "how-steps";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4955 = "wrap feature-rows";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4956 = "part-1";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4957 = "feature-row plain";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4958 = "feature-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4959 = "part-tag";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4960 = "section-title";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4961 = "body-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4962 = "part-2";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4963 = "feature-row split flip";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4964 = "feature-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4965 = "part-tag";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4966 = "section-title";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4967 = "body-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4968 = "mini-checks";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4969 = "more-link";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4970 = "part-3";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4971 = "feature-row plain";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4972 = "feature-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4973 = "part-tag";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4974 = "section-title";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4975 = "body-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4976 = "part-4";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4977 = "feature-row split flip";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4978 = "feature-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4979 = "part-tag";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4980 = "section-title";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4981 = "body-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4982 = "mini-checks";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4983 = "part-5";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4984 = "feature-row plain";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4985 = "feature-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4986 = "part-tag";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4987 = "section-title";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4988 = "body-copy";
  var _M0FP212pixeltessera3web14page__featuresN6constrS4989 = "code-block";
  var _M0FP212pixeltessera3web8key__rowN6constrS5010 = "kbd";
  var _M0FP212pixeltessera3web8key__rowN6constrS5011 = "key-row";
  var _M0FP212pixeltessera3web8key__rowN6constrS5012 = "key-label";
  var _M0FP212pixeltessera3web8key__rowN6constrS5013 = "kbd-list";
  var _M0FP212pixeltessera3web10page__keysN6constrS5022 = "keys";
  var _M0FP212pixeltessera3web10page__keysN6constrS5023 = "wrap section";
  var _M0FP212pixeltessera3web10page__keysN6constrS5024 = "section-head";
  var _M0FP212pixeltessera3web10page__keysN6constrS5025 = "section-title";
  var _M0FP212pixeltessera3web10page__keysN6constrS5026 = "keys-box";
  var _M0FP212pixeltessera3web10page__keysN6constrS5027 = "keys-grid";
  var _M0FP212pixeltessera3web10page__keysN6constrS5028 = "keys-note";
  var _M0FP212pixeltessera3web9faq__itemN6constrS5041 = "faq-item";
  var _M0FP212pixeltessera3web9faq__itemN6constrS5042 = "faq-answer";
  var _M0FP212pixeltessera3web9page__faqN6constrS5046 = "faq";
  var _M0FP212pixeltessera3web9page__faqN6constrS5047 = "wrap section";
  var _M0FP212pixeltessera3web9page__faqN6constrS5048 = "section-head";
  var _M0FP212pixeltessera3web9page__faqN6constrS5049 = "section-title";
  var _M0FP212pixeltessera3web9page__faqN6constrS5050 = "faq-box";
  var _M0FP212pixeltessera3web12page__finaleN6constrS5051 = "wrap finale-wrap";
  var _M0FP212pixeltessera3web12page__finaleN6constrS5052 = "finale";
  var _M0FP212pixeltessera3web12page__finaleN6constrS5053 = "display";
  var _M0FP212pixeltessera3web12page__finaleN6constrS5054 = "actions";
  var _M0FP212pixeltessera3web12page__finaleN6constrS5055 = "btn btn-primary";
  var _M0FP212pixeltessera3web12page__finaleN6constrS5056 = "btn";
  var _M0FP212pixeltessera3web12page__finaleN6constrS5057 = 1;
  var _M0FP212pixeltessera3web12page__finaleN6constrS5058 = "noreferrer";
  var _M0FP212pixeltessera3web16page__parts__navN6constrS4902 = "wrap parts-nav";
  var _M0FP212pixeltessera3web16page__parts__navN6constrS4903 = "parts-list";
  var _M0FP212pixeltessera3web16page__parts__navN6constrS4904 = "part-n";
  var _M0FP212pixeltessera3web16page__parts__navN6constrS4905 = "part-n";
  var _M0FP212pixeltessera3web16page__parts__navN6constrS4906 = "part-n";
  var _M0FP212pixeltessera3web16page__parts__navN6constrS4907 = "part-n";
  var _M0FP212pixeltessera3web16page__parts__navN6constrS4908 = "part-n";
  var _M0FP212pixeltessera3web10stat__itemN6constrS4883 = "stat-item";
  var _M0FP212pixeltessera3web10stat__itemN6constrS4884 = "stat-label";
  var _M0FP212pixeltessera3web10stat__itemN6constrS4885 = "stat-number";
  var _M0FP212pixeltessera3web11page__statsN6constrS4888 = "wrap stats-wrap";
  var _M0FP212pixeltessera3web11page__statsN6constrS4889 = "stats";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4751 = "wrap hero";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4752 = "crumbs";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4753 = "crumbs-muted";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4754 = "crumbs-sep";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4755 = "display";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4756 = "lead";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4757 = "actions";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4758 = "btn btn-primary";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4759 = "btn";
  var _M0FP212pixeltessera3web21page__marketing__heroN6constrS4760 = "hero-checks";
  var _M0FP212pixeltessera3web12detail__itemN6constrS4990 = "detail-item";
  var _M0FP212pixeltessera3web13page__detailsN6constrS4993 = "details";
  var _M0FP212pixeltessera3web13page__detailsN6constrS4994 = "wrap section";
  var _M0FP212pixeltessera3web13page__detailsN6constrS4995 = "section-head";
  var _M0FP212pixeltessera3web13page__detailsN6constrS4996 = "section-title";
  var _M0FP212pixeltessera3web13page__detailsN6constrS4997 = "details-grid";
  var _M0FP212pixeltessera3web12module__cardN6constrS5029 = "module-card";
  var _M0FP212pixeltessera3web12module__cardN6constrS5030 = "module-icon";
  var _M0FP212pixeltessera3web12module__cardN6constrS5031 = "module-code";
  var _M0FP212pixeltessera3web13page__modulesN6constrS5036 = "modules";
  var _M0FP212pixeltessera3web13page__modulesN6constrS5037 = "wrap section";
  var _M0FP212pixeltessera3web13page__modulesN6constrS5038 = "section-head";
  var _M0FP212pixeltessera3web13page__modulesN6constrS5039 = "section-title";
  var _M0FP212pixeltessera3web13page__modulesN6constrS5040 = "module-grid";
  var _M0FP212pixeltessera3web10page__viewN6constrS5071 = "page";
  var _M0FP212pixeltessera3web10page__viewN6constrS5072 = "page-main";
  var _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap7SlotMapGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE();
  var _M0FP419moonbit_2dcommunity7rabbita8internal6duplix12dummy__scope = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap14allocate__withGRP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes, (id) => {
    const _bind = [];
    return new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix5Scope(id, undefined, _M0MPC13set3Set3SetGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(new _M0TPB9ArrayViewGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(_bind, 0, 0), undefined), new _M0TPB5ArrayGWEuE([], 0));
  });
  var _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope = _M0MPC13ref3Ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix12dummy__scope);
  var _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock = _M0MPC13ref3Ref3RefGdE(0);
  const _bind = [];
  const _tmp = _M0MPC15deque5Deque5DequeGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
  var _M0FP419moonbit_2dcommunity7rabbita8internal7runtime13ambient__host = _M0MPC13ref3Ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE({ self: new _M0TP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHost(_M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap7SlotMapGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE()), method_table: _M0FP0130moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fDummyHost_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eHost });
  var _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid = _M0MPC13ref3Ref3RefGiE(0);
  var _M0FP419moonbit_2dcommunity7rabbita8internal7runtime2op = _M0MP319moonbit_2dcommunity7rabbita3cmd2Op2Op();
  function _M0FPB13consume4__acc(acc, input) {
    const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
  }
  function _M0MPB6Hasher8consume4(self, input) {
    self.acc = _M0FPB13consume4__acc(self.acc, input);
  }
  function _M0MPB6Hasher13combine__uint(self, value) {
    self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
    _M0MPB6Hasher8consume4(self, value);
  }
  function _M0MPB18UninitializedArray21clamped__view_2einnerGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self, start, end) {
    const len = self.length;
    const lo = start < 0 ? 0 : start > len ? len : start;
    let hi;
    if (end === undefined) {
      hi = len;
    } else {
      const _Some = end;
      const _end = _Some;
      hi = _end < 0 ? 0 : _end > len ? len : _end;
    }
    const hi$2 = hi > lo ? hi : lo;
    return new _M0TPB9ArrayViewGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self, lo, hi$2);
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < len) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp$2 = len - 1 | 0;
      let _tmp$3 = len > 0;
      while (true) {
        const i = _tmp$2;
        const _more = _tmp$3;
        if (_more) {
          const _tmp$4 = dst_offset + i | 0;
          const _tmp$5 = src_offset + i | 0;
          if (_tmp$4 >>> 0 < dst.length) {
            dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i - 1 | 0;
          _tmp$3 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGjEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < len) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp$2 = len - 1 | 0;
      let _tmp$3 = len > 0;
      while (true) {
        const i = _tmp$2;
        const _more = _tmp$3;
        if (_more) {
          const _tmp$4 = dst_offset + i | 0;
          const _tmp$5 = src_offset + i | 0;
          if (_tmp$4 >>> 0 < dst.length) {
            dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i - 1 | 0;
          _tmp$3 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGORP419moonbit_2dcommunity7rabbita8internal7runtime5StoreEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < len) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp$2 = len - 1 | 0;
      let _tmp$3 = len > 0;
      while (true) {
        const i = _tmp$2;
        const _more = _tmp$3;
        if (_more) {
          const _tmp$4 = dst_offset + i | 0;
          const _tmp$5 = src_offset + i | 0;
          if (_tmp$4 >>> 0 < dst.length) {
            dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i - 1 | 0;
          _tmp$3 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < len) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp$2 = len - 1 | 0;
      let _tmp$3 = len > 0;
      while (true) {
        const i = _tmp$2;
        const _more = _tmp$3;
        if (_more) {
          const _tmp$4 = dst_offset + i | 0;
          const _tmp$5 = src_offset + i | 0;
          if (_tmp$4 >>> 0 < dst.length) {
            dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i - 1 | 0;
          _tmp$3 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPB18UninitializedArray12unsafe__blitGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGORP419moonbit_2dcommunity7rabbita8internal7runtime5StoreEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGjE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGjEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGjE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGjE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp$2;
    if (allocate_len >= 0) {
      let _tmp$3;
      if (len >= 0) {
        let _tmp$4;
        const _p$2 = src.length;
        if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
          _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$3 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$4 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$5 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$6 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp$2;
    if (allocate_len >= 0) {
      let _tmp$3;
      if (len >= 0) {
        let _tmp$4;
        const _p$2 = src.length;
        if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
          _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$3 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$4 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$5 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$6 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGjE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp$2;
    if (allocate_len >= 0) {
      let _tmp$3;
      if (len >= 0) {
        let _tmp$4;
        const _p$2 = src.length;
        if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
          _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGjE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$3 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$4 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$5 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$6 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp$2;
    if (allocate_len >= 0) {
      let _tmp$3;
      if (len >= 0) {
        let _tmp$4;
        const _p$2 = src.length;
        if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
          _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$3 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$4 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$5 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$6 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
    return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
  }
  function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
    self.val = `${self.val}${String.fromCodePoint(ch)}`;
  }
  function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
    self.val = `${self.val}${str}`;
  }
  function _M0MPB6Hasher12combine__int(self, value) {
    _M0MPB6Hasher13combine__uint(self, value);
  }
  function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
    _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
  }
  function _M0MPB6Hasher7combineGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(self, value) {
    _M0IP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdPB4Hash13hash__combine(value, self);
  }
  function _M0IP016_24default__implPB2Eq10not__equalGOsE(x, y) {
    return !_M0IPC16option6OptionPB2Eq5equalGsE(x, y);
  }
  function _M0IP016_24default__implPB2Eq10not__equalGRP319moonbit_2dcommunity7rabbita7variant7VariantE(x, y) {
    return !_M0IP319moonbit_2dcommunity7rabbita7variant7VariantPB2Eq5equal(x, y);
  }
  function _M0MPB6Hasher14Hasher_2einner(seed) {
    return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
  }
  function _M0MPB6Hasher6Hasher(seed$46$opt) {
    let seed;
    if (seed$46$opt === undefined) {
      seed = _M0FPB4seed;
    } else {
      const _Some = seed$46$opt;
      seed = _Some;
    }
    return _M0MPB6Hasher14Hasher_2einner(seed);
  }
  function _M0FPB14avalanche__acc(acc) {
    let acc$2 = acc;
    acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
    acc$2 = Math.imul(acc$2, -2048144777) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
    acc$2 = Math.imul(acc$2, -1028477379) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
    return acc$2;
  }
  function _M0FPB13finalize__acc(acc) {
    return _M0FPB14avalanche__acc(acc);
  }
  function _M0MPB6Hasher8finalize(self) {
    return _M0FPB13finalize__acc(self.acc);
  }
  function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
    const h = _M0MPB6Hasher6Hasher(undefined);
    _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
    return _M0MPB6Hasher8finalize(h);
  }
  function _M0IP016_24default__implPB4Hash4hashGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(self) {
    const h = _M0MPB6Hasher6Hasher(undefined);
    _M0MPB6Hasher7combineGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(h, self);
    return _M0MPB6Hasher8finalize(h);
  }
  function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
    const len = self.length;
    let lo;
    if (start <= 0) {
      lo = 0;
    } else {
      if (start >= len) {
        lo = len;
      } else {
        let _tmp$2;
        const _p$2 = self.charCodeAt(start);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(start - 1 | 0);
          _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          lo = start + 1 | 0;
        } else {
          lo = start;
        }
      }
    }
    let hi;
    if (end === undefined) {
      hi = len;
    } else {
      const _Some = end;
      const _e = _Some;
      if (_e <= 0) {
        hi = 0;
      } else {
        if (_e >= len) {
          hi = len;
        } else {
          let _tmp$2;
          const _p$2 = self.charCodeAt(_e);
          if (_p$2 >= 56320 && _p$2 <= 57343) {
            const _p$3 = self.charCodeAt(_e - 1 | 0);
            _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            hi = _e - 1 | 0;
          } else {
            hi = _e;
          }
        }
      }
    }
    return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
  }
  function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
    _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
  }
  function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
  }
  function _M0MPB4Iter4nextGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(self) {
    const _func = self.f;
    const result = _func();
    const _bind$3 = self.size_hint;
    if (result === undefined) {
      self.size_hint = _M0MPB4Iter4nextN6constrS541GUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE;
    } else {
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS540GUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE;
      }
    }
    return result;
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPB4Iter4IterGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS630GUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE;
    }
    return new _M0TPB4IterGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(f, size_hint$2);
  }
  function _M0MPC16string10StringView9to__owned(self) {
    return self.str.substring(self.start, self.end);
  }
  function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
    self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
  }
  function _M0MPC15array5Array13Array_2einnerGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEE(capacity) {
    return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEE([], 0) : new _M0TPB5ArrayGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
  }
  function _M0FPB23array__growth__capacity(current, len, required) {
    if (required < len) {
      $panic("Array capacity overflow");
    }
    const start = current === 0 ? 8 : current;
    let _tmp$2 = start;
    while (true) {
      const space = _tmp$2;
      if (space < required) {
        const next = Math.imul(space, 2) | 0;
        if (next <= space) {
          return required;
        }
        _tmp$2 = next;
        continue;
      } else {
        return space;
      }
    }
  }
  function _M0MPC15array5Array8capacityGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGjE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGiE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGjE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGjE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGjE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGjE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGjE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGiE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGiE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGjE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGjE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGiE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
    return new _M0TPC16string10StringView(self, 0, self.length);
  }
  function _M0FPB19join__string__viewsGsE(parts, separator) {
    if ((parts.end - parts.start | 0) === 0) {
      return "";
    } else {
      if ((parts.end - parts.start | 0) === 1) {
        const _one = parts.buf[parts.start];
        return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
      } else {
        const _first = parts.buf[parts.start];
        const _x_buf = parts.buf;
        const _x_start = 1 + parts.start | 0;
        const _x_end = parts.end;
        const separator$2 = _M0MPC16string10StringView9to__owned(separator);
        let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
        const _bind$3 = _x_end - _x_start | 0;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const part = _x_buf[_x_start + _ | 0];
            result = `${result}${separator$2}`;
            result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return result;
      }
    }
  }
  function _M0IPC13int3IntPB4Show10to__string(self) {
    return _M0MPC13int3Int18to__string_2einner(self, 10);
  }
  function _M0MPC15array5Array20unsafe__make__uninitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(len) {
    return new _M0TPB5ArrayGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(new Array(len), len);
  }
  function _M0MPC15array9ArrayView4joinGsE(self, separator) {
    return _M0FPB19join__string__viewsGsE(self, separator);
  }
  function _M0IPC16option6OptionPB2Eq5equalGRP212pixeltessera3web5ModelE(self, other) {
    if (self === undefined) {
      return other === undefined;
    } else {
      const _Some = self;
      const _x = _Some;
      if (other === undefined) {
        return false;
      } else {
        const _Some$2 = other;
        const _y = _Some$2;
        return _M0IP212pixeltessera3web5ModelPB2Eq5equal(_x, _y);
      }
    }
  }
  function _M0IPC16option6OptionPB2Eq5equalGsE(self, other) {
    if (self === undefined) {
      return other === undefined;
    } else {
      const _Some = self;
      const _x = _Some;
      if (other === undefined) {
        return false;
      } else {
        const _Some$2 = other;
        const _y = _Some$2;
        return _x === _y;
      }
    }
  }
  function _M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(self) {
    if (self.$tag === 0) {
      return $panic();
    } else {
      const _Some = self;
      return _Some._0;
    }
  }
  function _M0MPC16option6Option16unwrap__or__elseGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, default$$) {
    if (self.$tag === 0) {
      return default$$();
    } else {
      const _Some = self;
      const _t = _Some._0;
      return _t;
    }
  }
  function _M0MPC16option6Option3mapGRP319moonbit_2dcommunity7rabbita3dom4NodeRP319moonbit_2dcommunity7rabbita2js5ValueE(self, f) {
    if (self.$tag === 1) {
      const _Some = self;
      const _t = _Some._0;
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(f(_t));
    } else {
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    }
  }
  function _M0MPC16option6Option3mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, f) {
    if (self === undefined) {
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    } else {
      const _Some = self;
      const _t = _Some;
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(f(_t));
    }
  }
  function _M0FPB21calc__grow__threshold(capacity) {
    return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
  }
  function _M0MPC13int3Int20next__power__of__two(self) {
    if (self >= 0) {
      if (self <= 1) {
        return 1;
      }
      if (self > 1073741824) {
        return 1073741824;
      }
      return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
    } else {
      return $panic();
    }
  }
  function _M0FPB8new__mapGssE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind$3 = capacity$2 - 1 | 0;
    const _bind$4 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$6 = undefined;
    return new _M0TPB3MapGssE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
  }
  function _M0FPB8new__mapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind$3 = capacity$2 - 1 | 0;
    const _bind$4 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$6 = undefined;
    return new _M0TPB3MapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
  }
  function _M0FPB21capacity__for__length(length) {
    if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
      let capacity = _M0MPC13int3Int20next__power__of__two(length);
      if (length > _M0FPB21calc__grow__threshold(capacity)) {
        capacity = Math.imul(capacity, 2) | 0;
      }
      return capacity;
    } else {
      return $panic("Map capacity overflow");
    }
  }
  function _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry) {
    const _bind$3 = self.tail;
    if (_bind$3 === -1) {
      self.head = entry;
    } else {
      const _tmp$2 = self.entries;
      const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p$2 === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$3 = _p$2;
        _tmp$3 = _p$3;
      }
      _tmp$3.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map20add__entry__to__tailGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, idx, entry) {
    const _bind$3 = self.tail;
    if (_bind$3 === -1) {
      self.head = entry;
    } else {
      const _tmp$2 = self.entries;
      const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p$2 === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$3 = _p$2;
        _tmp$3 = _p$3;
      }
      _tmp$3.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map10set__entryGssE(self, entry, new_idx) {
    const _bind$3 = entry.next;
    if (_bind$3 === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind$3;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10set__entryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, entry, new_idx) {
    const _bind$3 = entry.next;
    if (_bind$3 === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind$3;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10push__awayGssE(self, idx, entry) {
    let _tmp$2 = entry.psl + 1 | 0;
    let _tmp$3 = idx + 1 & self.capacity_mask;
    let _tmp$4 = entry;
    while (true) {
      const psl = _tmp$2;
      const idx$2 = _tmp$3;
      const entry$2 = _tmp$4;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
          _tmp$2 = _curr_entry.psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          _tmp$4 = _curr_entry;
          continue;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map10push__awayGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, idx, entry) {
    let _tmp$2 = entry.psl + 1 | 0;
    let _tmp$3 = idx + 1 & self.capacity_mask;
    let _tmp$4 = entry;
    while (true) {
      const psl = _tmp$2;
      const idx$2 = _tmp$3;
      const entry$2 = _tmp$4;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, entry$2, idx$2);
          _tmp$2 = _curr_entry.psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          _tmp$4 = _curr_entry;
          continue;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGssE(self, outer) {
    const hash = outer.hash;
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGssE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
          return undefined;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, outer) {
    const hash = outer.hash;
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, idx, outer);
          return undefined;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map4growGssE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp$2 = old_head;
    while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGssE(self, _e);
        _tmp$2 = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map4growGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp$2 = old_head;
    while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, _e);
        _tmp$2 = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGssE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGssE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGssE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGssE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGssE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGssE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGssE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGssE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3setGssE(self, key, value) {
    _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self, key, value) {
    _M0MPB3Map15set__with__hashGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(self, key, value) {
    _M0MPB3Map15set__with__hashGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, key, value) {
    _M0MPB3Map15set__with__hashGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
  }
  function _M0MPB3Map3MapGssE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGssE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGssE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGssE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGssE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGssE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGssE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGssE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGssE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3getGssE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3getGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3getGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3getGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3getGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGssE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map13remove__entryGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, entry) {
    const _bind$3 = entry.prev;
    if (_bind$3 === -1) {
      self.head = entry.next;
    } else {
      const _tmp$2 = self.entries;
      const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p$2 === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$3 = _p$2;
        _tmp$3 = _p$3;
      }
      _tmp$3.next = entry.next;
    }
    const _bind$4 = entry.next;
    if (_bind$4 === undefined) {
      self.tail = entry.prev;
      return;
    } else {
      const _Some = _bind$4;
      const _next = _Some;
      _next.prev = entry.prev;
      return;
    }
  }
  function _M0MPB3Map11shift__backGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, idx) {
    let _tmp$2 = idx;
    while (true) {
      const cur = _tmp$2;
      const next = cur + 1 & self.capacity_mask;
      _L: {
        const _bind$3 = self.entries[next];
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _x$2 = _x.psl;
          if (_x$2 === 0) {
            break _L;
          } else {
            _x.psl = _x.psl - 1 | 0;
            _M0MPB3Map10set__entryGssE(self, _x, cur);
            _tmp$2 = next;
            continue;
          }
        }
      }
      self.entries[cur] = undefined;
      return;
    }
  }
  function _M0MPB3Map18remove__with__hashGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, key, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          _M0MPB3Map13remove__entryGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, _entry);
          _M0MPB3Map11shift__backGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, idx);
          self.size = self.size - 1 | 0;
          return;
        }
        if (i > _entry.psl) {
          return;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map6removeGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, key) {
    _M0MPB3Map18remove__with__hashGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPC15array10FixedArray12fill_2einnerGORPB5EntryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(self, value, start, end) {
    const array_length = self.length;
    if (array_length > 0) {
      if (start >= 0 && start < array_length) {
        let length;
        if (end === undefined) {
          length = array_length - start | 0;
        } else {
          const _Some = end;
          const _e = _Some;
          length = _e >= start && _e <= array_length ? _e - start | 0 : $panic();
        }
        self.fill(value, start, start + length);
        return;
      } else {
        $panic();
        return;
      }
    } else {
      return;
    }
  }
  function _M0MPB3Map5clearGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self) {
    _M0MPC15array10FixedArray12fill_2einnerGORPB5EntryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(self.entries, undefined, 0, undefined);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
  }
  function _M0MPB3Map4iterGssE(self) {
    const curr_entry = new _M0TPB8MutLocalGORPB5EntryGssEE(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return _M0MPB4Iter4IterGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(() => {
      _L: {
        if (remaining.val > 0) {
          const _bind$3 = curr_entry.val;
          if (_bind$3 === undefined) {
            break _L;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _key = _x.key;
            const _value = _x.value;
            const _next = _x.next;
            curr_entry.val = _next;
            remaining.val = remaining.val - 1 | 0;
            return { _0: _key, _1: _value };
          }
        } else {
          break _L;
        }
      }
      return undefined;
    }, len);
  }
  function _M0MPB3Map5iter2GssE(self) {
    return _M0MPB3Map4iterGssE(self);
  }
  function _M0MPB3Map6valuesGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(self) {
    const curr_entry = new _M0TPB8MutLocalGORPB5EntryGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return _M0MPB4Iter4IterGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(() => {
      _L: {
        if (remaining.val > 0) {
          const _bind$3 = curr_entry.val;
          if (_bind$3 === undefined) {
            break _L;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _value = _x.value;
            const _next = _x.next;
            curr_entry.val = _next;
            remaining.val = remaining.val - 1 | 0;
            return _value;
          }
        } else {
          break _L;
        }
      }
      return undefined;
    }, len);
  }
  function _M0MPB3Map9to__arrayGsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(self) {
    const arr = _M0MPC15array5Array13Array_2einnerGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEE(self.size);
    let _tmp$2 = self.head;
    while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        break;
      } else {
        const _Some = x;
        const _x = _Some;
        const _key = _x.key;
        const _value = _x.value;
        const _next = _x.next;
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(arr, { _0: _key, _1: _value });
        _tmp$2 = _next;
        continue;
      }
    }
    return arr;
  }
  function _M0MPB3Map3mapGsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(self, f) {
    const _size = self.size;
    const _capacity = self.capacity;
    const _capacity_mask = self.capacity_mask;
    const _grow_at = self.grow_at;
    const _bind$3 = $make_array_len_and_init(_capacity, undefined);
    const _bind$4 = undefined;
    const other = new _M0TPB3MapGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(_bind$3, 0, _capacity, _capacity_mask, _grow_at, _bind$4, -1);
    let tail = -1;
    let written = 0;
    let _tmp$2 = self.head;
    let _tmp$3 = _size;
    let _tmp$4 = undefined;
    while (true) {
      const x = _tmp$2;
      const remaining = _tmp$3;
      const previous = _tmp$4;
      _L: {
        if (remaining > 0) {
          if (x === undefined) {
            break _L;
          } else {
            const _Some = x;
            const _x = _Some;
            const _next = _x.next;
            const _hash = _x.hash;
            const _key = _x.key;
            const _value = _x.value;
            let idx;
            if (_next === undefined) {
              idx = self.tail;
            } else {
              const _Some$2 = _next;
              const _next$2 = _Some$2;
              idx = _next$2.prev;
            }
            const new_value = f(_key, _value);
            _L$2: {
              if (idx >= 0) {
                if (idx < _capacity) {
                  const _bind$5 = other.entries[idx];
                  if (_bind$5 === undefined) {
                    const new_entry = new _M0TPB5EntryGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(tail, undefined, idx - _hash & _capacity_mask, _hash, _key, new_value);
                    other.entries[idx] = new_entry;
                    if (previous === undefined) {
                      other.head = new_entry;
                    } else {
                      const _Some$2 = previous;
                      const _previous = _Some$2;
                      _previous.next = new_entry;
                    }
                    tail = idx;
                    written = written + 1 | 0;
                    _tmp$2 = _next;
                    _tmp$3 = remaining - 1 | 0;
                    _tmp$4 = new_entry;
                    continue;
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            }
            _tmp$2 = _next;
            _tmp$3 = remaining - 1 | 0;
            continue;
          }
        } else {
          break _L;
        }
      }
      break;
    }
    other.tail = tail;
    other.size = written;
    return other;
  }
  function _M0MPB5Iter24nextGssE(self) {
    return _M0MPB4Iter4nextGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(self);
  }
  function _M0IPC16string6StringPB4Hash4hash(self) {
    let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
    const _bind$3 = self.length;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        acc = (acc >>> 0) + (4 >>> 0) | 0;
        const v = self.charCodeAt(i);
        acc = _M0FPB13consume4__acc(acc, v);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FPB13finalize__acc(acc);
  }
  function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
    _M0MPB6Hasher12combine__int(hasher, self);
  }
  function _M0IPC13int3IntPB4Hash4hash(self) {
    const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
    return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
  }
  function _M0IPC14uint4UIntPB4Hash13hash__combine(self, hasher) {
    _M0MPB6Hasher13combine__uint(hasher, self);
  }
  function _M0MPC15array5Array12unsafe__blitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(dst.buf, dst_offset, src.buf, src_offset, len);
  }
  function _M0MPC15array5Array3popGiE(self) {
    const len = self.len;
    if (len === 0) {
      return undefined;
    } else {
      const index = len - 1 | 0;
      const v = self.buf[index];
      self.len = index;
      return v;
    }
  }
  function _M0MPC15array5Array3popGURP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeiEE(self) {
    const len = self.len;
    if (len === 0) {
      return undefined;
    } else {
      const index = len - 1 | 0;
      const v = self.buf[index];
      self.len = index;
      return v;
    }
  }
  function _M0IPC15array5ArrayPB2Eq5equalGiE(self, other) {
    const self_len = self.len;
    const other_len = other.len;
    if (self_len === other_len) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < self_len) {
          if (self.buf[i] === other.buf[i]) {
          } else {
            return false;
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return true;
        }
      }
    } else {
      return false;
    }
  }
  function _M0IPC15array5ArrayPB2Eq5equalGRPB5ArrayGiEE(self, other) {
    const self_len = self.len;
    const other_len = other.len;
    if (self_len === other_len) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < self_len) {
          if (_M0IPC15array5ArrayPB2Eq5equalGiE(self.buf[i], other.buf[i])) {
          } else {
            return false;
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return true;
        }
      }
    } else {
      return false;
    }
  }
  function _M0MPC15array5Array3revGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(self) {
    const len = self.len;
    const arr = _M0MPC15array5Array20unsafe__make__uninitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(len);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _bind$3 = (len - i | 0) - 1 | 0;
        const _bind$4 = self.buf[_bind$3];
        arr.buf[i] = _bind$4;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return arr;
  }
  function _M0MPC15array5Array7flattenGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self) {
    const _bind$3 = self.len;
    const _bind$4 = self.buf;
    let len;
    let _tmp$2 = 0;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$2;
      const len$2 = _tmp$3;
      if (_ < _bind$3) {
        const x = _bind$4[_];
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = len$2 + x.len | 0;
        continue;
      } else {
        len = len$2;
        break;
      }
    }
    const res = _M0MPC15array5Array20unsafe__make__uninitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(len);
    const _bind$5 = self.len;
    const _bind$6 = self.buf;
    let _tmp$4 = 0;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$4;
      const i = _tmp$5;
      if (_ < _bind$5) {
        const xs = _bind$6[_];
        _M0MPC15array5Array12unsafe__blitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(res, i, xs, 0, xs.len);
        _tmp$4 = _ + 1 | 0;
        _tmp$5 = i + xs.len | 0;
        continue;
      } else {
        break;
      }
    }
    return res;
  }
  function _M0MPC15array5Array4joinGsE(self, separator) {
    return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
  }
  function _M0MPC15deque5Deque9as__viewsGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self) {
    if (self.len !== 0) {
      const _buf = self.buf;
      const _head = self.head;
      const _len = self.len;
      const cap = _buf.length;
      const head_len = cap - _head | 0;
      if (head_len >= _len) {
        const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_buf, _head, _head + _len | 0);
        const _bind$3 = [];
        return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_bind$3, 0, 0) };
      } else {
        return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_buf, 0, _len - head_len | 0) };
      }
    } else {
      const _bind$3 = [];
      const _tmp$2 = new _M0TPB9ArrayViewGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_bind$3, 0, 0);
      const _bind$4 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_bind$4, 0, 0) };
    }
  }
  function _M0MPC15deque5Deque27unsafe__make__and__blit__toGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self, allocate_len, dst_offset) {
    if (self.len !== 0) {
      const _bind$3 = _M0MPC15deque5Deque9as__viewsGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self);
      const _front = _bind$3._0;
      const _back = _bind$3._1;
      const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
      _M0MPB18UninitializedArray12unsafe__blitGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
      return dst;
    } else {
      return new Array(allocate_len);
    }
  }
  function _M0MPC15deque5Deque5DequeGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(arr, capacity) {
    const len = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = len;
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
    }
    const buf = new Array(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        const x = arr.buf[arr.start + i | 0];
        if (i >>> 0 < buf.length) {
          buf[i] = x;
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0TPC15deque5DequeGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(buf, len, 0);
  }
  function _M0MPC15deque5Deque7reallocGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self) {
    const _p$2 = self.buf;
    const old_cap = _p$2.length;
    const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
    const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self, new_cap, 0);
    self.head = 0;
    self.buf = new_buf;
  }
  function _M0MPC15deque5Deque10push__backGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self, value) {
    const _tmp$2 = self.len;
    const _p$2 = self.buf;
    if (_tmp$2 === _p$2.length) {
      _M0MPC15deque5Deque7reallocGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self);
    }
    const _p$3 = self.buf;
    const cap = _p$3.length;
    const _p$4 = self.head + self.len | 0;
    const write_idx = _p$4 >= cap ? _p$4 - cap | 0 : _p$4;
    const _tmp$3 = self.buf;
    if (write_idx >>> 0 < _tmp$3.length) {
      _tmp$3[write_idx] = value;
    } else {
      $oob();
    }
    self.len = self.len + 1 | 0;
  }
  function _M0MPC15deque5Deque10pop__frontGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self) {
    if (self.len > 0) {
      const _tmp$2 = self.buf;
      const _tmp$3 = self.head;
      const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
      const _p$2 = self.head + 1 | 0;
      const _p$3 = self.buf;
      const _p$4 = _p$3.length;
      self.head = _p$2 >= _p$4 ? _p$2 - _p$4 | 0 : _p$2;
      self.len = self.len - 1 | 0;
      return value;
    } else {
      return undefined;
    }
  }
  function _M0FPC13set21calc__grow__threshold(capacity) {
    return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
  }
  function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind$3 = capacity$2 - 1 | 0;
    const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
    const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$6 = undefined;
    return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
  }
  function _M0FPC13set21capacity__for__length(length) {
    if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
      let capacity = _M0MPC13int3Int20next__power__of__two(length);
      if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
        capacity = Math.imul(capacity, 2) | 0;
      }
      return capacity;
    } else {
      return $panic("Set capacity overflow");
    }
  }
  function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
    const _bind$3 = self.tail;
    if (_bind$3 === -1) {
      self.head = entry;
    } else {
      const _tmp$2 = self.entries;
      const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p$2 === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$3 = _p$2;
        _tmp$3 = _p$3;
      }
      _tmp$3.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
    const _bind$3 = entry.next;
    if (_bind$3 === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind$3;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
    let _tmp$2 = entry.psl + 1 | 0;
    let _tmp$3 = idx + 1 & self.capacity_mask;
    let _tmp$4 = entry;
    while (true) {
      const psl = _tmp$2;
      const idx$2 = _tmp$3;
      const entry$2 = _tmp$4;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
          _tmp$2 = _curr_entry.psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          _tmp$4 = _curr_entry;
          continue;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
    const hash = outer.hash;
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
          return undefined;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp$2 = old_head;
    while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
        _tmp$2 = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
    let idx;
    let psl;
    _L: {
      let _tmp$2 = 0;
      let _tmp$3 = hash & self.capacity_mask;
      while (true) {
        const psl$2 = _tmp$2;
        const idx$2 = _tmp$3;
        const _bind$3 = self.entries[idx$2];
        if (_bind$3 === undefined) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          idx = idx$2;
          psl = psl$2;
          break _L;
        } else {
          const _Some = _bind$3;
          const _curr_entry = _Some;
          let _tmp$4;
          if (_curr_entry.hash === hash) {
            const _p$2 = _curr_entry.key;
            _tmp$4 = _p$2.coro_id === key.coro_id;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            return undefined;
          }
          if (psl$2 > _curr_entry.psl) {
            if (self.size >= self.grow_at) {
              _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
              _tmp$2 = 0;
              _tmp$3 = hash & self.capacity_mask;
              continue;
            }
            _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
            idx = idx$2;
            psl = psl$2;
            break _L;
          }
          _tmp$2 = psl$2 + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
    const _bind$3 = self.tail;
    const _bind$4 = undefined;
    const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
    _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
  }
  function _M0MPC13set3Set15add__with__hashGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(self, key, hash) {
    let idx;
    let psl;
    _L: {
      let _tmp$2 = 0;
      let _tmp$3 = hash & self.capacity_mask;
      while (true) {
        const psl$2 = _tmp$2;
        const idx$2 = _tmp$3;
        const _bind$3 = self.entries[idx$2];
        if (_bind$3 === undefined) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          idx = idx$2;
          psl = psl$2;
          break _L;
        } else {
          const _Some = _bind$3;
          const _curr_entry = _Some;
          if (_curr_entry.hash === hash && _M0IP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdPB2Eq5equal(_curr_entry.key, key)) {
            return undefined;
          }
          if (psl$2 > _curr_entry.psl) {
            if (self.size >= self.grow_at) {
              _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
              _tmp$2 = 0;
              _tmp$3 = hash & self.capacity_mask;
              continue;
            }
            _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
            idx = idx$2;
            psl = psl$2;
            break _L;
          }
          _tmp$2 = psl$2 + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
    const _bind$3 = self.tail;
    const _bind$4 = undefined;
    const entry = new _M0TPC13set5EntryGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(_bind$3, _bind$4, psl, hash, key);
    _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
  }
  function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
    _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
  }
  function _M0MPC13set3Set6insertGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(self, key) {
    _M0MPC13set3Set15add__with__hashGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(self, key, _M0IP016_24default__implPB4Hash4hashGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(key));
  }
  function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPC13set3Set3SetGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPC13set3Set6insertGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(m, e);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPC13set3Set13remove__entryGRPC35async8internal9coroutine9CoroutineE(self, entry) {
    const _bind$3 = entry.prev;
    if (_bind$3 === -1) {
      self.head = entry.next;
    } else {
      const _tmp$2 = self.entries;
      const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p$2 === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$3 = _p$2;
        _tmp$3 = _p$3;
      }
      _tmp$3.next = entry.next;
    }
    const _bind$4 = entry.next;
    if (_bind$4 === undefined) {
      self.tail = entry.prev;
      return;
    } else {
      const _Some = _bind$4;
      const _next = _Some;
      _next.prev = entry.prev;
      return;
    }
  }
  function _M0MPC13set3Set11shift__backGRPC35async8internal9coroutine9CoroutineE(self, idx) {
    let _tmp$2 = idx;
    while (true) {
      const cur = _tmp$2;
      const next = cur + 1 & self.capacity_mask;
      _L: {
        const _bind$3 = self.entries[next];
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _x$2 = _x.psl;
          if (_x$2 === 0) {
            break _L;
          } else {
            _x.psl = _x.psl - 1 | 0;
            _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
            _tmp$2 = next;
            continue;
          }
        }
      }
      self.entries[cur] = undefined;
      return;
    }
  }
  function _M0MPC13set3Set6removeGRPC35async8internal9coroutine9CoroutineE(self, key) {
    const hash = _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        let _tmp$4;
        if (_entry.hash === hash) {
          const _p$2 = _entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          _M0MPC13set3Set13remove__entryGRPC35async8internal9coroutine9CoroutineE(self, _entry);
          _M0MPC13set3Set11shift__backGRPC35async8internal9coroutine9CoroutineE(self, idx);
          self.size = self.size - 1 | 0;
          return;
        }
        if (i > _entry.psl) {
          return;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPC13set3Set6removeGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(self, key) {
    const hash = _M0IP016_24default__implPB4Hash4hashGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _M0IP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdPB2Eq5equal(_entry.key, key)) {
          _M0MPC13set3Set13remove__entryGRPC35async8internal9coroutine9CoroutineE(self, _entry);
          _M0MPC13set3Set11shift__backGRPC35async8internal9coroutine9CoroutineE(self, idx);
          self.size = self.size - 1 | 0;
          return;
        }
        if (i > _entry.psl) {
          return;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPC13set3Set4iterGRPC35async8internal9coroutine9CoroutineE(self) {
    const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRPC35async8internal9coroutine9CoroutineEE(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return _M0MPB4Iter4IterGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(() => {
      _L: {
        if (remaining.val > 0) {
          const _bind$3 = curr_entry.val;
          if (_bind$3 === undefined) {
            break _L;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _key = _x.key;
            const _next = _x.next;
            curr_entry.val = _next;
            remaining.val = remaining.val - 1 | 0;
            return _key;
          }
        } else {
          break _L;
        }
      }
      return undefined;
    }, len);
  }
  function _M0FPC35async8internal9coroutine18current__coroutine() {
    const _p$2 = _M0FPC35async8internal9coroutine9scheduler.curr_coro;
    if (_p$2 === undefined) {
      return $panic();
    } else {
      const _p$3 = _p$2;
      return _p$3;
    }
  }
  function _M0FPC35async8internal9coroutine29has__immediately__ready__task() {
    const _p$2 = _M0FPC35async8internal9coroutine9scheduler.run_later;
    return !(_p$2.len === 0);
  }
  function _M0FPC35async8internal9coroutine10reschedule() {
    const _p$2 = _M0FPC35async8internal9coroutine9scheduler.run_later;
    const n = _p$2.len;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < n) {
        const _bind$3 = _M0MPC15deque5Deque10pop__frontGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_M0FPC35async8internal9coroutine9scheduler.run_later);
        if (_bind$3 === undefined) {
          return;
        } else {
          const _Some = _bind$3;
          const _coro = _Some;
          _coro.ready = false;
          const _bind$4 = _coro.state;
          if (_bind$4.$tag === 4) {
            const _Suspend = _bind$4;
            const _cont = _Suspend._0;
            _coro.state = _M0DTPC35async8internal9coroutine5State7Running__;
            const last_coro = _M0FPC35async8internal9coroutine9scheduler.curr_coro;
            _M0FPC35async8internal9coroutine9scheduler.curr_coro = _coro;
            if (_coro.cancelled && !_coro.shielded) {
              _cont(1);
            } else {
              _cont(0);
            }
            _M0FPC35async8internal9coroutine9scheduler.curr_coro = last_coro;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
    _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
  }
  function _M0MPC35async8internal9coroutine9Coroutine4wake(self) {
    if (!self.ready) {
      const _bind$3 = self.state;
      if (_bind$3.$tag === 4) {
        self.ready = true;
        _M0MPC15deque5Deque10push__backGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_M0FPC35async8internal9coroutine9scheduler.run_later, self);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function _M0MPC35async8internal9coroutine9Coroutine6cancel(self) {
    self.cancelled = true;
    if (!self.shielded) {
      _M0MPC35async8internal9coroutine9Coroutine4wake(self);
      return;
    } else {
      return;
    }
  }
  function _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS2348(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const coro = _State_0._1;
          const _it = _M0MPC13set3Set4iterGRPC35async8internal9coroutine9CoroutineE(coro.downstream);
          while (true) {
            const _bind$3 = _M0MPB4Iter4nextGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(_it);
            if (_bind$3 === undefined) {
              break;
            } else {
              const _Some = _bind$3;
              const _coro = _Some;
              _M0MPC35async8internal9coroutine9Coroutine4wake(_coro);
              continue;
            }
          }
          return _M0MPC13set3Set6removeGRPC35async8internal9coroutine9CoroutineE(_M0FPC35async8internal9coroutine9scheduler.all_coros, coro);
        }
        case 1: {
          const _$42$try$47$98 = _state$2;
          const coro$2 = _$42$try$47$98._1;
          const _try_err = _$42$try$47$98._0;
          coro$2.state = new _M0DTPC35async8internal9coroutine5State4Fail(_try_err);
          _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
          continue _L;
        }
        case 2: {
          const _State_2 = _state$2;
          const coro$3 = _State_2._1;
          const _bind$3 = coro$3.state;
          if (_bind$3.$tag === 3) {
            coro$3.state = _M0DTPC35async8internal9coroutine5State4Done__;
            _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
            continue _L;
          } else {
            _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
            continue _L;
          }
        }
        default: {
          const _$42$cancellation_handler$47$101 = _state$2;
          const coro$4 = _$42$cancellation_handler$47$101._1;
          const _err = _$42$cancellation_handler$47$101._0;
          if (_err.$tag === 4) {
            coro$4.state = _M0DTPC35async8internal9coroutine5State9Cancelled__;
            _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
            continue _L;
          } else {
            _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
            continue _L;
          }
        }
      }
    }
  }
  function _M0FPC35async8internal9coroutine5spawn(f, loc) {
    _M0FPC35async8internal9coroutine9scheduler.coro_id = _M0FPC35async8internal9coroutine9scheduler.coro_id + 1 | 0;
    const _bind$3 = _M0DTPC35async8internal9coroutine5State7Running__;
    const _bind$4 = [];
    const _bind$5 = _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
    const _bind$6 = _M0FPC35async8internal9coroutine9scheduler.coro_id;
    const coro = new _M0TPC35async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
    const run = (_discard_) => {
      let _err;
      _L: {
        _L$2: {
          const _bind$7 = f((_cont_param) => {
            const _bind$8 = _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS2348(new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
            if (_bind$8 === -1) {
              return;
            } else {
              return;
            }
          }, (_cont_param) => {
            const _bind$8 = _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS2348(new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
            if (_bind$8 === -1) {
              return;
            } else {
              return;
            }
          });
          let _bind$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _bind$8 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L$2;
          }
          if (_bind$8 === -1) {
          } else {
            const _Some = _bind$8;
            const _payload = _Some;
            _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS2348(new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
          }
          break _L;
        }
        _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS2348(new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
      }
    };
    coro.state = new _M0DTPC35async8internal9coroutine5State7Suspend(run);
    _M0MPC15deque5Deque10push__backGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_M0FPC35async8internal9coroutine9scheduler.run_later, coro);
    _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(_M0FPC35async8internal9coroutine9scheduler.all_coros, coro);
    return coro;
  }
  function _M0FPC35async8internal9coroutine20handle__cancellationN16_2aasync__driverS2388GuE(_state) {
    if (_state.$tag === 0) {
      const _$42$cancellation_handler$47$176 = _state;
      const _err = _$42$cancellation_handler$47$176._0;
      if (_err.$tag === 4) {
        return new _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGOuE4Some(-1));
      } else {
        return new _M0DTPC16result6ResultGOOuRPC15error5ErrorE3Err(_err);
      }
    } else {
      const _State_1 = _state;
      const _cont_param = _State_1._0;
      return new _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGOuE4Some(_cont_param));
    }
  }
  function _M0FPC35async8internal9coroutine20handle__cancellationGuE(f, _cont, _err_cont) {
    let _err;
    _L: {
      const _bind$3 = f((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FPC35async8internal9coroutine20handle__cancellationN16_2aasync__driverS2388GuE(new _M0DTPC35async8internal9coroutine75_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FPC35async8internal9coroutine20handle__cancellationN16_2aasync__driverS2388GuE(new _M0DTPC35async8internal9coroutine75_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGOuE4None__);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return _M0FPC35async8internal9coroutine20handle__cancellationN16_2aasync__driverS2388GuE(new _M0DTPC35async8internal9coroutine75_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1(_payload));
      }
    }
    return _M0FPC35async8internal9coroutine20handle__cancellationN16_2aasync__driverS2388GuE(new _M0DTPC35async8internal9coroutine75_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176(_err));
  }
  function _M0FPC35async8internal11event__loop10reschedule() {
    const _p$2 = _M0FPC35async8internal9coroutine9scheduler.all_coros;
    if (!(_p$2.size === 0)) {
      _M0FPC35async8internal9coroutine10reschedule();
      if (_M0FPC35async8internal9coroutine29has__immediately__ready__task()) {
        _M0FPC35async8internal11event__loop12set__timeout(0, _M0FPC35async8internal11event__loop10reschedule);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function _M0MPC13ref3Ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(x) {
    return new _M0TPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(x);
  }
  function _M0MPC13ref3Ref3RefGiE(x) {
    return new _M0TPC13ref3RefGiE(x);
  }
  function _M0MPC13ref3Ref3RefGdE(x) {
    return new _M0TPC13ref3RefGdE(x);
  }
  function _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal7runtime4HostRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(self, a, f) {
    const old = self.val;
    self.val = a;
    const _env = { _0: self, _1: old };
    const _defer_result = f();
    const _p$2 = _env._1;
    const _p$3 = _env._0;
    _p$3.val = _p$2;
    return _defer_result;
  }
  function _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdURP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostRP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEEE(self, a, f) {
    const old = self.val;
    self.val = a;
    const _env = { _0: self, _1: old };
    const _defer_result = f();
    const _p$2 = _env._1;
    const _p$3 = _env._0;
    _p$3.val = _p$2;
    return _defer_result;
  }
  function _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIduE(self, a, f) {
    const old = self.val;
    self.val = a;
    const _env = { _0: self, _1: old };
    f();
    const _p$2 = _env._1;
    const _p$3 = _env._0;
    _p$3.val = _p$2;
  }
  function _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal7runtime4HostRP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEE(self, a, f) {
    const old = self.val;
    self.val = a;
    const _env = { _0: self, _1: old };
    const _defer_result = f();
    const _p$2 = _env._1;
    const _p$3 = _env._0;
    _p$3.val = _p$2;
    return _defer_result;
  }
  function _M0MP319moonbit_2dcommunity7rabbita6common5Mouse3new(screen, offset, client) {
    return new _M0TP319moonbit_2dcommunity7rabbita6common5Mouse(screen, offset, client);
  }
  function _M0MP319moonbit_2dcommunity7rabbita6common8Keyboard3new(key, code, alt_key, ctrl_key, shift_key, meta_key, is_composing, repeat, location) {
    return new _M0TP319moonbit_2dcommunity7rabbita6common8Keyboard(key, code, alt_key, ctrl_key, shift_key, meta_key, is_composing, repeat, location);
  }
  function _M0MP319moonbit_2dcommunity7rabbita6common6Scroll3new(offset, width, height) {
    return new _M0TP319moonbit_2dcommunity7rabbita6common6Scroll(offset, width, height);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal3any5eraseGRP212pixeltessera3web3MsgE(x) {
    return new _M0TP419moonbit_2dcommunity7rabbita8internal3any7WrapperGRP212pixeltessera3web3MsgE(x);
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7slotmap2IdPB4Hash13hash__combine(_x_37, _x_38) {
    _M0IPC14uint4UIntPB4Hash13hash__combine(_x_37.gen, _x_38);
    _M0IPC13int3IntPB4Hash13hash__combine(_x_37.idx, _x_38);
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap7SlotMapGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE() {
    return new _M0TP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMapGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(new _M0TPB5ArrayGORP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE([], 0), new _M0TPB5ArrayGjE([], 0), new _M0TPB5ArrayGiE([], 0));
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap8allocateGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(arena) {
    const _bind$3 = _M0MPC15array5Array3popGiE(arena.free);
    if (_bind$3 === undefined) {
      const idx = arena.slots.len;
      _M0MPC15array5Array4pushGjE(arena.gens, 0);
      _M0MPC15array5Array4pushGORP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(arena.slots, undefined);
      return new _M0TP419moonbit_2dcommunity7rabbita8internal7slotmap2Id(0, idx);
    } else {
      const _Some = _bind$3;
      const _idx = _Some;
      const _bind$4 = arena.gens;
      if (_idx < 0 || _idx >= _bind$4.len) {
        $panic();
      }
      const gen = _bind$4.buf[_idx];
      const _bind$5 = arena.slots;
      const _bind$6 = undefined;
      if (_idx < 0 || _idx >= _bind$5.len) {
        $panic();
      }
      _bind$5.buf[_idx] = _bind$6;
      return new _M0TP419moonbit_2dcommunity7rabbita8internal7slotmap2Id(gen, _idx);
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap5writeGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(arena, id, value) {
    const _gen = id.gen;
    const _idx = id.idx;
    if (_idx !== -1) {
      const _bind$3 = arena.gens;
      if (_idx < 0 || _idx >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_idx] === _gen) {
        const _bind$4 = arena.slots;
        const _bind$5 = value;
        if (_idx < 0 || _idx >= _bind$4.len) {
          $panic();
        }
        _bind$4.buf[_idx] = _bind$5;
        return;
      } else {
        $panic("current generation");
        return;
      }
    } else {
      $panic("valid slot index");
      return;
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap14allocate__withGRP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(arena, f) {
    const id = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap8allocateGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(arena);
    _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap5writeGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(arena, id, f(id));
    return id;
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap4freeGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(arena, id) {
    const _gen = id.gen;
    const _idx = id.idx;
    if (_idx !== -1) {
      const _bind$3 = arena.gens;
      if (_idx < 0 || _idx >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_idx] === _gen) {
        const _bind$4 = arena.slots;
        if (_idx < 0 || _idx >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _bind$4.buf[_idx];
        if (_bind$5 === undefined) {
          $panic("occupied slot");
          return;
        } else {
          const _bind$6 = arena.slots;
          const _bind$7 = undefined;
          if (_idx < 0 || _idx >= _bind$6.len) {
            $panic();
          }
          _bind$6.buf[_idx] = _bind$7;
          const _array_1 = arena.gens;
          if (_idx < 0 || _idx >= _array_1.len) {
            $panic();
          }
          const _bind$8 = (_array_1.buf[_idx] >>> 0) + (1 >>> 0) | 0;
          if (_idx < 0 || _idx >= _array_1.len) {
            $panic();
          }
          _array_1.buf[_idx] = _bind$8;
          _M0MPC15array5Array4pushGiE(arena.free, _idx);
          return;
        }
      } else {
        $panic("current generation");
        return;
      }
    } else {
      $panic("valid slot index");
      return;
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap3getGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(arena, id) {
    const _gen = id.gen;
    const _idx = id.idx;
    if (_idx !== -1) {
      const _bind$3 = arena.gens;
      if (_idx < 0 || _idx >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_idx] === _gen) {
        const _bind$4 = arena.slots;
        if (_idx < 0 || _idx >= _bind$4.len) {
          $panic();
        }
        return _bind$4.buf[_idx];
      } else {
        return undefined;
      }
    } else {
      return undefined;
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap4readGRP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(arena, id) {
    const _gen = id.gen;
    const _idx = id.idx;
    if (_idx !== -1) {
      const _bind$3 = arena.gens;
      if (_idx < 0 || _idx >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_idx] === _gen) {
        const _bind$4 = arena.slots;
        if (_idx < 0 || _idx >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _bind$4.buf[_idx];
        if (_bind$5 === undefined) {
          return $panic("occupied slot");
        } else {
          const _Some = _bind$5;
          return _Some;
        }
      } else {
        return $panic("current generation");
      }
    } else {
      return $panic("valid slot index");
    }
  }
  function _M0MPC25async9js__async7Promise11from__asyncN16_2aasync__driverS2564GuE(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$defer_try$47$150 = _state$2;
          const _defer = _$42$defer_try$47$150._1;
          const _err = _$42$defer_try$47$150._0;
          _defer();
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
        }
        case 1: {
          const _State_1 = _state$2;
          const _defer$2 = _State_1._1;
          const _cont_param = _State_1._0;
          _defer$2();
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
        }
        case 2: {
          const _$42$try$47$155 = _state$2;
          const _defer$3 = _$42$try$47$155._2;
          const reject = _$42$try$47$155._1;
          const _try_err = _$42$try$47$155._0;
          if (_try_err.$tag === 4) {
            _tmp$2 = new _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE19_2adefer__try_2f150(_try_err, _defer$3);
            continue _L;
          } else {
            _tmp$2 = new _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__1(reject(_M0FP15Error10to__string(_try_err)), _defer$3);
            continue _L;
          }
        }
        default: {
          const _State_3 = _state$2;
          const _defer$4 = _State_3._3;
          const reject$2 = _State_3._2;
          const resolve = _State_3._1;
          const _cont_param$2 = _State_3._0;
          if (_cont_param$2 === -1) {
            _tmp$2 = new _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__1(reject$2(_M0MPC25async9js__async7JsValue12abort__error()), _defer$4);
            continue _L;
          } else {
            const _Some = _cont_param$2;
            const _ret = _Some;
            _tmp$2 = new _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__1(resolve(_ret), _defer$4);
            continue _L;
          }
        }
      }
    }
  }
  function _M0MPC25async9js__async7Promise11from__asyncGuE(f, abort_signal) {
    const promise = _M0MPC25async9js__async7JsValue12new__promise((resolve, reject) => {
      _M0FPC35async8internal9coroutine5spawn((_cont, _err_cont) => {
        const coro = _M0FPC35async8internal9coroutine18current__coroutine();
        const abort_handler = () => {
          _M0MPC35async8internal9coroutine9Coroutine6cancel(coro);
        };
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          _M0MPC25async9js__async11AbortSignal9on__abort(_signal, abort_handler);
        }
        const _defer = () => {
          if (abort_signal.$tag === 1) {
            const _Some = abort_signal;
            const _signal = _Some._0;
            _M0MPC25async9js__async11AbortSignal23remove__abort__listener(_signal, abort_handler);
            return;
          } else {
            return;
          }
        };
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          if (_M0MPC25async9js__async11AbortSignal7aborted(_signal)) {
            _M0MPC35async8internal9coroutine9Coroutine6cancel(coro);
          }
        }
        let _err;
        _L: {
          const _bind$3 = _M0FPC35async8internal9coroutine20handle__cancellationGuE(f, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$4 = _M0MPC25async9js__async7Promise11from__asyncN16_2aasync__driverS2564GuE(new _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__3(_cont_param, resolve, reject, _defer));
              let _bind$5;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _bind$5 = _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$5 === -1) {
                return;
              } else {
                const _Some = _bind$5;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          }, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$4 = _M0MPC25async9js__async7Promise11from__asyncN16_2aasync__driverS2564GuE(new _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE12_2atry_2f155(_cont_param, reject, _defer));
              let _bind$5;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _bind$5 = _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$5 === -1) {
                return;
              } else {
                const _Some = _bind$5;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          });
          let _tmp$2;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$2 = _ok._0;
          } else {
            const _err$2 = _bind$3;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            return _M0MPC25async9js__async7Promise11from__asyncN16_2aasync__driverS2564GuE(new _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE8State__3(_payload, resolve, reject, _defer));
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        return _M0MPC25async9js__async7Promise11from__asyncN16_2aasync__driverS2564GuE(new _M0DTPC25async9js__async68_40moonbitlang_2fcore_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS316GuE12_2atry_2f155(_err, reject, _defer));
      }, "async/js_async/js_async.mbt:233:13-257:7@moonbitlang/core");
    });
    _M0FPC35async8internal11event__loop10reschedule();
    return promise;
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value10cast__fromGsE(value) {
    return value;
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value10cast__fromGRP319moonbit_2dcommunity7rabbita3dom4NodeE(value) {
    return value;
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Optional13is__undefinedGsE(self) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(self);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Optional6unwrapGsE(self) {
    if (_M0MP319moonbit_2dcommunity7rabbita2js8Optional13is__undefinedGsE(self)) {
      $panic("Cannot unwrap an undefined value");
    }
    return self;
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable8is__nullGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(self) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(self);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable6unwrapGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(self) {
    if (_M0MP319moonbit_2dcommunity7rabbita2js8Nullable8is__nullGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(self)) {
      $panic("Cannot unwrap a null value");
    }
    return self;
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(self) {
    return !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(self) ? new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE4Some(_M0MP319moonbit_2dcommunity7rabbita2js8Nullable6unwrapGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(self)) : _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE4None__;
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGsE() {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE() {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable12from__optionGsE(value) {
    return _M0MPC16option6Option16unwrap__or__elseGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MPC16option6Option3mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(value, _M0MP319moonbit_2dcommunity7rabbita2js5Value10cast__fromGsE), _M0MP319moonbit_2dcommunity7rabbita2js5Value4null);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable12from__optionGRP319moonbit_2dcommunity7rabbita3dom4NodeE(value) {
    return _M0MPC16option6Option16unwrap__or__elseGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MPC16option6Option3mapGRP319moonbit_2dcommunity7rabbita3dom4NodeRP319moonbit_2dcommunity7rabbita2js5ValueE(value, _M0MP319moonbit_2dcommunity7rabbita2js5Value10cast__fromGRP319moonbit_2dcommunity7rabbita3dom4NodeE), _M0MP319moonbit_2dcommunity7rabbita2js5Value4null);
  }
  function _M0MPC15queue5Queue5QueueGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(arr, capacity) {
    return _M0MPC15deque5Deque5DequeGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(arr, capacity);
  }
  function _M0MPC15queue5Queue4pushGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self, x) {
    _M0MPC15deque5Deque10push__backGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self, x);
  }
  function _M0MPC15queue5Queue3popGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self) {
    return _M0MPC15deque5Deque10pop__frontGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self);
  }
  function _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2656(_discard_, _discard_$2, _discard_$3) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd3CmdRP319moonbit_2dcommunity7rabbita3cmd10HydrateExnE3Err(_M0DTPC15error5Error60moonbit_2dcommunity_2frabbita_2fcmd_2eHydrateExn_2eUnhandled__);
  }
  function _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2657(_discard_, _discard_$2) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGURPC14json4JsonRP319moonbit_2dcommunity7rabbita3cmd3CmdEERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err(_M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eUnhandled_2eUnhandled__);
  }
  function _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2658(_discard_) {
    return new _M0DTPC16result6ResultGsRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err(_M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eUnhandled_2eUnhandled__);
  }
  function _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2659(_discard_) {
    return new _M0DTPC16result6ResultGRPC15debug4ReprRP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err(_M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eUnhandled_2eUnhandled__);
  }
  function _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handlerN7_2abindS2660(_discard_, _discard_$2) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita3cmd6OpContGRP319moonbit_2dcommunity7rabbita3cmd3CmdERP319moonbit_2dcommunity7rabbita3cmd9UnhandledE3Err(_M0DTPC15error5Error59moonbit_2dcommunity_2frabbita_2fcmd_2eUnhandled_2eUnhandled__);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3cmd9Scheduler3addGRP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostE(self, cmd) {}
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3cmd9Scheduler3addGRP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostE(self, cmd) {
    _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command(self, cmd);
  }
  function _M0MP319moonbit_2dcommunity7rabbita3cmd2Op2Op() {
    return new _M0TP319moonbit_2dcommunity7rabbita3cmd2Op(_M0FP319moonbit_2dcommunity7rabbita3cmd16default__handler.invoke, _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handler.settle, _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handler.resume_, _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handler.identify, _M0FP319moonbit_2dcommunity7rabbita3cmd16default__handler.debug);
  }
  function _M0FP319moonbit_2dcommunity7rabbita3cmd6invoke(_discard_, op, extension, context) {
    const _func = op.invoke;
    return _func(extension, context);
  }
  function _M0FP319moonbit_2dcommunity7rabbita3cmd7flatten(key, cmd) {
    if (cmd.$tag === 0) {
      const _Batch = cmd;
      const _cmds = _Batch._0;
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_cmds.len);
      const _p$3 = _cmds.len;
      const _p$4 = _cmds.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$5 = _tmp$2;
        if (_p$5 < _p$3) {
          const _p$6 = _p$4[_p$5];
          const _p$7 = _M0FP319moonbit_2dcommunity7rabbita3cmd7flatten(key, _p$6);
          _p$2.buf[_p$5] = _p$7;
          _tmp$2 = _p$5 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0MPC15array5Array7flattenGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_p$2);
    } else {
      const _Invoke = cmd;
      const _op = _Invoke._0;
      const _extension = _Invoke._1;
      return new _M0TPB5ArrayGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE([{ _0: _op, _1: _extension }], 1);
    }
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsSVGElement10get__styleGRP319moonbit_2dcommunity7rabbita3dom10SVGElementE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom10get__style(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode16set__node__valueGRP319moonbit_2dcommunity7rabbita3dom4TextE(s, v) {
    _M0FP319moonbit_2dcommunity7rabbita3dom21ffi__set__node__value(s, v);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom4TextE(s) {
    return s;
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s) {
    return s;
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(s) {
    return s;
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom16DocumentFragmentE(s) {
    return s;
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode18get__next__siblingGRP319moonbit_2dcommunity7rabbita3dom4NodeE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom18ffi__next__sibling(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode22get__previous__siblingGRP319moonbit_2dcommunity7rabbita3dom4NodeE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom22ffi__previous__sibling(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode17get__parent__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom17ffi__parent__node(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13append__childGRP319moonbit_2dcommunity7rabbita3dom16DocumentFragmentE(s, child) {
    _M0FP319moonbit_2dcommunity7rabbita3dom18ffi__append__child(s, child);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13remove__childGRP319moonbit_2dcommunity7rabbita3dom4NodeE(s, child) {
    _M0FP319moonbit_2dcommunity7rabbita3dom18ffi__remove__child(s, child);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(s, value, before) {
    _M0FP319moonbit_2dcommunity7rabbita3dom14insert__before(s, value, before);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14is__same__nodeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(s, other) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom19ffi__is__same__node(s, other);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__client__xGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__client__x(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__client__yGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__client__y(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__ctrl__keyGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__ctrl__key(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__meta__keyGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__meta__key(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__offset__xGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__offset__x(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__offset__yGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__offset__y(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__screen__xGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__screen__x(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__screen__yGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__mouse__event__screen__y(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsHtmlElement17as__html__elementGRP319moonbit_2dcommunity7rabbita3dom11HTMLElementE(s) {
    return s;
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsHtmlElement10get__styleGRP319moonbit_2dcommunity7rabbita3dom11HTMLElementE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom30ffi__html__element__get__style(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsHtmlElement17as__html__elementGRP319moonbit_2dcommunity7rabbita3dom11HTMLElementE(s));
  }
  function _M0FP319moonbit_2dcommunity7rabbita3dom27default__exception__handlerGRP319moonbit_2dcommunity7rabbita3dom12DOMExceptionRP319moonbit_2dcommunity7rabbita3dom7ElementE(exception) {
    _M0FP319moonbit_2dcommunity7rabbita3dom12console__log(exception);
    return $panic();
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget20add__event__listenerGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s, type_, callback) {
    _M0FP319moonbit_2dcommunity7rabbita3dom25ffi__add__event__listener(s, type_, callback);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget11to__elementGRP319moonbit_2dcommunity7rabbita3dom11EventTargetE(s) {
    const _lhs = _M0FP319moonbit_2dcommunity7rabbita3dom16ffi__to__element(s);
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_lhs);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget11to__elementGRP319moonbit_2dcommunity7rabbita3dom4NodeE(s) {
    const _lhs = _M0FP319moonbit_2dcommunity7rabbita3dom16ffi__to__element(s);
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_lhs);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget17to__html__elementGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s) {
    const _lhs = _M0FP319moonbit_2dcommunity7rabbita3dom22ffi__to__html__element(s);
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_lhs);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget16to__svg__elementGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s) {
    const _lhs = _M0FP319moonbit_2dcommunity7rabbita3dom21ffi__to__svg__element(s);
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_lhs);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent6targetGRP319moonbit_2dcommunity7rabbita3dom7UIEventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom18ffi__event__target(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent15current__targetGRP319moonbit_2dcommunity7rabbita3dom5EventE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom27ffi__event__current__target(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent16prevent__defaultGRP319moonbit_2dcommunity7rabbita3dom5EventE(s) {
    _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__event__prevent__default(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent9as__eventGRP319moonbit_2dcommunity7rabbita3dom5EventE(s));
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent9as__eventGRP319moonbit_2dcommunity7rabbita3dom5EventE(s) {
    return s;
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent16to__mouse__eventGRP319moonbit_2dcommunity7rabbita3dom5EventE(s) {
    const _lhs = _M0FP319moonbit_2dcommunity7rabbita3dom21ffi__to__mouse__event(s);
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_lhs);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent19to__keyboard__eventGRP319moonbit_2dcommunity7rabbita3dom5EventE(s) {
    const _lhs = _M0FP319moonbit_2dcommunity7rabbita3dom24ffi__to__keyboard__event(s);
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_lhs);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement11as__elementGRP319moonbit_2dcommunity7rabbita3dom11HTMLElementE(s) {
    return s;
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement14set__attributeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s, attr, value) {
    _M0FP319moonbit_2dcommunity7rabbita3dom28ffi__element__set__attribute(s, attr, value);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement17remove__attributeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s, attr) {
    _M0FP319moonbit_2dcommunity7rabbita3dom31ffi__element__remove__attribute(s, attr);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement13set__propertyGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s, prop, value) {
    _M0FP319moonbit_2dcommunity7rabbita3dom27ffi__element__set__property(s, prop, value);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement13get__propertyGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s, prop) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom27ffi__element__get__property(s, prop);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement16get__scroll__topGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom30ffi__element__get__scroll__top(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement17get__scroll__leftGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom31ffi__element__get__scroll__left(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement18get__scroll__widthGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom32ffi__element__get__scroll__width(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement19get__scroll__heightGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s) {
    return _M0FP319moonbit_2dcommunity7rabbita3dom33ffi__element__get__scroll__height(s);
  }
  function _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement16set__inner__htmlGRP319moonbit_2dcommunity7rabbita3dom7ElementE(s, html) {
    _M0FP319moonbit_2dcommunity7rabbita3dom30ffi__element__set__inner__html(s, html);
  }
  function _M0MP319moonbit_2dcommunity7rabbita3dom8Document19create__element__ns(self, namespace_uri, qualified_name, on_namespace_error$46$opt, on_invalid_character_error$46$opt) {
    let on_namespace_error;
    if (on_namespace_error$46$opt === undefined) {
      on_namespace_error = _M0FP319moonbit_2dcommunity7rabbita3dom27default__exception__handlerGRP319moonbit_2dcommunity7rabbita3dom12DOMExceptionRP319moonbit_2dcommunity7rabbita3dom7ElementE;
    } else {
      const _Some = on_namespace_error$46$opt;
      on_namespace_error = _Some;
    }
    let on_invalid_character_error;
    if (on_invalid_character_error$46$opt === undefined) {
      on_invalid_character_error = _M0FP319moonbit_2dcommunity7rabbita3dom27default__exception__handlerGRP319moonbit_2dcommunity7rabbita3dom12DOMExceptionRP319moonbit_2dcommunity7rabbita3dom7ElementE;
    } else {
      const _Some = on_invalid_character_error$46$opt;
      on_invalid_character_error = _Some;
    }
    return _M0MP319moonbit_2dcommunity7rabbita3dom8Document27create__element__ns_2einner(self, namespace_uri, qualified_name, on_namespace_error, on_invalid_character_error);
  }
  function _M0MP319moonbit_2dcommunity7rabbita3dom8Document9get__head(self) {
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0FP319moonbit_2dcommunity7rabbita3dom24ffi__document__get__head(self));
  }
  function _M0MP319moonbit_2dcommunity7rabbita3dom8Document9get__body(self) {
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0FP319moonbit_2dcommunity7rabbita3dom24ffi__document__get__body(self));
  }
  function _M0MP319moonbit_2dcommunity7rabbita3dom8Document22get__document__element(self) {
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0FP319moonbit_2dcommunity7rabbita3dom37ffi__document__get__document__element(self));
  }
  function _M0IP319moonbit_2dcommunity7rabbita7variant7VariantPB2Eq5equal(_x_35, _x_36) {
    switch (_x_35.$tag) {
      case 0: {
        const _Boolean = _x_35;
        const _$42$x0_37 = _Boolean._0;
        if (_x_36.$tag === 0) {
          const _Boolean$2 = _x_36;
          const _$42$y0_38 = _Boolean$2._0;
          return _$42$x0_37 === _$42$y0_38;
        } else {
          return false;
        }
      }
      case 1: {
        const _Integer = _x_35;
        const _$42$x0_39 = _Integer._0;
        if (_x_36.$tag === 1) {
          const _Integer$2 = _x_36;
          const _$42$y0_40 = _Integer$2._0;
          return _$42$x0_39 === _$42$y0_40;
        } else {
          return false;
        }
      }
      case 2: {
        const _Floating = _x_35;
        const _$42$x0_41 = _Floating._0;
        if (_x_36.$tag === 2) {
          const _Floating$2 = _x_36;
          const _$42$y0_42 = _Floating$2._0;
          return _$42$x0_41 === _$42$y0_42;
        } else {
          return false;
        }
      }
      default: {
        const _String = _x_35;
        const _$42$x0_43 = _String._0;
        if (_x_36.$tag === 3) {
          const _String$2 = _x_36;
          const _$42$y0_44 = _String$2._0;
          return _$42$x0_43 === _$42$y0_44;
        } else {
          return false;
        }
      }
    }
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom23is__html__void__element(tag) {
    switch (tag) {
      case "area": {
        return true;
      }
      case "base": {
        return true;
      }
      case "br": {
        return true;
      }
      case "col": {
        return true;
      }
      case "embed": {
        return true;
      }
      case "hr": {
        return true;
      }
      case "img": {
        return true;
      }
      case "input": {
        return true;
      }
      case "link": {
        return true;
      }
      case "meta": {
        return true;
      }
      case "param": {
        return true;
      }
      case "source": {
        return true;
      }
      case "track": {
        return true;
      }
      case "wbr": {
        return true;
      }
      default: {
        return false;
      }
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode12link_2einner(props, children, escape) {
    const tag = escape ? "a" : "RABBITA_CAPTURED_LINK";
    const _p$2 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(tag, props, children, _p$2);
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5Props3new(attrs, props, styles, handlers) {
    return new _M0TP419moonbit_2dcommunity7rabbita8internal4vdom5Props(handlers, attrs, props, styles);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom9copy__mapGssE(src) {
    const _bind$3 = [];
    const dst = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$3, 0, 0), undefined);
    const _it = _M0MPB3Map5iter2GssE(src);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _k = _x._0;
        const _v = _x._1;
        _M0MPB3Map3setGssE(dst, _k, _v);
        continue;
      }
    }
    return dst;
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom9copy__mapGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(src) {
    const _bind$3 = [];
    const dst = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita7variant7VariantEE(_bind$3, 0, 0), undefined);
    const _it = _M0MPB3Map5iter2GssE(src);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _k = _x._0;
        const _v = _x._1;
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(dst, _k, _v);
        continue;
      }
    }
    return dst;
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom9copy__mapGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(src) {
    const _bind$3 = [];
    const dst = _M0MPB3Map3MapGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(new _M0TPB9ArrayViewGUsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(_bind$3, 0, 0), undefined);
    const _it = _M0MPB3Map5iter2GssE(src);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _k = _x._0;
        const _v = _x._1;
        _M0MPB3Map3setGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(dst, _k, _v);
        continue;
      }
    }
    return dst;
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5Props4copy(self) {
    return new _M0TP419moonbit_2dcommunity7rabbita8internal4vdom5Props(_M0FP419moonbit_2dcommunity7rabbita8internal4vdom9copy__mapGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self.handlers), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom9copy__mapGssE(self.attrs), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom9copy__mapGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self.props), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom9copy__mapGssE(self.styles));
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGsE() {
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGsE();
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE() {
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE();
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom22variant__to__js__value(value) {
    switch (value.$tag) {
      case 3: {
        const _String = value;
        const _value = _String._0;
        return _value;
      }
      case 2: {
        const _Floating = value;
        const _value$2 = _Floating._0;
        return _value$2;
      }
      case 1: {
        const _Integer = value;
        const _value$3 = _Integer._0;
        return _value$3;
      }
      default: {
        const _Boolean = value;
        const _value$4 = _Boolean._0;
        return _value$4;
      }
    }
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom13insert__props(element, tag, props, scheduler, captured_link_listener) {
    const _handlers = props.handlers;
    const _attrs = props.attrs;
    const _properties = props.props;
    const _styles = props.styles;
    const _bind$3 = [];
    const slots = _M0MPB3Map3MapGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(new _M0TPB9ArrayViewGUsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEEE(_bind$3, 0, 0), undefined);
    const _it = _M0MPB3Map5iter2GssE(_handlers);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _event = _x._0;
        const _handler = _x._1;
        const slot = _M0MPC13ref3Ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(_handler);
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget20add__event__listenerGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element, _event, (event) => {
          _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11dom__events.val = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11dom__events.val + 1 | 0;
          const _func = slot.val;
          _func(event, scheduler);
        });
        _M0MPB3Map3setGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(slots, _event, slot);
        continue;
      }
    }
    if (tag === "RABBITA_CAPTURED_LINK") {
      _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget20add__event__listenerGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element, "click", captured_link_listener);
    }
    const _it$2 = _M0MPB3Map5iter2GssE(_attrs);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it$2);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _name = _x._0;
        const _value = _x._1;
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement14set__attributeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element, _name, _value);
        continue;
      }
    }
    const _it$3 = _M0MPB3Map5iter2GssE(_properties);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it$3);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _name = _x._0;
        const _value = _x._1;
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement13set__propertyGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element, _name, _M0FP419moonbit_2dcommunity7rabbita8internal4vdom22variant__to__js__value(_value));
        continue;
      }
    }
    const _bind$4 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget17to__html__elementGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element);
    let sheet;
    if (_bind$4.$tag === 1) {
      const _Some = _bind$4;
      const _html = _Some._0;
      sheet = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsHtmlElement10get__styleGRP319moonbit_2dcommunity7rabbita3dom11HTMLElementE(_html);
    } else {
      const _bind$5 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget16to__svg__elementGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element);
      if (_bind$5.$tag === 1) {
        const _Some = _bind$5;
        const _svg = _Some._0;
        sheet = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsSVGElement10get__styleGRP319moonbit_2dcommunity7rabbita3dom10SVGElementE(_svg);
      } else {
        sheet = $panic();
      }
    }
    const _it$4 = _M0MPB3Map5iter2GssE(_styles);
    while (true) {
      const _bind$5 = _M0MPB5Iter24nextGssE(_it$4);
      if (_bind$5 === undefined) {
        break;
      } else {
        const _Some = _bind$5;
        const _x = _Some;
        const _name = _x._0;
        const _value = _x._1;
        _M0MP319moonbit_2dcommunity7rabbita3dom19CSSStyleDeclaration13set__property(sheet, _name, _value);
        continue;
      }
    }
    return new _M0TP419moonbit_2dcommunity7rabbita8internal4vdom6IProps(props, slots);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom37reapply__child__sensitive__properties(element, tag, props) {
    if (tag === "select") {
      const _bind$3 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(props.props, "value");
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _value = _Some;
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement13set__propertyGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element, "value", _M0FP419moonbit_2dcommunity7rabbita8internal4vdom22variant__to__js__value(_value));
        return;
      }
    } else {
      return;
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(self, scheduler, captured_link_listener, parent, before) {
    switch (self.$tag) {
      case 1: {
        const _Text = self;
        const _text = _Text._0;
        const text_node = _M0MP319moonbit_2dcommunity7rabbita3dom8Document18create__text__node(_M0FP319moonbit_2dcommunity7rabbita3dom8document(), _text);
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom4TextE(text_node), before);
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Text(_text, text_node);
      }
      case 3: {
        const _Thunk = self;
        const _hash = _Thunk._0;
        const _render = _Thunk._1;
        const node = _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(_render(), scheduler, captured_link_listener, parent, before);
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode5Thunk(_hash, node);
      }
      case 2: {
        const _Frag = self;
        const _children = _Frag._0;
        const document = _M0FP319moonbit_2dcommunity7rabbita3dom8document();
        const fragment = _M0MP319moonbit_2dcommunity7rabbita3dom8Document26create__document__fragment(document);
        const start = _M0MP319moonbit_2dcommunity7rabbita3dom8Document15create__comment(document, "[");
        const end = _M0MP319moonbit_2dcommunity7rabbita3dom8Document15create__comment(document, "]");
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13append__childGRP319moonbit_2dcommunity7rabbita3dom16DocumentFragmentE(fragment, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(start));
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_children.len);
        const _p$3 = _children.len;
        const _p$4 = _children.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$5 = _tmp$2;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            const _p$7 = _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(_p$6, scheduler, captured_link_listener, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom16DocumentFragmentE(fragment), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE());
            _p$2.buf[_p$5] = _p$7;
            _tmp$2 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const children = _p$2;
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13append__childGRP319moonbit_2dcommunity7rabbita3dom16DocumentFragmentE(fragment, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(end));
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom16DocumentFragmentE(fragment), before);
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Frag(children, start, end);
      }
      default: {
        const _Elem = self;
        const _tag = _Elem._0;
        const _props = _Elem._1;
        const _children$2 = _Elem._2;
        const _namespace_uri = _Elem._3;
        const rendered_tag = _tag === "RABBITA_CAPTURED_LINK" ? "a" : _tag;
        const document$2 = _M0FP319moonbit_2dcommunity7rabbita3dom8document();
        let element;
        if (_namespace_uri === undefined) {
          element = _M0MP319moonbit_2dcommunity7rabbita3dom8Document15create__element(document$2, rendered_tag);
        } else {
          const _Some = _namespace_uri;
          const _namespace_uri$2 = _Some;
          element = _M0MP319moonbit_2dcommunity7rabbita3dom8Document19create__element__ns(document$2, _namespace_uri$2, rendered_tag, undefined, undefined);
        }
        const props = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom13insert__props(element, _tag, _props, scheduler, captured_link_listener);
        const node$2 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element);
        const children$2 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom23is__html__void__element(_tag) ? new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array(new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE([], 0)) : _M0FP419moonbit_2dcommunity7rabbita8internal4vdom16insert__children(node$2, _children$2, scheduler, captured_link_listener);
        _M0FP419moonbit_2dcommunity7rabbita8internal4vdom37reapply__child__sensitive__properties(element, _tag, props.props);
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, node$2, before);
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem(_tag, props, children$2, _namespace_uri, element);
      }
    }
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom16insert__children(node, children, scheduler, captured_link_listener) {
    switch (children.$tag) {
      case 2: {
        const _RawHtml = children;
        const _html = _RawHtml._0;
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement16set__inner__htmlGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget11to__elementGRP319moonbit_2dcommunity7rabbita3dom4NodeE(node)), _html);
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE7RawHtml(_html);
      }
      case 0: {
        const _Array = children;
        const _children = _Array._0;
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_children.len);
        const _p$3 = _children.len;
        const _p$4 = _children.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$5 = _tmp$2;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            const _p$7 = _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(_p$6, scheduler, captured_link_listener, node, _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE());
            _p$2.buf[_p$5] = _p$7;
            _tmp$2 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array(_p$2);
      }
      default: {
        const _Map = children;
        const _children$2 = _Map._0;
        const _bind$3 = [];
        const mounted = _M0MPB3Map3MapGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(new _M0TPB9ArrayViewGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(_bind$3, 0, 0), undefined);
        const _it = _M0MPB3Map5iter2GssE(_children$2);
        while (true) {
          const _bind$4 = _M0MPB5Iter24nextGssE(_it);
          if (_bind$4 === undefined) {
            break;
          } else {
            const _Some = _bind$4;
            const _x = _Some;
            const _key = _x._0;
            const _child = _x._1;
            _M0MPB3Map3setGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(mounted, _key, _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(_child, scheduler, captured_link_listener, node, _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE()));
            continue;
          }
        }
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE3Map(mounted);
      }
    }
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom8nullableGsE(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable12from__optionGsE(value);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom8nullableGRP319moonbit_2dcommunity7rabbita3dom4NodeE(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js8Nullable12from__optionGRP319moonbit_2dcommunity7rabbita3dom4NodeE(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom4NodeE4Some(value));
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode5start(self) {
    let _tmp$2 = self;
    _L: while (true) {
      const self$2 = _tmp$2;
      switch (self$2.$tag) {
        case 0: {
          const _Elem = self$2;
          const _element = _Elem._4;
          return _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_element);
        }
        case 1: {
          const _Text = self$2;
          const _text = _Text._1;
          return _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom4TextE(_text);
        }
        case 3: {
          const _Thunk = self$2;
          const _node = _Thunk._1;
          _tmp$2 = _node;
          continue _L;
        }
        default: {
          const _Frag = self$2;
          const _start = _Frag._1;
          return _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_start);
        }
      }
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode3end(self) {
    let _tmp$2 = self;
    _L: while (true) {
      const self$2 = _tmp$2;
      switch (self$2.$tag) {
        case 0: {
          const _Elem = self$2;
          const _element = _Elem._4;
          return _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_element);
        }
        case 1: {
          const _Text = self$2;
          const _text = _Text._1;
          return _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom4TextE(_text);
        }
        case 3: {
          const _Thunk = self$2;
          const _node = _Thunk._1;
          _tmp$2 = _node;
          continue _L;
        }
        default: {
          const _Frag = self$2;
          const _end = _Frag._2;
          return _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_end);
        }
      }
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode17needs__relocation(self, anchor) {
    const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode18get__next__siblingGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode3end(self)));
    const _bind$4 = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(anchor);
    if (_bind$3.$tag === 0) {
      if (_bind$4.$tag === 0) {
        return false;
      } else {
        return true;
      }
    } else {
      const _Some = _bind$3;
      const _actual = _Some._0;
      if (_bind$4.$tag === 1) {
        const _Some$2 = _bind$4;
        const _expected = _Some$2._0;
        return !_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14is__same__nodeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_actual, _expected);
      } else {
        return true;
      }
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode6remove(self, parent) {
    let _tmp$2 = self;
    _L: while (true) {
      const self$2 = _tmp$2;
      switch (self$2.$tag) {
        case 0: {
          const _Elem = self$2;
          const _element = _Elem._4;
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13remove__childGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_element));
          return;
        }
        case 1: {
          const _Text = self$2;
          const _text = _Text._1;
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13remove__childGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom4TextE(_text));
          return;
        }
        case 3: {
          const _Thunk = self$2;
          const _node = _Thunk._1;
          _tmp$2 = _node;
          continue _L;
        }
        default: {
          const _Frag = self$2;
          const _start = _Frag._1;
          const _end = _Frag._2;
          const start = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_start);
          const end = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_end);
          while (true) {
            const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode18get__next__siblingGRP319moonbit_2dcommunity7rabbita3dom4NodeE(start));
            if (_bind$3.$tag === 1) {
              const _Some = _bind$3;
              const _node$2 = _Some._0;
              if (!_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14is__same__nodeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_node$2, end)) {
                _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13remove__childGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, _node$2);
                continue;
              } else {
                break;
              }
            } else {
              break;
            }
          }
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13remove__childGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, start);
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode13remove__childGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, end);
          return;
        }
      }
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode8relocate(self, parent, before) {
    let _tmp$2 = self;
    _L: while (true) {
      const self$2 = _tmp$2;
      if (_M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode17needs__relocation(self$2, before)) {
        switch (self$2.$tag) {
          case 0: {
            const _Elem = self$2;
            const _element = _Elem._4;
            _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_element), before);
            return;
          }
          case 1: {
            const _Text = self$2;
            const _text = _Text._1;
            _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom4TextE(_text), before);
            return;
          }
          case 3: {
            const _Thunk = self$2;
            const _node = _Thunk._1;
            _tmp$2 = _node;
            continue _L;
          }
          default: {
            const _Frag = self$2;
            const _start = _Frag._1;
            const _end = _Frag._2;
            const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode17get__parent__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_start));
            if (_bind$3.$tag === 1) {
              const _Some = _bind$3;
              const _a = _Some._0;
              const _bind$4 = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode17get__parent__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_end));
              if (_bind$4.$tag === 1) {
                const _Some$2 = _bind$4;
                const _b = _Some$2._0;
                if (_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14is__same__nodeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_a, _b)) {
                } else {
                  $panic();
                }
              } else {
                $panic();
              }
            } else {
              $panic();
            }
            const start = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_start);
            const end = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_end);
            let anchor = before;
            while (true) {
              const _bind$4 = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable10to__optionGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode22get__previous__siblingGRP319moonbit_2dcommunity7rabbita3dom4NodeE(end));
              if (_bind$4.$tag === 1) {
                const _Some = _bind$4;
                const _node$2 = _Some._0;
                if (!_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14is__same__nodeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_node$2, start)) {
                  _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, _node$2, anchor);
                  anchor = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom8nullableGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_node$2);
                  continue;
                } else {
                  break;
                }
              } else {
                break;
              }
            }
            _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, start, anchor);
            _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode14insert__beforeGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent, end, before);
            return;
          }
        }
      } else {
        return;
      }
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom8Children3mapGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(self, f) {
    switch (self.$tag) {
      case 0: {
        const _Array = self;
        const _children = _Array._0;
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_children.len);
        const _p$3 = _children.len;
        const _p$4 = _children.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$5 = _tmp$2;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            const _p$7 = f(_p$6);
            _p$2.buf[_p$5] = _p$7;
            _tmp$2 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array(_p$2);
      }
      case 1: {
        const _Map = self;
        const _children$2 = _Map._0;
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE3Map(_M0MPB3Map3mapGsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(_children$2, (_discard_, child) => f(child)));
      }
      default: {
        const _RawHtml = self;
        const _html = _RawHtml._0;
        return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE7RawHtml(_html);
      }
    }
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11diff__props(old, new$$, scheduler, parent) {
    const slots = old.slots;
    const _it = _M0MPB3Map5iter2GssE(slots);
    while (true) {
      const _bind$3 = _M0MPB5Iter24nextGssE(_it);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _event = _x._0;
        const _slot = _x._1;
        if (!_M0MPB3Map8containsGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(new$$.handlers, _event)) {
          _slot.val = (_discard_, _discard_$2) => {
          };
        }
        continue;
      }
    }
    const _it$2 = _M0MPB3Map5iter2GssE(new$$.handlers);
    while (true) {
      const _bind$3 = _M0MPB5Iter24nextGssE(_it$2);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _event = _x._0;
        const _handler = _x._1;
        const _bind$4 = _M0MPB3Map3getGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(slots, _event);
        if (_bind$4 === undefined) {
          const slot = _M0MPC13ref3Ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(_handler);
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget20add__event__listenerGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent, _event, (event) => {
            _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11dom__events.val = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11dom__events.val + 1 | 0;
            const _func = slot.val;
            _func(event, scheduler);
          });
          _M0MPB3Map3setGsRPC13ref3RefGWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(slots, _event, slot);
        } else {
          const _Some$2 = _bind$4;
          const _slot = _Some$2;
          _slot.val = _handler;
        }
        continue;
      }
    }
    const _it$3 = _M0MPB3Map5iter2GssE(old.props.attrs);
    while (true) {
      const _bind$3 = _M0MPB5Iter24nextGssE(_it$3);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _key = _x._0;
        if (!_M0MPB3Map8containsGssE(new$$.attrs, _key)) {
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement17remove__attributeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent, _key);
        }
        continue;
      }
    }
    const _it$4 = _M0MPB3Map5iter2GssE(new$$.attrs);
    while (true) {
      const _bind$3 = _M0MPB5Iter24nextGssE(_it$4);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _key = _x._0;
        const _value2 = _x._1;
        const _bind$4 = _M0MPB3Map3getGssE(old.props.attrs, _key);
        if (_bind$4 === undefined) {
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement14set__attributeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent, _key, _value2);
        } else {
          const _Some$2 = _bind$4;
          const _value1 = _Some$2;
          if (!(_value1 === _value2)) {
            _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement14set__attributeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent, _key, _value2);
          }
        }
        continue;
      }
    }
    const _it$5 = _M0MPB3Map5iter2GssE(old.props.props);
    while (true) {
      const _bind$3 = _M0MPB5Iter24nextGssE(_it$5);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _key = _x._0;
        const _value = _x._1;
        if (!_M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(new$$.props, _key)) {
          let reset;
          if (_value.$tag === 3) {
            reset = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom8nullableGsE("");
          } else {
            reset = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGsE();
          }
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement13set__propertyGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent, _key, reset);
        }
        continue;
      }
    }
    const _it$6 = _M0MPB3Map5iter2GssE(new$$.props);
    while (true) {
      const _bind$3 = _M0MPB5Iter24nextGssE(_it$6);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _key = _x._0;
        const _value2 = _x._1;
        const _bind$4 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(old.props.props, _key);
        if (_bind$4 === undefined) {
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement13set__propertyGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent, _key, _M0FP419moonbit_2dcommunity7rabbita8internal4vdom22variant__to__js__value(_value2));
        } else {
          const _Some$2 = _bind$4;
          const _value1 = _Some$2;
          if (_M0IP016_24default__implPB2Eq10not__equalGRP319moonbit_2dcommunity7rabbita7variant7VariantE(_value1, _value2)) {
            _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement13set__propertyGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent, _key, _M0FP419moonbit_2dcommunity7rabbita8internal4vdom22variant__to__js__value(_value2));
          }
        }
        continue;
      }
    }
    const _bind$3 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget17to__html__elementGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent);
    let stylesheet;
    if (_bind$3.$tag === 1) {
      const _Some = _bind$3;
      const _html = _Some._0;
      stylesheet = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsHtmlElement10get__styleGRP319moonbit_2dcommunity7rabbita3dom11HTMLElementE(_html);
    } else {
      const _bind$4 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget16to__svg__elementGRP319moonbit_2dcommunity7rabbita3dom7ElementE(parent);
      if (_bind$4.$tag === 1) {
        const _Some = _bind$4;
        const _svg = _Some._0;
        stylesheet = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsSVGElement10get__styleGRP319moonbit_2dcommunity7rabbita3dom10SVGElementE(_svg);
      } else {
        stylesheet = $panic();
      }
    }
    const _it$7 = _M0MPB3Map5iter2GssE(old.props.styles);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it$7);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _key = _x._0;
        if (!_M0MPB3Map8containsGssE(new$$.styles, _key)) {
          _M0MP319moonbit_2dcommunity7rabbita3dom19CSSStyleDeclaration16remove__property(stylesheet, _key);
        }
        continue;
      }
    }
    const _it$8 = _M0MPB3Map5iter2GssE(new$$.styles);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it$8);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _key = _x._0;
        const _value2 = _x._1;
        const _bind$5 = _M0MPB3Map3getGssE(old.props.styles, _key);
        if (_bind$5 === undefined) {
          _M0MP319moonbit_2dcommunity7rabbita3dom19CSSStyleDeclaration13set__property(stylesheet, _key, _value2);
        } else {
          const _Some$2 = _bind$5;
          const _value1 = _Some$2;
          if (!(_value1 === _value2)) {
            _M0MP319moonbit_2dcommunity7rabbita3dom19CSSStyleDeclaration13set__property(stylesheet, _key, _value2);
          }
        }
        continue;
      }
    }
    return new _M0TP419moonbit_2dcommunity7rabbita8internal4vdom6IProps(new$$, slots);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom14diff__children(old, new$$, scheduler, captured_link_listener, parent, anchor) {
    _L: {
      let new$2;
      _L$2: {
        switch (old.$tag) {
          case 0: {
            const _Array = old;
            const _old = _Array._0;
            switch (new$$.$tag) {
              case 0: {
                const _Array$2 = new$$;
                const _new = _Array$2._0;
                const old_length = _old.len;
                const new_length = _new.len;
                let before = anchor;
                const acc = new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE([], 0);
                let length;
                if (old_length > new_length) {
                  let _tmp$2 = old_length - 1 | 0;
                  let _tmp$3 = old_length > new_length;
                  while (true) {
                    const index = _tmp$2;
                    const _more = _tmp$3;
                    if (_more) {
                      if (index < 0 || index >= _old.len) {
                        $panic();
                      }
                      _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode6remove(_old.buf[index], parent);
                      _tmp$2 = index - 1 | 0;
                      _tmp$3 = index > new_length;
                      continue;
                    } else {
                      break;
                    }
                  }
                  length = new_length;
                } else {
                  let _tmp$2 = new_length - 1 | 0;
                  let _tmp$3 = new_length > old_length;
                  while (true) {
                    const index = _tmp$2;
                    const _more = _tmp$3;
                    if (_more) {
                      if (index < 0 || index >= _new.len) {
                        $panic();
                      }
                      const node = _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(_new.buf[index], scheduler, captured_link_listener, parent, before);
                      _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(acc, node);
                      before = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom8nullableGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode5start(node));
                      _tmp$2 = index - 1 | 0;
                      _tmp$3 = index > old_length;
                      continue;
                    } else {
                      break;
                    }
                  }
                  length = old_length;
                }
                let _tmp$2 = length - 1 | 0;
                let _tmp$3 = length > 0;
                while (true) {
                  const index = _tmp$2;
                  const _more = _tmp$3;
                  if (_more) {
                    if (index < 0 || index >= _old.len) {
                      $panic();
                    }
                    const _tmp$4 = _old.buf[index];
                    if (index < 0 || index >= _new.len) {
                      $panic();
                    }
                    const node = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom10diff__node(_tmp$4, _new.buf[index], scheduler, captured_link_listener, parent, before);
                    _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(acc, node);
                    before = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom8nullableGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode5start(node));
                    _tmp$2 = index - 1 | 0;
                    _tmp$3 = index > 0;
                    continue;
                  } else {
                    break;
                  }
                }
                return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array(_M0MPC15array5Array3revGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(acc));
              }
              case 2: {
                const _RawHtml = new$$;
                const _new$2 = _RawHtml._0;
                new$2 = _new$2;
                break _L$2;
              }
              default: {
                break _L;
              }
            }
          }
          case 1: {
            const _Map = old;
            const _old$2 = _Map._0;
            switch (new$$.$tag) {
              case 1: {
                const _Map$2 = new$$;
                const _new$3 = _Map$2._0;
                const _it = _M0MPB3Map5iter2GssE(_old$2);
                while (true) {
                  const _bind$3 = _M0MPB5Iter24nextGssE(_it);
                  if (_bind$3 === undefined) {
                    break;
                  } else {
                    const _Some = _bind$3;
                    const _x = _Some;
                    const _key = _x._0;
                    const _node = _x._1;
                    if (!_M0MPB3Map8containsGsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(_new$3, _key)) {
                      _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode6remove(_node, parent);
                    }
                    continue;
                  }
                }
                const order = _M0MPB3Map9to__arrayGsRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(_new$3);
                let before$2 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE();
                const reversed = new _M0TPB5ArrayGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE([], 0);
                const _bind$3 = order.len;
                let _tmp$4 = _bind$3 - 1 | 0;
                let _tmp$5 = _bind$3 > 0;
                while (true) {
                  const index = _tmp$4;
                  const _more = _tmp$5;
                  if (_more) {
                    if (index < 0 || index >= order.len) {
                      $panic();
                    }
                    const _bind$4 = order.buf[index];
                    const _key = _bind$4._0;
                    const _vnode = _bind$4._1;
                    const _bind$5 = _M0MPB3Map3getGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(_old$2, _key);
                    let node;
                    if (_bind$5 === undefined) {
                      node = _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(_vnode, scheduler, captured_link_listener, parent, before$2);
                    } else {
                      const _Some = _bind$5;
                      const _node = _Some;
                      const node$2 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom10diff__node(_node, _vnode, scheduler, captured_link_listener, parent, before$2);
                      _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode8relocate(node$2, parent, before$2);
                      node = node$2;
                    }
                    _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(reversed, { _0: _key, _1: node });
                    before$2 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom8nullableGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode5start(node));
                    _tmp$4 = index - 1 | 0;
                    _tmp$5 = index > 0;
                    continue;
                  } else {
                    break;
                  }
                }
                return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE3Map(_M0MPB3Map3MapGsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(new _M0TPB9ArrayViewGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(reversed.buf, 0, reversed.len), undefined));
              }
              case 2: {
                const _RawHtml$2 = new$$;
                const _new$4 = _RawHtml$2._0;
                new$2 = _new$4;
                break _L$2;
              }
              default: {
                break _L;
              }
            }
          }
          default: {
            const _RawHtml$3 = old;
            const _old$3 = _RawHtml$3._0;
            if (new$$.$tag === 2) {
              const _RawHtml$4 = new$$;
              const _new$5 = _RawHtml$4._0;
              if (!(_old$3 === _new$5)) {
                _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement16set__inner__htmlGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget11to__elementGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent)), _new$5);
              }
              return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE7RawHtml(_new$5);
            } else {
              break _L;
            }
          }
        }
      }
      _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement16set__inner__htmlGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget11to__elementGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent)), new$2);
      return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE7RawHtml(new$2);
    }
    _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement16set__inner__htmlGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget11to__elementGRP319moonbit_2dcommunity7rabbita3dom4NodeE(parent)), "");
    return _M0MP419moonbit_2dcommunity7rabbita8internal4vdom8Children3mapGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE(new$$, (child) => _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(child, scheduler, captured_link_listener, parent, _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE()));
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom10diff__node(old, new$$, scheduler, captured_link_listener, parent, anchor) {
    _L: {
      switch (old.$tag) {
        case 0: {
          const _Elem = old;
          const _tag1 = _Elem._0;
          const _props1 = _Elem._1;
          const _children1 = _Elem._2;
          const _ns1 = _Elem._3;
          const _element = _Elem._4;
          if (new$$.$tag === 0) {
            const _Elem$2 = new$$;
            const _tag2 = _Elem$2._0;
            const _props2 = _Elem$2._1;
            const _children2 = _Elem$2._2;
            const _ns2 = _Elem$2._3;
            if (!(_tag1 === _tag2) || _M0IP016_24default__implPB2Eq10not__equalGOsE(_ns1, _ns2)) {
              _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode6remove(old, parent);
              return _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(new$$, scheduler, captured_link_listener, parent, anchor);
            } else {
              const props = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11diff__props(_props1, _props2, scheduler, _element);
              const children = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom14diff__children(_children1, _children2, scheduler, captured_link_listener, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_element), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE());
              _M0FP419moonbit_2dcommunity7rabbita8internal4vdom37reapply__child__sensitive__properties(_element, _tag2, props.props);
              return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem(_tag2, props, children, _ns2, _element);
            }
          } else {
            break _L;
          }
        }
        case 1: {
          const _Text = old;
          const _text1 = _Text._0;
          const _text_node = _Text._1;
          if (new$$.$tag === 1) {
            const _Text$2 = new$$;
            const _text2 = _Text$2._0;
            if (!(_text1 === _text2)) {
              _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode16set__node__valueGRP319moonbit_2dcommunity7rabbita3dom4TextE(_text_node, _M0MP319moonbit_2dcommunity7rabbita2js8Nullable12from__optionGsE(_text2));
            }
            return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Text(_text2, _text_node);
          } else {
            break _L;
          }
        }
        case 2: {
          const _Frag = old;
          const _children1$2 = _Frag._0;
          const _start = _Frag._1;
          const _end = _Frag._2;
          if (new$$.$tag === 2) {
            const _Frag$2 = new$$;
            const _children2 = _Frag$2._0;
            const children = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom14diff__children(new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array(_children1$2), new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE5Array(_children2), scheduler, captured_link_listener, parent, _M0FP419moonbit_2dcommunity7rabbita8internal4vdom8nullableGRP319moonbit_2dcommunity7rabbita3dom4NodeE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7CommentE(_end)));
            if (children.$tag === 0) {
              const _Array = children;
              const _children = _Array._0;
              return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Frag(_children, _start, _end);
            } else {
              return $panic();
            }
          } else {
            break _L;
          }
        }
        default: {
          const _Thunk = old;
          const _hash1 = _Thunk._0;
          const _node = _Thunk._1;
          if (new$$.$tag === 3) {
            const _Thunk$2 = new$$;
            const _hash2 = _Thunk$2._0;
            const _render = _Thunk$2._1;
            if (_hash1 === _hash2) {
              return _Thunk;
            } else {
              const vnode = _render();
              const node = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom10diff__node(_node, vnode, scheduler, captured_link_listener, parent, anchor);
              return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode5Thunk(_hash2, node);
            }
          } else {
            break _L;
          }
        }
      }
    }
    _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5INode6remove(old, parent);
    return _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(new$$, scheduler, captured_link_listener, parent, anchor);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom14diff__document(old, new$$, scheduler, container, captured_link_listener) {
    _L: {
      if (container.$tag === 0) {
        if (old.$tag === 0) {
          const _Elem = old;
          const _x = _Elem._0;
          if (_x === "html") {
            const _old_props = _Elem._1;
            const _x$2 = _Elem._2;
            if (_x$2.$tag === 0) {
              const _Array = _x$2;
              const _x$3 = _Array._0;
              if (_x$3.len === 2) {
                const _x$4 = _x$3.buf[0];
                if (_x$4.$tag === 0) {
                  const _Elem$2 = _x$4;
                  const _x$5 = _Elem$2._0;
                  if (_x$5 === "head") {
                    const _old_head_props = _Elem$2._1;
                    const _old_head_children = _Elem$2._2;
                    const _head_element = _Elem$2._4;
                    const _x$6 = _x$3.buf[1];
                    if (_x$6.$tag === 0) {
                      const _Elem$3 = _x$6;
                      const _x$7 = _Elem$3._0;
                      if (_x$7 === "body") {
                        const _old_body_props = _Elem$3._1;
                        const _old_body_children = _Elem$3._2;
                        const _body_element = _Elem$3._4;
                        const _html_element = _Elem._4;
                        const _x$8 = _Elem._3;
                        if (_x$8 === undefined) {
                          if (new$$.$tag === 0) {
                            const _Elem$4 = new$$;
                            const _x$9 = _Elem$4._0;
                            if (_x$9 === "html") {
                              const _new_props = _Elem$4._1;
                              const _x$10 = _Elem$4._2;
                              if (_x$10.$tag === 0) {
                                const _Array$2 = _x$10;
                                const _x$11 = _Array$2._0;
                                if (_x$11.len === 2) {
                                  const _x$12 = _x$11.buf[0];
                                  if (_x$12.$tag === 0) {
                                    const _Elem$5 = _x$12;
                                    const _x$13 = _Elem$5._0;
                                    if (_x$13 === "head") {
                                      const _new_head_props = _Elem$5._1;
                                      const _new_head_children = _Elem$5._2;
                                      const _x$14 = _x$11.buf[1];
                                      if (_x$14.$tag === 0) {
                                        const _Elem$6 = _x$14;
                                        const _x$15 = _Elem$6._0;
                                        if (_x$15 === "body") {
                                          const _new_body_props = _Elem$6._1;
                                          const _new_body_children = _Elem$6._2;
                                          const _x$16 = _Elem$4._3;
                                          if (_x$16 === undefined) {
                                            const props = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11diff__props(_old_props, _new_props, scheduler, _html_element);
                                            const props$2 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11diff__props(_old_head_props, _new_head_props, scheduler, _head_element);
                                            const children = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom14diff__children(_old_head_children, _new_head_children, scheduler, captured_link_listener, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_head_element), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE());
                                            const head = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem("head", props$2, children, undefined, _head_element);
                                            const props$3 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11diff__props(_old_body_props, _new_body_props, scheduler, _body_element);
                                            const children$2 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom14diff__children(_old_body_children, _new_body_children, scheduler, captured_link_listener, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_body_element), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE());
                                            const body = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem("body", props$3, children$2, undefined, _body_element);
                                            return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem("html", props, new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array(new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE([head, body], 2)), undefined, _html_element);
                                          } else {
                                            break _L;
                                          }
                                        } else {
                                          break _L;
                                        }
                                      } else {
                                        break _L;
                                      }
                                    } else {
                                      break _L;
                                    }
                                  } else {
                                    break _L;
                                  }
                                } else {
                                  break _L;
                                }
                              } else {
                                break _L;
                              }
                            } else {
                              break _L;
                            }
                          } else {
                            break _L;
                          }
                        } else {
                          break _L;
                        }
                      } else {
                        break _L;
                      }
                    } else {
                      break _L;
                    }
                  } else {
                    break _L;
                  }
                } else {
                  break _L;
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      } else {
        const _Some = container;
        const _container = _Some._0;
        return _M0FP419moonbit_2dcommunity7rabbita8internal4vdom10diff__node(old, new$$, scheduler, captured_link_listener, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_container), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE());
      }
    }
    return $panic();
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom4VDom6update(self, root, scheduler) {
    self.inode = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom14diff__document(self.inode, root, scheduler, self.target_element, self.captured_link_listener);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal4vdom29new__captured__link__listener(scheduler) {
    return (event) => {
      _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11dom__events.val = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11dom__events.val + 1 | 0;
      const _bind$3 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent16to__mouse__eventGRP319moonbit_2dcommunity7rabbita3dom5EventE(event);
      if (_bind$3.$tag === 1) {
        const _Some = _bind$3;
        const _mouse_event = _Some._0;
        if (!(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__meta__keyGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(_mouse_event) || _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__ctrl__keyGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(_mouse_event))) {
          _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent16prevent__defaultGRP319moonbit_2dcommunity7rabbita3dom5EventE(event);
          const href = _M0MP319moonbit_2dcommunity7rabbita2js8Optional6unwrapGsE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement13get__propertyGRP319moonbit_2dcommunity7rabbita3dom7ElementE(_M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget11to__elementGRP319moonbit_2dcommunity7rabbita3dom11EventTargetE(_M0MP319moonbit_2dcommunity7rabbita2js8Nullable6unwrapGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent15current__targetGRP319moonbit_2dcommunity7rabbita3dom5EventE(event)))), "href"));
          scheduler.method_table.method_0(scheduler.self, scheduler.method_table.method_6(scheduler.self, href));
          return;
        } else {
          return;
        }
      } else {
        return;
      }
    };
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal4vdom4VDom10initialize(vnode, scheduler, target_element_id) {
    const captured_link_listener = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom29new__captured__link__listener(scheduler);
    _L: {
      if (target_element_id === undefined) {
        switch (vnode.$tag) {
          case 0: {
            const _Elem = vnode;
            const _x = _Elem._0;
            if (_x === "html") {
              const _props = _Elem._1;
              const _x$2 = _Elem._2;
              if (_x$2.$tag === 0) {
                const _Array = _x$2;
                const _x$3 = _Array._0;
                if (_x$3.len === 2) {
                  const _x$4 = _x$3.buf[0];
                  if (_x$4.$tag === 0) {
                    const _Elem$2 = _x$4;
                    const _x$5 = _Elem$2._0;
                    if (_x$5 === "head") {
                      const _head_props = _Elem$2._1;
                      const _head_children = _Elem$2._2;
                      const _x$6 = _x$3.buf[1];
                      if (_x$6.$tag === 0) {
                        const _Elem$3 = _x$6;
                        const _x$7 = _Elem$3._0;
                        if (_x$7 === "body") {
                          const _body_props = _Elem$3._1;
                          const _body_children = _Elem$3._2;
                          const _x$8 = _Elem._3;
                          if (_x$8 === undefined) {
                            const element = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement11as__elementGRP319moonbit_2dcommunity7rabbita3dom11HTMLElementE(_M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0MP319moonbit_2dcommunity7rabbita3dom8Document9get__head(_M0FP319moonbit_2dcommunity7rabbita3dom8document())));
                            const props = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom13insert__props(element, "head", _head_props, scheduler, captured_link_listener);
                            const children = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom16insert__children(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element), _head_children, scheduler, captured_link_listener);
                            const head = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem("head", props, children, undefined, element);
                            const element$2 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement11as__elementGRP319moonbit_2dcommunity7rabbita3dom11HTMLElementE(_M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0MP319moonbit_2dcommunity7rabbita3dom8Document9get__body(_M0FP319moonbit_2dcommunity7rabbita3dom8document())));
                            const props$2 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom13insert__props(element$2, "body", _body_props, scheduler, captured_link_listener);
                            const children$2 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom16insert__children(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element$2), _body_children, scheduler, captured_link_listener);
                            const body = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem("body", props$2, children$2, undefined, element$2);
                            const html = _M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0MP319moonbit_2dcommunity7rabbita3dom8Document22get__document__element(_M0FP319moonbit_2dcommunity7rabbita3dom8document()));
                            const props$3 = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom13insert__props(html, "html", _props, scheduler, captured_link_listener);
                            const inode = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5INode4Elem("html", props$3, new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE5Array(new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeE([head, body], 2)), undefined, html);
                            const _bind$3 = _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom7ElementE4None__;
                            return new _M0TP419moonbit_2dcommunity7rabbita8internal4vdom4VDom(inode, _bind$3, captured_link_listener);
                          } else {
                            break _L;
                          }
                        } else {
                          break _L;
                        }
                      } else {
                        break _L;
                      }
                    } else {
                      break _L;
                    }
                  } else {
                    break _L;
                  }
                } else {
                  break _L;
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          case 1: {
            break _L;
          }
          case 2: {
            break _L;
          }
          default: {
            break _L;
          }
        }
      } else {
        const _Some = target_element_id;
        const _id = _Some;
        const container = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable6unwrapGRP319moonbit_2dcommunity7rabbita3dom13KeyboardEventE(_M0MP319moonbit_2dcommunity7rabbita3dom8Document20get__element__by__id(_M0FP319moonbit_2dcommunity7rabbita3dom8document(), _id));
        _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement16set__inner__htmlGRP319moonbit_2dcommunity7rabbita3dom7ElementE(container, "");
        const inode = _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode6insert(vnode, scheduler, captured_link_listener, _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom6IsNode8as__nodeGRP319moonbit_2dcommunity7rabbita3dom7ElementE(container), _M0FP419moonbit_2dcommunity7rabbita8internal4vdom4nullGRP319moonbit_2dcommunity7rabbita3dom4NodeE());
        const _bind$3 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita3dom7ElementE4Some(container);
        return new _M0TP419moonbit_2dcommunity7rabbita8internal4vdom4VDom(inode, _bind$3, captured_link_listener);
      }
    }
    return $panic();
  }
  function _M0IP319moonbit_2dcommunity7rabbita4html4HtmlPB2Eq5equal(_x_2134, _x_2135) {
    return _x_2134 === _x_2135;
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(self, key, value) {
    _M0MPB3Map3setGssE(self.attrs, key, value);
    return self;
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, attrs) {
    if (style.len > 0) {
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "style", _M0MPC15array5Array4joinGsE(style, _M0FP319moonbit_2dcommunity7rabbita4html11push__styleN6recordS3352));
      return;
    } else {
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html8push__id(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "id", _v);
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11push__class(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "class", _v);
      return;
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs7handler(self, key, value) {
    const _bind$3 = _M0MPB3Map3getGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self.handlers, key);
    if (_bind$3 === undefined) {
      _M0MPB3Map3setGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self.handlers, key, value);
    } else {
      const _Some = _bind$3;
      const _previous = _Some;
      _M0MPB3Map3setGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(self.handlers, key, (event, scheduler) => {
        _previous(event, scheduler);
        value(event, scheduler);
      });
    }
    return self;
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs16on__mouse__event(self, event, msg) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs7handler(self, event, (event$2, scheduler) => {
      const _bind$3 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent16to__mouse__eventGRP319moonbit_2dcommunity7rabbita3dom5EventE(event$2);
      if (_bind$3.$tag === 1) {
        const _Some = _bind$3;
        const _mouse = _Some._0;
        scheduler.method_table.method_0(scheduler.self, msg(_mouse));
        return;
      } else {
        return;
      }
    });
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9on__click(self, msg) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs16on__mouse__event(self, "click", msg);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11push__click(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9on__click(attrs, (_discard_) => _v);
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html16mouse__from__dom(event) {
    return _M0MP319moonbit_2dcommunity7rabbita6common5Mouse3new(new _M0TP319moonbit_2dcommunity7rabbita6common3Pos(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__screen__xGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(event), _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__screen__yGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(event)), new _M0TP319moonbit_2dcommunity7rabbita6common3Pos(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__offset__xGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(event), _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__offset__yGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(event)), new _M0TP319moonbit_2dcommunity7rabbita6common3Pos(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__client__xGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(event), _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom12IsMouseEvent14get__client__yGRP319moonbit_2dcommunity7rabbita3dom10MouseEventE(event)));
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html19keyboard__from__dom(event) {
    return _M0MP319moonbit_2dcommunity7rabbita6common8Keyboard3new(_M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent3key(event), _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent4code(event), _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent8alt__key(event), _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent9ctrl__key(event), _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent10shift__key(event), _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent9meta__key(event), _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent13is__composing(event), _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent6repeat(event), _M0MP319moonbit_2dcommunity7rabbita3dom13KeyboardEvent8location(event));
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html17scroll__from__dom(element) {
    return _M0MP319moonbit_2dcommunity7rabbita6common6Scroll3new(new _M0TP319moonbit_2dcommunity7rabbita6common3Pos(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement17get__scroll__leftGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element), _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement16get__scroll__topGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element)), _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement18get__scroll__widthGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element), _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom9IsElement19get__scroll__heightGRP319moonbit_2dcommunity7rabbita3dom7ElementE(element));
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs13on__mousedown(self, msg) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs16on__mouse__event(self, "mousedown", msg);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html15push__mousedown(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs13on__mousedown(attrs, (event) => {
        const _func = _v;
        return _func(_M0FP319moonbit_2dcommunity7rabbita4html16mouse__from__dom(event));
      });
      return;
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs11on__mouseup(self, msg) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs16on__mouse__event(self, "mouseup", msg);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html13push__mouseup(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs11on__mouseup(attrs, (event) => {
        const _func = _v;
        return _func(_M0FP319moonbit_2dcommunity7rabbita4html16mouse__from__dom(event));
      });
      return;
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs10on__scroll(self, msg) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs7handler(self, "scroll", (event, scheduler) => {
      scheduler.method_table.method_0(scheduler.self, msg(_M0FP319moonbit_2dcommunity7rabbita4html28scroll__event__as__ui__event(event)));
    });
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html12push__scroll(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs10on__scroll(attrs, (event) => {
        const element = _M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom13IsEventTarget11to__elementGRP319moonbit_2dcommunity7rabbita3dom11EventTargetE(_M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent6targetGRP319moonbit_2dcommunity7rabbita3dom7UIEventE(event)));
        const _func = _v;
        return _func(_M0FP319moonbit_2dcommunity7rabbita4html17scroll__from__dom(element));
      });
      return;
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs19on__keyboard__event(self, event, msg) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs7handler(self, event, (event$2, scheduler) => {
      const _bind$3 = _M0IP016_24default__implP319moonbit_2dcommunity7rabbita3dom7IsEvent19to__keyboard__eventGRP319moonbit_2dcommunity7rabbita3dom5EventE(event$2);
      if (_bind$3.$tag === 1) {
        const _Some = _bind$3;
        const _keyboard = _Some._0;
        scheduler.method_table.method_0(scheduler.self, msg(_keyboard));
        return;
      } else {
        return;
      }
    });
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs11on__keydown(self, msg) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs19on__keyboard__event(self, "keydown", msg);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html13push__keydown(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs11on__keydown(attrs, (event) => {
        const _func = _v;
        return _func(_M0FP319moonbit_2dcommunity7rabbita4html19keyboard__from__dom(event));
      });
      return;
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9on__keyup(self, msg) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs19on__keyboard__event(self, "keyup", msg);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11push__keyup(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9on__keyup(attrs, (event) => {
        const _func = _v;
        return _func(_M0FP319moonbit_2dcommunity7rabbita4html19keyboard__from__dom(event));
      });
      return;
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs8property(self, key, value) {
    _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(self.props, key, value);
    return self;
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10push__open(value, attrs) {
    if (value === -1) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs8property(attrs, "open", new _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant7Boolean(_v));
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14push__reversed(value, attrs) {
    if (value === -1) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "reversed", _v ? "true" : "false");
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11push__start(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "start", _M0MPC13int3Int18to__string_2einner(_v, 10));
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html22push__value__attr__int(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "value", _M0MPC13int3Int18to__string_2einner(_v, 10));
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html25push__value__attr__string(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "value", _v);
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11push__title(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "title", _v);
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10push__name(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "name", _v);
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14push__disabled(value, attrs) {
    if (value === -1) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs8property(attrs, "disabled", new _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant7Boolean(_v));
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(value, attrs) {
    if (value === -1) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs8property(attrs, "hidden", new _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant7Boolean(_v));
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html9push__rel(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "rel", _v);
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14push__download(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "download", _v);
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10push__type(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "type", _v);
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html15push__autofocus(value, attrs) {
    if (value === -1) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs8property(attrs, "autofocus", new _M0DTP319moonbit_2dcommunity7rabbita7variant7Variant7Boolean(_v));
      return;
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10push__cite(value, attrs) {
    if (value === undefined) {
      return;
    } else {
      const _Some = value;
      const _v = _Some;
      _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(attrs, "cite", _v);
      return;
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs5build() {
    const _bind$3 = [];
    const _tmp$2 = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$3, 0, 0), undefined);
    const _bind$4 = [];
    const _tmp$3 = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita7variant7VariantEE(_bind$4, 0, 0), undefined);
    const _bind$5 = [];
    const _tmp$4 = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$5, 0, 0), undefined);
    const _bind$6 = [];
    return _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5Props3new(_tmp$2, _tmp$3, _tmp$4, _M0MPB3Map3MapGsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuE(new _M0TPB9ArrayViewGUsWRP319moonbit_2dcommunity7rabbita3dom5EventRP319moonbit_2dcommunity7rabbita3cmd9SchedulerEuEE(_bind$6, 0, 0), undefined));
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs4copy(self) {
    return _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5Props4copy(self);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRP319moonbit_2dcommunity7rabbita4html4HtmlE(attrs, children) {
    let attrs$2;
    if (attrs === undefined) {
      attrs$2 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs5build();
    } else {
      const _Some = attrs;
      const _a = _Some;
      attrs$2 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs4copy(_a);
    }
    let children$2;
    _L: {
      _L$2: {
        const _bind$3 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(attrs$2.props, "innerHTML");
        if (_bind$3 === undefined) {
          break _L$2;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          if (_x.$tag === 3) {
            const _String = _x;
            const _raw_html = _String._0;
            _M0MPB3Map6removeGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(attrs$2.props, "innerHTML");
            children$2 = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE7RawHtml(_raw_html);
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      children$2 = _M0IP319moonbit_2dcommunity7rabbita4html4HtmlP319moonbit_2dcommunity7rabbita4html10IsChildren12to__children(children);
    }
    return { _0: attrs$2, _1: children$2 };
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children) {
    let attrs$2;
    if (attrs === undefined) {
      attrs$2 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs5build();
    } else {
      const _Some = attrs;
      const _a = _Some;
      attrs$2 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs4copy(_a);
    }
    let children$2;
    _L: {
      _L$2: {
        const _bind$3 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(attrs$2.props, "innerHTML");
        if (_bind$3 === undefined) {
          break _L$2;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          if (_x.$tag === 3) {
            const _String = _x;
            const _raw_html = _String._0;
            _M0MPB3Map6removeGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(attrs$2.props, "innerHTML");
            children$2 = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE7RawHtml(_raw_html);
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      children$2 = _M0IPC16string6StringP319moonbit_2dcommunity7rabbita4html10IsChildren12to__children(children);
    }
    return { _0: attrs$2, _1: children$2 };
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children) {
    let attrs$2;
    if (attrs === undefined) {
      attrs$2 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs5build();
    } else {
      const _Some = attrs;
      const _a = _Some;
      attrs$2 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs4copy(_a);
    }
    let children$2;
    _L: {
      _L$2: {
        const _bind$3 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(attrs$2.props, "innerHTML");
        if (_bind$3 === undefined) {
          break _L$2;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          if (_x.$tag === 3) {
            const _String = _x;
            const _raw_html = _String._0;
            _M0MPB3Map6removeGsRP319moonbit_2dcommunity7rabbita7variant7VariantE(attrs$2.props, "innerHTML");
            children$2 = new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE7RawHtml(_raw_html);
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      children$2 = _M0IPC15array5ArrayP319moonbit_2dcommunity7rabbita4html10IsChildren12to__children(children);
    }
    return { _0: attrs$2, _1: children$2 };
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14button_2einnerGsE(style, id, class$$, title, hidden, type_, disabled, name, value, autofocus, on_click, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html10push__type(type_, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html14push__disabled(disabled, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html10push__name(name, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html25push__value__attr__string(value, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html15push__autofocus(autofocus, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__click(on_click, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "button";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14button_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, type_, disabled, name, value, autofocus, on_click, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html10push__type(type_, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html14push__disabled(disabled, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html10push__name(name, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html25push__value__attr__string(value, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html15push__autofocus(autofocus, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__click(on_click, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "button";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html6buttonGsE(style$46$opt, id, class$$, title, hidden, type_, disabled, name, value, autofocus, on_click, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html14button_2einnerGsE(style, id, class$$, title, hidden, type_, disabled, name, value, autofocus, on_click, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html6buttonGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, type_, disabled, name, value, autofocus, on_click, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html14button_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, type_, disabled, name, value, autofocus, on_click, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10h1_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, cite, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html10push__cite(cite, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "h1";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2h1GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, cite, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10h1_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, cite, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10h2_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "h2";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10h2_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "h2";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2h2GsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10h2_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10h2_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10h3_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "h3";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2h3GsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10h3_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11div_2einnerGsE(style, id, class$$, title, hidden, on_click, on_mousedown, on_mouseup, on_scroll, on_keydown, on_keyup, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__click(on_click, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html15push__mousedown(on_mousedown, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html13push__mouseup(on_mouseup, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__scroll(on_scroll, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html13push__keydown(on_keydown, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__keyup(on_keyup, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "div";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11div_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, on_click, on_mousedown, on_mouseup, on_scroll, on_keydown, on_keyup, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__click(on_click, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html15push__mousedown(on_mousedown, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html13push__mouseup(on_mouseup, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__scroll(on_scroll, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html13push__keydown(on_keydown, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__keyup(on_keyup, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "div";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html3divGsE(style$46$opt, id, class$$, title, hidden, on_click, on_mousedown, on_mouseup, on_scroll, on_keydown, on_keyup, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html11div_2einnerGsE(style, id, class$$, title, hidden, on_click, on_mousedown, on_mouseup, on_scroll, on_keydown, on_keyup, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, on_click, on_mousedown, on_mouseup, on_scroll, on_keydown, on_keyup, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html11div_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, on_click, on_mousedown, on_mouseup, on_scroll, on_keydown, on_keyup, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html9p_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "p";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html9p_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11pre_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "pre";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html3preGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html11pre_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html15section_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "section";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html15section_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14header_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "header";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html6headerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html14header_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14footer_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "footer";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html6footerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html14footer_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html11nav_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "nav";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html3navGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html11nav_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14main___2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "main";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html6main__GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html14main___2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html15article_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "article";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html7articleGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html15article_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html13aside_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "aside";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html5asideGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html13aside_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html15details_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, open, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html10push__open(open, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "details";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html7detailsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, open, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html15details_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, open, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html15summary_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "summary";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html7summaryGsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html15summary_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html12span_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "span";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html12span_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "span";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html12span_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html4spanGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html12span_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html6Target10to__string(self) {
    if (self === 0) {
      return "_self";
    } else {
      return "_blank";
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs6target(self, value) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(self, "target", _M0MP319moonbit_2dcommunity7rabbita4html6Target10to__string(value));
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html9a_2einnerGsE(style, id, class$$, title, hidden, href, target, rel, download, attrs, children, escape) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(_attrs, "href", href);
    _M0MP319moonbit_2dcommunity7rabbita4html5Attrs6target(_attrs, target);
    _M0FP319moonbit_2dcommunity7rabbita4html9push__rel(rel, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html14push__download(download, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    return _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode12link_2einner(_attrs, _children, escape);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html9a_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, href, target, rel, download, attrs, children, escape) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(_attrs, "href", href);
    _M0MP319moonbit_2dcommunity7rabbita4html5Attrs6target(_attrs, target);
    _M0FP319moonbit_2dcommunity7rabbita4html9push__rel(rel, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html14push__download(download, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    return _M0MP419moonbit_2dcommunity7rabbita8internal4vdom5VNode12link_2einner(_attrs, _children, escape);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(style$46$opt, id, class$$, title, hidden, href, target$46$opt, rel, download, attrs, children, escape$46$opt) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    let target;
    if (target$46$opt === undefined) {
      target = 0;
    } else {
      const _Some = target$46$opt;
      target = _Some;
    }
    const escape = escape$46$opt === -1 ? false : escape$46$opt;
    return _M0FP319moonbit_2dcommunity7rabbita4html9a_2einnerGsE(style, id, class$$, title, hidden, href, target, rel, download, attrs, children, escape);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html1aGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, href, target$46$opt, rel, download, attrs, children, escape$46$opt) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    let target;
    if (target$46$opt === undefined) {
      target = 0;
    } else {
      const _Some = target$46$opt;
      target = _Some;
    }
    const escape = escape$46$opt === -1 ? false : escape$46$opt;
    return _M0FP319moonbit_2dcommunity7rabbita4html9a_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, href, target, rel, download, attrs, children, escape);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html12code_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "code";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html4codeGsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html12code_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html14strong_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "strong";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html6strongGsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html14strong_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html4text(str) {
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Text(str);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10ul_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, on_click, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__click(on_click, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "ul";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2ulGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, on_click, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10ul_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, on_click, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10ol_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, reversed, start, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html14push__reversed(reversed, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__start(start, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "ol";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2olGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, reversed, start, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10ol_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, reversed, start, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10li_2einnerGRP319moonbit_2dcommunity7rabbita4html4HtmlE(style, value, id, class$$, title, hidden, on_click, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRP319moonbit_2dcommunity7rabbita4html4HtmlE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__click(on_click, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html22push__value__attr__int(value, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "li";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10li_2einnerGsE(style, value, id, class$$, title, hidden, on_click, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__click(on_click, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html22push__value__attr__int(value, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "li";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10li_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, value, id, class$$, title, hidden, on_click, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__click(on_click, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html22push__value__attr__int(value, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "li";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2liGRP319moonbit_2dcommunity7rabbita4html4HtmlE(style$46$opt, value, id, class$$, title, hidden, on_click, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10li_2einnerGRP319moonbit_2dcommunity7rabbita4html4HtmlE(style, value, id, class$$, title, hidden, on_click, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2liGsE(style$46$opt, value, id, class$$, title, hidden, on_click, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10li_2einnerGsE(style, value, id, class$$, title, hidden, on_click, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2liGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, value, id, class$$, title, hidden, on_click, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10li_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, value, id, class$$, title, hidden, on_click, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10dl_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "dl";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2dlGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10dl_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10dt_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "dt";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2dtGsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10dt_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10dd_2einnerGsE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGsE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "dd";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10dd_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, children);
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "dd";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2ddGsE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10dd_2einnerGsE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2ddGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style$46$opt, id, class$$, title, hidden, attrs, children) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10dd_2einnerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(style, id, class$$, title, hidden, attrs, children);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html10br_2einner(style, id, class$$, title, hidden, attrs) {
    const _bind$3 = _M0FP319moonbit_2dcommunity7rabbita4html14resolve__attrsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(attrs, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([], 0));
    const _attrs = _bind$3._0;
    const _children = _bind$3._1;
    _M0FP319moonbit_2dcommunity7rabbita4html11push__title(title, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html12push__hidden(hidden, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__style(style, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html11push__class(class$$, _attrs);
    _M0FP319moonbit_2dcommunity7rabbita4html8push__id(id, _attrs);
    const _p$2 = "br";
    const _p$3 = undefined;
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom5VNode4Elem(_p$2, _attrs, _children, _p$3);
  }
  function _M0FP319moonbit_2dcommunity7rabbita4html2br(style$46$opt, id, class$$, title, hidden, attrs) {
    let style;
    if (style$46$opt === undefined) {
      style = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = style$46$opt;
      style = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html10br_2einner(style, id, class$$, title, hidden, attrs);
  }
  function _M0IP319moonbit_2dcommunity7rabbita4html4HtmlP319moonbit_2dcommunity7rabbita4html10IsChildren12to__children(html) {
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE5Array(new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE([html], 1));
  }
  function _M0IPC16string6StringP319moonbit_2dcommunity7rabbita4html10IsChildren12to__children(str) {
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE5Array(new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE([_M0FP319moonbit_2dcommunity7rabbita4html4text(str)], 1));
  }
  function _M0IPC15array5ArrayP319moonbit_2dcommunity7rabbita4html10IsChildren12to__children(self) {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self.len);
    const _p$3 = self.len;
    const _p$4 = self.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$5 = _tmp$2;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = _p$6;
        _p$2.buf[_p$5] = _p$7;
        _tmp$2 = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTP419moonbit_2dcommunity7rabbita8internal4vdom8ChildrenGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE5Array(_p$2);
  }
  function _M0MP319moonbit_2dcommunity7rabbita4html5Attrs11aria__label(self, value) {
    return _M0MP319moonbit_2dcommunity7rabbita4html5Attrs9attribute(self, "aria-label", value);
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdPB4Hash13hash__combine(_x_387, _x_388) {
    _M0IP419moonbit_2dcommunity7rabbita8internal7slotmap2IdPB4Hash13hash__combine(_x_387, _x_388);
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdPB2Eq5equal(_x_383, _x_384) {
    return _x_383.gen === _x_384.gen && _x_383.idx === _x_384.idx;
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal6duplix9map__nodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(childs, compute) {
    const _bind$3 = [];
    const _bind$4 = _M0MPB3Map3MapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(new _M0TPB9ArrayViewGUiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(_bind$3, 0, 0), undefined);
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val + 1 | 0;
    const _bind$5 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val;
    const dirty = new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlag(_bind$5, true, _bind$4);
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val + 1 | 0;
    const _bind$6 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val;
    const _bind$7 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope.val;
    const _bind$8 = undefined;
    const _bind$9 = () => childs;
    return new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(_bind$6, _bind$8, compute, 0, 0, _bind$7, _bind$9, dirty);
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node4map1GRP319moonbit_2dcommunity7rabbita4html4HtmlRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(a, f) {
    return _M0FP419moonbit_2dcommunity7rabbita8internal6duplix9map__nodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeE([{ self: a, method_table: _M0FP0178moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bmoonbit_2dcommunity_2frabbita_2fhtml_2fHtml_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode }], 1), () => {
      const _p$2 = a.value;
      let _tmp$2;
      if (_p$2 === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$3 = _p$2;
        _tmp$2 = _p$3;
      }
      return f(_tmp$2);
    });
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal6duplix10get__scope() {
    return _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap4readGRP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes, _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope.val);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11with__scopeGURP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostRP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEEE(f) {
    const id = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap14allocate__withGRP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes, (id$2) => {
      const _tmp$2 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope.val;
      const _bind$3 = [];
      return new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix5Scope(id$2, _tmp$2, _M0MPC13set3Set3SetGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(new _M0TPB9ArrayViewGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(_bind$3, 0, 0), undefined), new _M0TPB5ArrayGWEuE([], 0));
    });
    const result = _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdURP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostRP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEEE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope, id, () => f(id));
    const _bind$3 = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap3getGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes, _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope.val);
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _scope = _Some;
      _M0MPC13set3Set6insertGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(_scope.sub_scopes, id);
    }
    return result;
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11on__cleanup(f) {
    _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix10get__scope().cleanups, f);
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix5Scope7dispose(self) {
    const _it = _M0MPC13set3Set4iterGRPC35async8internal9coroutine9CoroutineE(self.sub_scopes);
    while (true) {
      const _bind$3 = _M0MPB4Iter4nextGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(_it);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _id = _Some;
        const _bind$4 = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap3getGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes, _id);
        if (_bind$4 === undefined) {
        } else {
          const _Some$2 = _bind$4;
          const _scope = _Some$2;
          _M0MP419moonbit_2dcommunity7rabbita8internal6duplix5Scope7dispose(_scope);
        }
        continue;
      }
    }
    const _bind$3 = self.cleanups;
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const cleanup = _bind$5[_];
        cleanup();
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = self.parent;
    if (_bind$6 === undefined) {
    } else {
      const _Some = _bind$6;
      const _p$2 = _Some;
      _M0MPC13set3Set6removeGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIdE(_M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap4readGRP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes, _p$2).sub_scopes, self.id);
    }
    _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap4freeGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes, self.id);
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeId7cleanup(id) {
    _M0MP419moonbit_2dcommunity7rabbita8internal6duplix5Scope7dispose(_M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap4readGRP419moonbit_2dcommunity7rabbita8internal6duplix5ScopeE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14global__scopes, id));
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11changed__atGORP212pixeltessera3web5ModelE(self) {
    return self.changed_at;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11changed__atGRP319moonbit_2dcommunity7rabbita4html4HtmlE(self) {
    return self.changed_at;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11changed__atGRP212pixeltessera3web5ModelE(self) {
    return self.changed_at;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11changed__atGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(self) {
    return self.changed_at;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode6childsGORP212pixeltessera3web5ModelE(self) {
    const _func = self.childs;
    return _func();
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode6childsGRP319moonbit_2dcommunity7rabbita4html4HtmlE(self) {
    const _func = self.childs;
    return _func();
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode6childsGRP212pixeltessera3web5ModelE(self) {
    const _func = self.childs;
    return _func();
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode6childsGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(self) {
    const _func = self.childs;
    return _func();
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11dirty__flagGORP212pixeltessera3web5ModelE(self) {
    return self.dirty_flag;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11dirty__flagGRP319moonbit_2dcommunity7rabbita4html4HtmlE(self) {
    return self.dirty_flag;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11dirty__flagGRP212pixeltessera3web5ModelE(self) {
    return self.dirty_flag;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode11dirty__flagGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(self) {
    return self.dirty_flag;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode9recomputeGORP212pixeltessera3web5ModelE(self) {
    _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIduE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope, self.scope, () => {
      const _bind$3 = self.value;
      if (_bind$3.$tag === 0) {
        const _func = self.compute;
        const new$$ = _func();
        self.value = new _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4Some(new$$);
        self.recomputed_at = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val;
        self.changed_at = self.recomputed_at;
        self.dirty_flag.dirty = false;
        return;
      } else {
        const _Some = _bind$3;
        const _old = _Some._0;
        if (self.dirty_flag.dirty) {
          const _func = self.childs;
          const childs = _func();
          _L: {
            _L$2: {
              if (childs.len === 0) {
                break _L$2;
              } else {
                let _tmp$2;
                let _p$2;
                _L$3: {
                  _L$4: {
                    const _p$3 = childs.len;
                    const _p$4 = childs.buf;
                    let _tmp$3 = 0;
                    while (true) {
                      const _p$5 = _tmp$3;
                      if (_p$5 < _p$3) {
                        const _p$6 = _p$4[_p$5];
                        if (_p$6.method_table.method_1(_p$6.self) > self.recomputed_at) {
                          _p$2 = true;
                          break _L$4;
                        }
                        _tmp$3 = _p$5 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _tmp$2 = false;
                    break _L$3;
                  }
                  _tmp$2 = _p$2;
                }
                if (_tmp$2) {
                  break _L$2;
                }
              }
              break _L;
            }
            const _func$2 = self.compute;
            const new$$ = _func$2();
            self.recomputed_at = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val;
            if (!_M0IPC16option6OptionPB2Eq5equalGRP212pixeltessera3web5ModelE(_old, new$$)) {
              self.changed_at = self.recomputed_at;
            }
            self.value = new _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4Some(new$$);
          }
          self.dirty_flag.dirty = false;
          return;
        } else {
          return;
        }
      }
    });
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode9recomputeGRP319moonbit_2dcommunity7rabbita4html4HtmlE(self) {
    _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIduE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope, self.scope, () => {
      const _bind$3 = self.value;
      if (_bind$3 === undefined) {
        const _func = self.compute;
        const new$$ = _func();
        self.value = new$$;
        self.recomputed_at = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val;
        self.changed_at = self.recomputed_at;
        self.dirty_flag.dirty = false;
        return;
      } else {
        const _Some = _bind$3;
        const _old = _Some;
        if (self.dirty_flag.dirty) {
          const _func = self.childs;
          const childs = _func();
          _L: {
            _L$2: {
              if (childs.len === 0) {
                break _L$2;
              } else {
                let _tmp$2;
                let _p$2;
                _L$3: {
                  _L$4: {
                    const _p$3 = childs.len;
                    const _p$4 = childs.buf;
                    let _tmp$3 = 0;
                    while (true) {
                      const _p$5 = _tmp$3;
                      if (_p$5 < _p$3) {
                        const _p$6 = _p$4[_p$5];
                        if (_p$6.method_table.method_1(_p$6.self) > self.recomputed_at) {
                          _p$2 = true;
                          break _L$4;
                        }
                        _tmp$3 = _p$5 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _tmp$2 = false;
                    break _L$3;
                  }
                  _tmp$2 = _p$2;
                }
                if (_tmp$2) {
                  break _L$2;
                }
              }
              break _L;
            }
            const _func$2 = self.compute;
            const new$$ = _func$2();
            self.recomputed_at = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val;
            if (!_M0IP319moonbit_2dcommunity7rabbita4html4HtmlPB2Eq5equal(_old, new$$)) {
              self.changed_at = self.recomputed_at;
            }
            self.value = new$$;
          }
          self.dirty_flag.dirty = false;
          return;
        } else {
          return;
        }
      }
    });
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode9recomputeGRP212pixeltessera3web5ModelE(self) {
    _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIduE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope, self.scope, () => {
      const _bind$3 = self.value;
      if (_bind$3 === undefined) {
        const _func = self.compute;
        const new$$ = _func();
        self.value = new$$;
        self.recomputed_at = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val;
        self.changed_at = self.recomputed_at;
        self.dirty_flag.dirty = false;
        return;
      } else {
        const _Some = _bind$3;
        const _old = _Some;
        if (self.dirty_flag.dirty) {
          const _func = self.childs;
          const childs = _func();
          _L: {
            _L$2: {
              if (childs.len === 0) {
                break _L$2;
              } else {
                let _tmp$2;
                let _p$2;
                _L$3: {
                  _L$4: {
                    const _p$3 = childs.len;
                    const _p$4 = childs.buf;
                    let _tmp$3 = 0;
                    while (true) {
                      const _p$5 = _tmp$3;
                      if (_p$5 < _p$3) {
                        const _p$6 = _p$4[_p$5];
                        if (_p$6.method_table.method_1(_p$6.self) > self.recomputed_at) {
                          _p$2 = true;
                          break _L$4;
                        }
                        _tmp$3 = _p$5 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _tmp$2 = false;
                    break _L$3;
                  }
                  _tmp$2 = _p$2;
                }
                if (_tmp$2) {
                  break _L$2;
                }
              }
              break _L;
            }
            const _func$2 = self.compute;
            const new$$ = _func$2();
            self.recomputed_at = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val;
            if (!_M0IP212pixeltessera3web5ModelPB2Eq5equal(_old, new$$)) {
              self.changed_at = self.recomputed_at;
            }
            self.value = new$$;
          }
          self.dirty_flag.dirty = false;
          return;
        } else {
          return;
        }
      }
    });
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal6duplix4NodeP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNode9recomputeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(self) {
    _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeIduE(_M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope, self.scope, () => {
      const _bind$3 = self.value;
      if (_bind$3 === undefined) {
        const _func = self.compute;
        const new$$ = _func();
        self.value = new$$;
        self.recomputed_at = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val;
        self.changed_at = self.recomputed_at;
        self.dirty_flag.dirty = false;
        return;
      } else {
        const _Some = _bind$3;
        const _old = _Some;
        if (self.dirty_flag.dirty) {
          const _func = self.childs;
          const childs = _func();
          _L: {
            _L$2: {
              if (childs.len === 0) {
                break _L$2;
              } else {
                let _tmp$2;
                let _p$2;
                _L$3: {
                  _L$4: {
                    const _p$3 = childs.len;
                    const _p$4 = childs.buf;
                    let _tmp$3 = 0;
                    while (true) {
                      const _p$5 = _tmp$3;
                      if (_p$5 < _p$3) {
                        const _p$6 = _p$4[_p$5];
                        if (_p$6.method_table.method_1(_p$6.self) > self.recomputed_at) {
                          _p$2 = true;
                          break _L$4;
                        }
                        _tmp$3 = _p$5 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _tmp$2 = false;
                    break _L$3;
                  }
                  _tmp$2 = _p$2;
                }
                if (_tmp$2) {
                  break _L$2;
                }
              }
              break _L;
            }
            const _func$2 = self.compute;
            const new$$ = _func$2();
            self.recomputed_at = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val;
            if (!(_old === new$$)) {
              self.changed_at = self.recomputed_at;
            }
            self.value = new$$;
          }
          self.dirty_flag.dirty = false;
          return;
        } else {
          return;
        }
      }
    });
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11push__dirty(node) {
    const _bind$3 = [{ _0: node.method_table.method_2(node.self), _1: false }];
    const traverses = _M0MPC15queue5Queue5QueueGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(new _M0TPB9ArrayViewGURP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagbEE(_bind$3, 0, 1), undefined);
    while (true) {
      const _bind$4 = _M0MPC15queue5Queue3popGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(traverses);
      if (_bind$4 === undefined) {
        return;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _x$2 = _x._0;
        const _expanded = _x._1;
        if (_expanded) {
          _M0MPB3Map5clearGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(_x$2.parents);
        } else {
          if (!_x$2.dirty) {
            _x$2.dirty = true;
            const _it = _M0MPB3Map6valuesGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(_x$2.parents);
            while (true) {
              const _bind$5 = _M0MPB4Iter4nextGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(_it);
              if (_bind$5 === undefined) {
                break;
              } else {
                const _Some$2 = _bind$5;
                const _p$2 = _Some$2;
                _M0MPC15queue5Queue4pushGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(traverses, { _0: _p$2, _1: false });
                continue;
              }
            }
            _M0MPC15queue5Queue4pushGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(traverses, { _0: _x$2, _1: true });
          } else {
            continue;
          }
        }
        continue;
      }
    }
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5inputN7_2abindS4437GORP212pixeltessera3web5ModelE() {
    return new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeE([], 0);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5inputGORP212pixeltessera3web5ModelE(x) {
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val + 1 | 0;
    const _bind$3 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val;
    const _bind$4 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope.val;
    const _bind$5 = _M0DTPC16option6OptionGORP212pixeltessera3web5ModelE4None__;
    const _bind$6 = () => x;
    const _bind$7 = [];
    const _bind$8 = _M0MPB3Map3MapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(new _M0TPB9ArrayViewGUiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(_bind$7, 0, 0), undefined);
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val + 1 | 0;
    const _bind$9 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val;
    const _bind$10 = new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlag(_bind$9, true, _bind$8);
    const node = new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGORP212pixeltessera3web5ModelE(_bind$3, _bind$5, _bind$6, 0, 0, _bind$4, _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5inputN7_2abindS4437GORP212pixeltessera3web5ModelE, _bind$10);
    const write = (x$2) => {
      node.compute = () => x$2;
      _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11push__dirty({ self: node, method_table: _M0FP0164moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bpixeltessera_2fweb_2fModel_3f_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode });
    };
    return { _0: node, _1: write };
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node3mapGORP212pixeltessera3web5ModelRP212pixeltessera3web5ModelE(a, f) {
    const _bind$3 = [];
    const _bind$4 = _M0MPB3Map3MapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(new _M0TPB9ArrayViewGUiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(_bind$3, 0, 0), undefined);
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val + 1 | 0;
    const _bind$5 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val;
    const dirty_b = new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlag(_bind$5, true, _bind$4);
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val + 1 | 0;
    const _bind$6 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val;
    const _bind$7 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope.val;
    const _bind$8 = undefined;
    const _bind$9 = () => f(_M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(a.value));
    const _bind$10 = () => new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeE([{ self: a, method_table: _M0FP0164moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bpixeltessera_2fweb_2fModel_3f_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode }], 1);
    return new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP212pixeltessera3web5ModelE(_bind$6, _bind$8, _bind$9, 0, 0, _bind$7, _bind$10, dirty_b);
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node3mapGRP212pixeltessera3web5ModelRP319moonbit_2dcommunity7rabbita4html4HtmlE(a, f) {
    const _bind$3 = [];
    const _bind$4 = _M0MPB3Map3MapGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(new _M0TPB9ArrayViewGUiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagEE(_bind$3, 0, 0), undefined);
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val + 1 | 0;
    const _bind$5 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val;
    const dirty_b = new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlag(_bind$5, true, _bind$4);
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val + 1 | 0;
    const _bind$6 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix4uuid.val;
    const _bind$7 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix14current__scope.val;
    const _bind$8 = undefined;
    const _bind$9 = () => {
      const _p$2 = a.value;
      let _tmp$2;
      if (_p$2 === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$3 = _p$2;
        _tmp$2 = _p$3;
      }
      return f(_tmp$2);
    };
    const _bind$10 = () => new _M0TPB5ArrayGRP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeE([{ self: a, method_table: _M0FP0161moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bpixeltessera_2fweb_2fModel_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode }], 1);
    return new _M0TP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP319moonbit_2dcommunity7rabbita4html4HtmlE(_bind$6, _bind$8, _bind$9, 0, 0, _bind$7, _bind$10, dirty_b);
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11pull__value(node) {
    const stack = new _M0TPB5ArrayGURP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeiEE([{ _0: node, _1: 0 }], 1);
    while (true) {
      const _bind$3 = _M0MPC15array5Array3popGURP419moonbit_2dcommunity7rabbita8internal6duplix10ErasedNodeiEE(stack);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _node = _x._0;
        const _index = _x._1;
        if (_node.method_table.method_2(_node.self).dirty) {
          const childs = _node.method_table.method_0(_node.self);
          if (_index < childs.len) {
            _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(stack, { _0: _node, _1: _index + 1 | 0 });
            if (_index < 0 || _index >= childs.len) {
              $panic();
            }
            const child = childs.buf[_index];
            if (child.method_table.method_2(child.self).dirty) {
              _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(stack, { _0: child, _1: 0 });
            }
          } else {
            const _bind$4 = childs.len;
            const _bind$5 = childs.buf;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$4) {
                const child = _bind$5[_];
                const parent = _node.method_table.method_2(_node.self);
                _M0MPB3Map3setGiRP419moonbit_2dcommunity7rabbita8internal6duplix9DirtyFlagE(child.method_table.method_2(child.self).parents, parent.id, parent);
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _node.method_table.method_3(_node.self);
          }
        } else {
          continue;
        }
        continue;
      }
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node14internal__readGORP212pixeltessera3web5ModelE(a) {
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11pull__value({ self: a, method_table: _M0FP0164moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bpixeltessera_2fweb_2fModel_3f_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode });
    return _M0MPC16option6Option6unwrapGORP212pixeltessera3web5ModelE(a.value);
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node14internal__readGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(a) {
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11pull__value({ self: a, method_table: _M0FP0190moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2fNode_5bmoonbit_2dcommunity_2frabbita_2finternal_2fvdom_2fVNode_5d_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fduplix_2eErasedNode });
    const _p$2 = a.value;
    if (_p$2 === undefined) {
      return $panic();
    } else {
      const _p$3 = _p$2;
      return _p$3;
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node4readGORP212pixeltessera3web5ModelE(a) {
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val + 1;
    return _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node14internal__readGORP212pixeltessera3web5ModelE(a);
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node4readGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(a) {
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5clock.val + 1;
    return _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node14internal__readGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(a);
  }
  function _M0MP319moonbit_2dcommunity7rabbita3sub3Sub7to__map(self, _discard_, filter_global) {
    const _bind$3 = [];
    const map = _M0MPB3Map3MapGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(new _M0TPB9ArrayViewGUsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEEE(_bind$3, 0, 0), undefined);
    const go = (s) => {
      let h;
      let k;
      let v;
      _L: {
        if (s.$tag === 0) {
          const _Custom = s;
          const _x = _Custom._0;
          const _x$2 = _Custom._1;
          if (_x$2 === 1) {
            const _x$3 = _Custom._2;
            const _x$4 = _Custom._3;
            if (filter_global) {
              return;
            } else {
              h = _x$3;
              k = _x;
              v = _x$4;
              break _L;
            }
          } else {
            const _h = _Custom._2;
            const _v = _Custom._3;
            h = _h;
            k = _x;
            v = _v;
            break _L;
          }
        } else {
          const _Batch = s;
          const _xs = _Batch._0;
          const _p$2 = _xs.len;
          const _p$3 = _xs.buf;
          let _tmp$2 = 0;
          while (true) {
            const _p$4 = _tmp$2;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              go(_p$5);
              _tmp$2 = _p$4 + 1 | 0;
              continue;
            } else {
              return;
            }
          }
        }
      }
      _M0MPB3Map3setGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(map, k, { _0: h, _1: v });
    };
    go(self);
    return map;
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal7runtime10diff__subs(old_subs, new_subs, scheduler) {
    const _bind$3 = [];
    const sub_map = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(_bind$3, 0, 0), undefined);
    const _it = _M0MPB3Map5iter2GssE(old_subs);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _key = _x._0;
        const _sub = _x._1;
        const _bind$5 = _M0MPB3Map3getGsURPC15error5ErrorRP319moonbit_2dcommunity7rabbita3sub9SubLoaderEE(new_subs, _key);
        if (_bind$5 === undefined) {
          const _func = _sub.unload;
          _func(scheduler);
        } else {
          const _Some$2 = _bind$5;
          const _x$2 = _Some$2;
          const _new_payload = _x$2._0;
          const _func = _sub.update_tagger;
          _func(_new_payload);
          _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(sub_map, _key, _sub);
        }
        continue;
      }
    }
    const _it$2 = _M0MPB3Map5iter2GssE(new_subs);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGssE(_it$2);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        const _key = _x._0;
        const _sub = _x._1;
        const _payload = _sub._0;
        const _loader = _sub._1;
        if (!_M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(old_subs, _key)) {
          const _func = _loader;
          const _bind$5 = _func(_payload, scheduler);
          if (_bind$5 === undefined) {
          } else {
            const _Some$2 = _bind$5;
            const _running = _Some$2;
            _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(sub_map, _key, _running);
          }
        }
        continue;
      }
    }
    return sub_map;
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal7runtime14cleanup__store(stores, id, sub_map, scheduler) {
    _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap4freeGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(stores, id);
    const _it = _M0MPB3Map5iter2GssE(sub_map);
    while (true) {
      const _bind$3 = _M0MPB5Iter24nextGssE(_it);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _sub = _x._1;
        const _func = _sub.unload;
        _func(scheduler);
        continue;
      }
    }
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal7runtime22create__state__machineN12handle__subsS4554GRP212pixeltessera3web5ModelRP212pixeltessera3web3MsgE(_env, scheduler, model) {
    const subscriptions = _env._2;
    const emit = _env._1;
    const sub_map = _env._0;
    if (subscriptions === undefined) {
      return;
    } else {
      const _Some = subscriptions;
      const _subscriptions = _Some;
      const new_subs = _M0MP319moonbit_2dcommunity7rabbita3sub3Sub7to__map(_subscriptions(model, emit), _M0FP419moonbit_2dcommunity7rabbita8internal3key3key, false);
      sub_map.val = _M0FP419moonbit_2dcommunity7rabbita8internal7runtime10diff__subs(sub_map.val, new_subs, scheduler);
      return;
    }
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal7runtime22create__state__machineGRP212pixeltessera3web5ModelRP212pixeltessera3web3MsgE(initialize, update, subscriptions) {
    const host = _M0FP419moonbit_2dcommunity7rabbita8internal7runtime13ambient__host.val;
    const stores = host.method_table.method_2(host.self);
    const id = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap8allocateGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(stores);
    const emit = (msg) => {
      const _p$2 = new _M0DTP319moonbit_2dcommunity7rabbita3cmd9Extension110moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2emoonbit_2dcommunity_2frabbita_2fcmd_2eExtension_2eMessage(id, _M0FP419moonbit_2dcommunity7rabbita8internal3any5eraseGRP212pixeltessera3web3MsgE(msg));
      return new _M0DTP319moonbit_2dcommunity7rabbita3cmd3Cmd6Invoke(_M0FP419moonbit_2dcommunity7rabbita8internal7runtime2op, _p$2);
    };
    const _bind$3 = [];
    const sub_map = new _M0TPB8MutLocalGRPB3MapGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(_M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita3sub10RunningSubE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita3sub10RunningSubEE(_bind$3, 0, 0), undefined));
    const _env = { _0: sub_map, _1: emit, _2: subscriptions };
    const _bind$4 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix5inputGORP212pixeltessera3web5ModelE(undefined);
    const _model = _bind$4._0;
    const _set_model = _bind$4._1;
    const _bind$5 = initialize(emit);
    const _model_value = _bind$5._0;
    const _init_cmd = _bind$5._1;
    _set_model(_model_value);
    const on_update = (scheduler, msg) => {
      const msg$2 = msg.value;
      const old_model = _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node4readGORP212pixeltessera3web5ModelE(_model);
      let _tmp$2;
      if (old_model === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$2 = old_model;
        _tmp$2 = _p$2;
      }
      const _bind$6 = update(_tmp$2, msg$2, emit);
      const _new_model = _bind$6._0;
      const _cmd = _bind$6._1;
      _M0FP419moonbit_2dcommunity7rabbita8internal7runtime22create__state__machineN12handle__subsS4554GRP212pixeltessera3web5ModelRP212pixeltessera3web3MsgE(_env, scheduler, _new_model);
      _set_model(_new_model);
      return _cmd;
    };
    _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap5writeGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(stores, id, new _M0TP419moonbit_2dcommunity7rabbita8internal7runtime5Store(on_update));
    _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11on__cleanup(() => {
      _M0FP419moonbit_2dcommunity7rabbita8internal7runtime14cleanup__store(stores, id, sub_map.val, { self: host, method_table: _M0FP0115moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler });
    });
    host.method_table.method_3(host.self, _init_cmd);
    const _tmp$2 = { self: host, method_table: _M0FP0115moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler };
    const _p$2 = _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node4readGORP212pixeltessera3web5ModelE(_model);
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _M0FP419moonbit_2dcommunity7rabbita8internal7runtime22create__state__machineN12handle__subsS4554GRP212pixeltessera3web5ModelRP212pixeltessera3web3MsgE(_env, _tmp$2, _tmp$3);
    return { _0: _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node3mapGORP212pixeltessera3web5ModelRP212pixeltessera3web5ModelE(_model, (x) => {
      if (x === undefined) {
        return $panic();
      } else {
        const _p$3 = x;
        return _p$3;
      }
    }), _1: emit };
  }
  function _M0FP419moonbit_2dcommunity7rabbita8internal7runtime15handle__message(host, extension) {
    if (extension.$tag === 3) {
      const _Message = extension;
      const _id = _Message._0;
      const _erased_msg = _Message._1;
      const _bind$3 = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap3getGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE(host.method_table.method_2(host.self), _id);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _store = _Some;
        const _func = _store.on_update;
        const cmd = _func({ self: host, method_table: _M0FP0115moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler }, _erased_msg);
        host.method_table.method_4(host.self, cmd);
      }
      return true;
    } else {
      return false;
    }
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host11get__stores(self) {
    return self.stores;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd7Context14get__base__uri(_self) {
    return "";
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__changed(_self, _url) {
    return _M0FP319moonbit_2dcommunity7rabbita3cmd4none;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__request(_self, _url) {
    return _M0FP319moonbit_2dcommunity7rabbita3cmd4none;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command(_self, _cmd) {}
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__changed__injector(_self, _injector) {}
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__request__injector(_self, _injector) {}
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host5flush(_self) {}
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime9DummyHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host7cleanup(_self) {}
  function _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost11BrowserHost(element_id, builder) {
    const _bind$3 = _M0FP419moonbit_2dcommunity7rabbita8internal6duplix11with__scopeGURP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostRP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEEE((scope) => {
      const _bind$4 = _M0MP419moonbit_2dcommunity7rabbita8internal7slotmap7SlotMap7SlotMapGRP419moonbit_2dcommunity7rabbita8internal7runtime5StoreE();
      const _bind$5 = [];
      const _bind$6 = _M0MPC15queue5Queue5QueueGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(new _M0TPB9ArrayViewGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(_bind$5, 0, 0), undefined);
      const _bind$7 = undefined;
      const _bind$8 = undefined;
      const _bind$9 = undefined;
      const _bind$10 = (_discard_) => _M0FP319moonbit_2dcommunity7rabbita3cmd4none;
      const _bind$11 = (_discard_) => _M0FP319moonbit_2dcommunity7rabbita3cmd4none;
      const _bind$12 = [];
      const _bind$13 = _M0MPC15queue5Queue5QueueGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(new _M0TPB9ArrayViewGWERP319moonbit_2dcommunity7rabbita3cmd3CmdE(_bind$12, 0, 0), undefined);
      const host = new _M0TP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost(_bind$13, _bind$6, _bind$4, scope, _bind$7, true, false, _bind$8, _bind$9, 0, _bind$10, _bind$11);
      return { _0: host, _1: _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal7runtime4HostRP419moonbit_2dcommunity7rabbita8internal6duplix4NodeGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeEE(_M0FP419moonbit_2dcommunity7rabbita8internal7runtime13ambient__host, { self: host, method_table: _M0FP0132moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eHost }, builder) };
    });
    const _host = _bind$3._0;
    const _output = _bind$3._1;
    _host.graph_output = _output;
    const url = _M0MP319moonbit_2dcommunity7rabbita3dom6Window12current__url(_M0FP319moonbit_2dcommunity7rabbita3dom6window());
    const cmd = _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__changed(_host, url);
    _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command(_host, cmd);
    const root = _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal7runtime4HostRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(_M0FP419moonbit_2dcommunity7rabbita8internal7runtime13ambient__host, { self: _host, method_table: _M0FP0132moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eHost }, () => _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node4readGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(_output));
    _host.document = _M0MP419moonbit_2dcommunity7rabbita8internal4vdom4VDom10initialize(root, { self: _host, method_table: _M0FP0122moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler }, element_id);
    _host.rendered = root;
    _host.drain_scheduled = false;
    return _host;
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost14request__frame(self) {
    if (!self.paint_scheduled) {
      self.paint_scheduled = true;
      _M0MP319moonbit_2dcommunity7rabbita3dom6Window25request__animation__frame(_M0FP319moonbit_2dcommunity7rabbita3dom6window(), (_discard_) => {
        const _bind$3 = self.document;
        if (_bind$3 === undefined) {
        } else {
          const _Some = _bind$3;
          const _document = _Some;
          const _p$2 = self.graph_output;
          let output;
          if (_p$2 === undefined) {
            output = $panic();
          } else {
            const _p$3 = _p$2;
            output = _p$3;
          }
          const vnode = _M0MPC13ref3Ref7protectGRP419moonbit_2dcommunity7rabbita8internal7runtime4HostRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(_M0FP419moonbit_2dcommunity7rabbita8internal7runtime13ambient__host, { self: self, method_table: _M0FP0132moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eHost }, () => _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node4readGRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(output));
          const events = _M0FP419moonbit_2dcommunity7rabbita8internal4vdom11dom__events.val;
          let _tmp$2;
          if (events !== self.diffed_events) {
            _tmp$2 = true;
          } else {
            const _bind$4 = self.rendered;
            let _tmp$3;
            if (_bind$4 === undefined) {
              _tmp$3 = false;
            } else {
              const _Some$2 = _bind$4;
              const _rendered = _Some$2;
              _tmp$3 = _rendered === vnode;
            }
            _tmp$2 = !_tmp$3;
          }
          if (_tmp$2) {
            self.diffed_events = events;
            _M0MP419moonbit_2dcommunity7rabbita8internal4vdom4VDom6update(_document, vnode, { self: self, method_table: _M0FP0122moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler });
            self.rendered = vnode;
          }
        }
        self.paint_scheduled = false;
        while (true) {
          const _bind$4 = _M0MPC15queue5Queue3popGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self.after_render_queue);
          if (_bind$4 === undefined) {
            return;
          } else {
            const _Some = _bind$4;
            const _f = _Some;
            const cmd = _f();
            _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command(self, cmd);
            continue;
          }
        }
      });
      return;
    } else {
      return;
    }
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost13request__taskN16_2aasync__driverS4652(_state) {
    const _State_0 = _state;
    const self = _State_0._1;
    const _cont_param = _State_0._0;
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command(self, _cont_param));
  }
  function _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost13request__task(self) {
    if (!self.drain_scheduled) {
      self.drain_scheduled = true;
      _M0MP319moonbit_2dcommunity7rabbita3dom6Window16queue__microtask(_M0FP319moonbit_2dcommunity7rabbita3dom6window(), () => {
        while (true) {
          const _bind$3 = _M0MPC15queue5Queue3popGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self.task_queue);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _op = _x._0;
            const _extension = _x._1;
            if (_M0FP419moonbit_2dcommunity7rabbita8internal7runtime15handle__message({ self: self, method_table: _M0FP0132moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eHost }, _extension)) {
              continue;
            }
            let _try_err;
            _L: {
              _L$2: {
                const _bind$4 = _M0FP319moonbit_2dcommunity7rabbita3cmd6invoke(_M0FP419moonbit_2dcommunity7rabbita8internal3key3key, _op, _extension, { self: self, method_table: _M0FP0120moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eContext });
                let _bind$5;
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _bind$5 = _ok._0;
                } else {
                  const _err = _bind$4;
                  _try_err = _err._0;
                  break _L$2;
                }
                switch (_bind$5.$tag) {
                  case 0: {
                    break;
                  }
                  case 1: {
                    const _Ready = _bind$5;
                    const _cmd = _Ready._0;
                    _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command(self, _cmd);
                    break;
                  }
                  case 2: {
                    const _Async = _bind$5;
                    const _f = _Async._0;
                    _M0MPC25async9js__async7Promise11from__asyncGuE((_cont, _err_cont) => {
                      const _bind$6 = _f((_cont_param) => {
                        let _err;
                        _L$3: {
                          const _bind$7 = _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost13request__taskN16_2aasync__driverS4652(new _M0DTP419moonbit_2dcommunity7rabbita8internal7runtime95_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eBrowserHost_3a_3arequest__task_2e_2atryL5StateS4648State__0(_cont_param, self));
                          let _bind$8;
                          if (_bind$7.$tag === 1) {
                            const _ok = _bind$7;
                            _bind$8 = _ok._0;
                          } else {
                            const _err$2 = _bind$7;
                            _err = _err$2._0;
                            break _L$3;
                          }
                          if (_bind$8 === -1) {
                            return;
                          } else {
                            const _Some$2 = _bind$8;
                            const _payload = _Some$2;
                            _cont(_payload);
                            return;
                          }
                        }
                        _err_cont(_err);
                      }, _err_cont);
                      let _bind$7;
                      if (_bind$6.$tag === 1) {
                        const _ok = _bind$6;
                        _bind$7 = _ok._0;
                      } else {
                        return _bind$6;
                      }
                      if (_bind$7 === undefined) {
                        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
                      } else {
                        const _Some$2 = _bind$7;
                        const _payload = _Some$2;
                        return _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost13request__taskN16_2aasync__driverS4652(new _M0DTP419moonbit_2dcommunity7rabbita8internal7runtime95_40moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2eBrowserHost_3a_3arequest__task_2e_2atryL5StateS4648State__0(_payload, self));
                      }
                    }, _M0DTPC16option6OptionGRPC25async9js__async11AbortSignalE4None__);
                    break;
                  }
                  case 3: {
                    const _AfterLayout = _bind$5;
                    const _f$2 = _AfterLayout._0;
                    _M0MPC15queue5Queue4pushGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self.after_render_queue, _f$2);
                    break;
                  }
                  default: {
                    const _LegacyEffect = _bind$5;
                    const _x$2 = _LegacyEffect._0;
                    if (_x$2 === 0) {
                      const _f$3 = _LegacyEffect._1;
                      _f$3({ self: self, method_table: _M0FP0122moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler });
                    } else {
                      const _f$3 = _LegacyEffect._1;
                      _M0MPC15queue5Queue4pushGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self.after_render_queue, () => {
                        _f$3({ self: self, method_table: _M0FP0122moonbit_2dcommunity_2frabbita_2finternal_2fruntime_2fBrowserHost_24as_24_40moonbit_2dcommunity_2frabbita_2fcmd_2eScheduler });
                        return _M0FP319moonbit_2dcommunity7rabbita3cmd4none;
                      });
                    }
                  }
                }
                break _L;
              }
            }
            continue;
          }
        }
        self.drain_scheduled = false;
        _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost14request__frame(self);
      });
      return;
    } else {
      return;
    }
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host5flush(self) {
    _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost13request__task(self);
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host11get__stores(self) {
    return self.stores;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host7cleanup(self) {
    _M0MP419moonbit_2dcommunity7rabbita8internal6duplix7ScopeId7cleanup(self.scope);
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler14queue__command(self, cmd) {
    const tasks = _M0FP319moonbit_2dcommunity7rabbita3cmd7flatten(_M0FP419moonbit_2dcommunity7rabbita8internal3key3key, cmd);
    const _bind$3 = tasks.len;
    const _bind$4 = tasks.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const task = _bind$4[_];
        _M0MPC15queue5Queue4pushGURP319moonbit_2dcommunity7rabbita3cmd2OpRP319moonbit_2dcommunity7rabbita3cmd9ExtensionEE(self.task_queue, task);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost13request__task(self);
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__changed__injector(self, injector) {
    self.url_changed = injector;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd9Scheduler27set__url__request__injector(self, injector) {
    self.url_request = injector;
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context14get__base__uri(_self) {
    return _M0MP319moonbit_2dcommunity7rabbita3dom8Document9base__uri(_M0FP319moonbit_2dcommunity7rabbita3dom8document());
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__changed(self, url) {
    const _func = self.url_changed;
    return _func(url);
  }
  function _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP319moonbit_2dcommunity7rabbita3cmd7Context20inject__url__request(self, url) {
    const _func = self.url_request;
    return _func(url);
  }
  function _M0FP219moonbit_2dcommunity7rabbita3new(builder) {
    return new _M0TP219moonbit_2dcommunity7rabbita3App(builder);
  }
  function _M0MP219moonbit_2dcommunity7rabbita3Val3mapGRP319moonbit_2dcommunity7rabbita4html4HtmlRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(a, f) {
    return _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node4map1GRP319moonbit_2dcommunity7rabbita4html4HtmlRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(a, f);
  }
  function _M0MP219moonbit_2dcommunity7rabbita3App5mount(self, element_id) {
    const host = _M0MP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHost11BrowserHost(element_id, () => {
      const _func = self.builder;
      const output = _func();
      return _M0MP219moonbit_2dcommunity7rabbita3Val3mapGRP319moonbit_2dcommunity7rabbita4html4HtmlRP419moonbit_2dcommunity7rabbita8internal4vdom5VNodeE(output, (html) => html);
    });
    _M0IP419moonbit_2dcommunity7rabbita8internal7runtime11BrowserHostP419moonbit_2dcommunity7rabbita8internal7runtime4Host5flush(host);
  }
  function _M0MP219moonbit_2dcommunity7rabbita3Val4viewGRP212pixeltessera3web5ModelE(a, render) {
    return _M0MP419moonbit_2dcommunity7rabbita8internal6duplix4Node3mapGRP212pixeltessera3web5ModelRP319moonbit_2dcommunity7rabbita4html4HtmlE(a, render);
  }
  function _M0FP219moonbit_2dcommunity7rabbita19create__pure__stateGRP212pixeltessera3web5ModelRP212pixeltessera3web3MsgE(model, update) {
    const _bind$3 = _M0FP419moonbit_2dcommunity7rabbita8internal7runtime22create__state__machineGRP212pixeltessera3web5ModelRP212pixeltessera3web3MsgE((_discard_) => ({ _0: model, _1: _M0FP319moonbit_2dcommunity7rabbita3cmd4none }), (model$2, msg, _discard_) => ({ _0: update(model$2, msg), _1: _M0FP319moonbit_2dcommunity7rabbita3cmd4none }), undefined);
    const _node = _bind$3._0;
    const _emit = _bind$3._1;
    return { _0: _node, _1: _emit };
  }
  function _M0IP212pixeltessera3web5ModelPB2Eq5equal(_x_101, _x_102) {
    return _M0IPC15array5ArrayPB2Eq5equalGiE(_x_101.grid, _x_102.grid) && _x_101.selected_tile === _x_102.selected_tile && _M0IPC15array5ArrayPB2Eq5equalGRPB5ArrayGiEE(_x_101.undo_stack, _x_102.undo_stack) && _M0IPC15array5ArrayPB2Eq5equalGRPB5ArrayGiEE(_x_101.redo_stack, _x_102.redo_stack) && _x_101.show_grid === _x_102.show_grid && _x_101.last_action === _x_102.last_action;
  }
  function _M0FP212pixeltessera3web10mark__text(text) {
    return _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web10mark__textN6constrS4730, undefined, -1, undefined, text);
  }
  function _M0FP212pixeltessera3web11check__icon() {
    return _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web11check__iconN6constrS4732, undefined, -1, undefined, "✓");
  }
  function _M0FP212pixeltessera3web5brand() {
    return _M0FP319moonbit_2dcommunity7rabbita4html1aGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4733, undefined, -1, "#top", undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4734, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4735, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4736, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4737, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4738, undefined, -1, undefined, "")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html4spanGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4739, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4740, undefined, -1, undefined, "PixelTessera"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web5brandN6constrS4741, undefined, -1, undefined, "MOONBIT WEB")], 2))], 2), -1);
  }
  function _M0FP212pixeltessera3web23page__marketing__header() {
    return _M0FP319moonbit_2dcommunity7rabbita4html6headerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web23page__marketing__headerN6constrS4742, _M0FP212pixeltessera3web23page__marketing__headerN6constrS4743, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__headerN6constrS4744, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web5brand(), _M0FP319moonbit_2dcommunity7rabbita4html3navGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__headerN6constrS4745, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, undefined, undefined, -1, "#stage", undefined, undefined, undefined, undefined, "功能", -1), _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, undefined, undefined, -1, "#details", undefined, undefined, undefined, undefined, "细节", -1), _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, undefined, undefined, -1, "#how", undefined, undefined, undefined, undefined, "工作流", -1), _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, undefined, undefined, -1, "#modules", undefined, undefined, undefined, undefined, "模块", -1), _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, undefined, undefined, -1, "#faq", undefined, undefined, undefined, undefined, "常见问题", -1)], 5)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__headerN6constrS4746, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__headerN6constrS4747, undefined, -1, "https://github.com/moonbit-community/rabbita", _M0FP212pixeltessera3web23page__marketing__headerN6constrS4748, _M0FP212pixeltessera3web23page__marketing__headerN6constrS4749, undefined, undefined, "Rabbita 0.20", -1), _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__headerN6constrS4750, undefined, -1, "../index.html", undefined, undefined, undefined, undefined, "打开 PixelTessera", -1)], 2))], 3))], 1));
  }
  function _M0FP212pixeltessera3web21page__marketing__hero() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4751, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3navGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4752, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4753, undefined, -1, undefined, "功能"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4754, undefined, -1, undefined, "/"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "关卡草稿工作台")], 3)), _M0FP319moonbit_2dcommunity7rabbita4html2h1GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4755, undefined, -1, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("这张 8×5 像素草稿，"), _M0FP319moonbit_2dcommunity7rabbita4html2br(undefined, undefined, undefined, undefined, -1, undefined), _M0FP212pixeltessera3web10mark__text("点一下就能改"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4756, undefined, -1, undefined, "选图块、点格子、撤销重做，状态一直留在同一个 Model 里。它是一个由 MoonBit 编写的真实小页面：Rabbita 负责声明式视图和增量更新，编译成单个 JavaScript 文件后直接打开就能用。"), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4757, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4758, undefined, -1, "#stage", undefined, undefined, undefined, undefined, "开始编辑", -1), _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4759, undefined, -1, "#how", undefined, undefined, undefined, undefined, "看看怎么实现", -1)], 2)), _M0FP319moonbit_2dcommunity7rabbita4html2ulGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web21page__marketing__heroN6constrS4760, undefined, -1, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2liGsE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, "纯 MoonBit 状态与视图"), _M0FP319moonbit_2dcommunity7rabbita4html2liGsE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, "类型化消息更新"), _M0FP319moonbit_2dcommunity7rabbita4html2liGsE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, "可离线打开的静态页面")], 3))], 5));
  }
  function _M0FP212pixeltessera3web10tile__name(tile) {
    switch (tile) {
      case 0: {
        return "空地 / 橡皮";
      }
      case 1: {
        return "草地";
      }
      case 2: {
        return "泥土";
      }
      case 3: {
        return "石块";
      }
      case 4: {
        return "水面";
      }
      default: {
        return "未知";
      }
    }
  }
  function _M0FP212pixeltessera3web20page__palette__panel(model, emit) {
    const items = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([], 0);
    let _tmp$2 = 0;
    while (true) {
      const tile = _tmp$2;
      if (tile < 5) {
        const active = tile === model.selected_tile;
        const _tmp$3 = `palette-item${active ? " active" : ""}`;
        const _func = emit;
        const _tmp$4 = _func(new _M0DTP212pixeltessera3web3Msg10SelectTile(tile));
        const _tmp$5 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs5build();
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "选择图块：";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP212pixeltessera3web10tile__name(tile));
        const _tmp$6 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs11aria__label(_tmp$5, _string_builder.val);
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = "swatch tile-";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, tile);
        const _tmp$7 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _string_builder$2.val, undefined, -1, undefined, "");
        const _tmp$8 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4764, undefined, -1, undefined, _M0FP212pixeltessera3web10tile__name(tile));
        let _tmp$9;
        if (tile === 0) {
          _tmp$9 = "ERASE";
        } else {
          const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$4 = "TILE 0";
          _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, tile);
          _tmp$9 = _string_builder$3.val;
        }
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(items, _M0FP319moonbit_2dcommunity7rabbita4html6buttonGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _tmp$3, undefined, -1, _M0FP212pixeltessera3web20page__palette__panelN6constrS4762, -1, undefined, undefined, -1, _tmp$4, _tmp$6, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$7, _M0FP319moonbit_2dcommunity7rabbita4html4spanGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4763, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$8, _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4765, undefined, -1, undefined, _tmp$9)], 2)), active ? _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4766, undefined, -1, undefined, "已选") : _M0FP319moonbit_2dcommunity7rabbita4html7nothing], 3)));
        _tmp$2 = tile + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html5asideGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4767, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4768, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4769, undefined, -1, undefined, "PALETTE"), _M0FP319moonbit_2dcommunity7rabbita4html6strongGsE(undefined, undefined, undefined, undefined, -1, undefined, "图块")], 2)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4770, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, items), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web20page__palette__panelN6constrS4771, undefined, -1, undefined, "先选图块，再点画布格子；空地 / 橡皮可擦除。")], 3));
  }
  function _M0FP212pixeltessera3web19page__canvas__panel(model, emit) {
    const cells = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([], 0);
    let _tmp$2 = 0;
    while (true) {
      const row = _tmp$2;
      if (row < 5) {
        let _tmp$3 = 0;
        while (true) {
          const col = _tmp$3;
          if (col < 8) {
            const index = (Math.imul(row, 8) | 0) + col | 0;
            const _bind$3 = model.grid;
            if (index < 0 || index >= _bind$3.len) {
              $panic();
            }
            const tile = _bind$3.buf[index];
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$2 = "tile-cell tile-";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, tile);
            const _tmp$4 = _string_builder.val;
            const _func = emit;
            const _tmp$5 = _func(new _M0DTP212pixeltessera3web3Msg5Paint(row, col));
            const _tmp$6 = _M0MP319moonbit_2dcommunity7rabbita4html5Attrs5build();
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$3 = "第 ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, row + 1 | 0);
            const _p$4 = " 行第 ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, col + 1 | 0);
            const _p$5 = " 列：";
            _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP212pixeltessera3web10tile__name(tile));
            _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(cells, _M0FP319moonbit_2dcommunity7rabbita4html6buttonGsE(undefined, undefined, _tmp$4, undefined, -1, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4782, -1, undefined, undefined, -1, _tmp$5, _M0MP319moonbit_2dcommunity7rabbita4html5Attrs11aria__label(_tmp$6, _string_builder$2.val), ""));
            _tmp$3 = col + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = row + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4785, undefined, -1, undefined, "CANVAS"), _M0FP319moonbit_2dcommunity7rabbita4html6strongGsE(undefined, undefined, undefined, undefined, -1, undefined, "迷你关卡 8 × 5")], 2));
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "当前：";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP212pixeltessera3web10tile__name(model.selected_tile));
    const _tmp$4 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4787, undefined, -1, undefined, _string_builder.val);
    const _func = emit;
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4783, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4784, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$3, _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4786, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$4, _M0FP319moonbit_2dcommunity7rabbita4html6buttonGsE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4788, undefined, -1, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4789, -1, undefined, undefined, -1, _func(_M0DTP212pixeltessera3web3Msg10ToggleGrid__), undefined, model.show_grid ? "网格：开" : "网格：关")], 2))], 2)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, `tile-grid${model.show_grid ? " show-grid" : ""}`, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, cells), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4790, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4791, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4792, undefined, -1, undefined, "最近操作"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web19page__canvas__panelN6constrS4793, undefined, -1, undefined, model.last_action)], 3))], 3));
  }
  function _M0FP212pixeltessera3web10stat__line(label, value, tile) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "swatch swatch-sm tile-";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, tile);
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web10stat__lineN6constrS4809, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _string_builder.val, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web10stat__lineN6constrS4810, undefined, -1, undefined, label), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web10stat__lineN6constrS4811, undefined, -1, undefined, value)], 3));
  }
  function _M0FP212pixeltessera3web11count__tile(grid, tile) {
    let total = 0;
    const _bind$3 = grid.len;
    const _bind$4 = grid.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const value = _bind$4[_];
        if (value === tile) {
          total = total + 1 | 0;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return total;
  }
  function _M0FP212pixeltessera3web12count__tiles(grid) {
    let total = 0;
    const _bind$3 = grid.len;
    const _bind$4 = grid.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const value = _bind$4[_];
        if (value !== 0) {
          total = total + 1 | 0;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return total;
  }
  function _M0FP212pixeltessera3web22page__inspector__panel(model, emit) {
    const _tmp$2 = _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4832, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4833, undefined, -1, undefined, "INSPECTOR"), _M0FP319moonbit_2dcommunity7rabbita4html6strongGsE(undefined, undefined, undefined, undefined, -1, undefined, "当前状态")], 2));
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "swatch swatch-lg tile-";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, model.selected_tile);
    const _tmp$3 = _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4834, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _string_builder.val, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4835, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4836, undefined, -1, undefined, "当前图块"), _M0FP319moonbit_2dcommunity7rabbita4html6strongGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4837, undefined, -1, undefined, _M0FP212pixeltessera3web10tile__name(model.selected_tile))], 2))], 2));
    const _tmp$4 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4840, undefined, -1, undefined, "已绘制");
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _M0FP212pixeltessera3web12count__tiles(model.grid));
    const _p$3 = " / ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, 40);
    const _tmp$5 = _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4839, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$4, _M0FP319moonbit_2dcommunity7rabbita4html6strongGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4841, undefined, -1, undefined, _string_builder$2.val)], 2));
    const _tmp$6 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4843, undefined, -1, undefined, "可撤销");
    const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, model.undo_stack.len);
    const _p$4 = " 步";
    _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
    const _tmp$7 = _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4838, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$5, _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4842, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$6, _M0FP319moonbit_2dcommunity7rabbita4html6strongGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4844, undefined, -1, undefined, _string_builder$3.val)], 2))], 2));
    const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _M0FP212pixeltessera3web11count__tile(model.grid, 1));
    const _p$5 = " 格";
    _string_builder$4.val = `${_string_builder$4.val}${_p$5}`;
    const _tmp$8 = _M0FP212pixeltessera3web10stat__line("草地", _string_builder$4.val, 1);
    const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _M0FP212pixeltessera3web11count__tile(model.grid, 2));
    const _p$6 = " 格";
    _string_builder$5.val = `${_string_builder$5.val}${_p$6}`;
    const _tmp$9 = _M0FP212pixeltessera3web10stat__line("泥土", _string_builder$5.val, 2);
    const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _M0FP212pixeltessera3web11count__tile(model.grid, 3));
    const _p$7 = " 格";
    _string_builder$6.val = `${_string_builder$6.val}${_p$7}`;
    const _tmp$10 = _M0FP212pixeltessera3web10stat__line("石块", _string_builder$6.val, 3);
    const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, _M0FP212pixeltessera3web11count__tile(model.grid, 4));
    const _p$8 = " 格";
    _string_builder$7.val = `${_string_builder$7.val}${_p$8}`;
    const _tmp$11 = _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4845, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$8, _tmp$9, _tmp$10, _M0FP212pixeltessera3web10stat__line("水面", _string_builder$7.val, 4)], 4));
    const _tmp$12 = model.undo_stack.len === 0;
    const _func = emit;
    const _tmp$13 = _M0FP319moonbit_2dcommunity7rabbita4html6buttonGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4847, undefined, -1, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4848, _tmp$12, undefined, undefined, -1, _func(_M0DTP212pixeltessera3web3Msg4Undo__), undefined, "撤销");
    const _tmp$14 = model.redo_stack.len === 0;
    const _func$2 = emit;
    const _tmp$15 = _M0FP319moonbit_2dcommunity7rabbita4html6buttonGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4849, undefined, -1, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4850, _tmp$14, undefined, undefined, -1, _func$2(_M0DTP212pixeltessera3web3Msg4Redo__), undefined, "重做");
    const _func$3 = emit;
    const _tmp$16 = _M0FP319moonbit_2dcommunity7rabbita4html6buttonGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4851, undefined, -1, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4852, -1, undefined, undefined, -1, _func$3(_M0DTP212pixeltessera3web3Msg5Clear__), undefined, "清空画布");
    const _func$4 = emit;
    return _M0FP319moonbit_2dcommunity7rabbita4html5asideGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4831, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$2, _tmp$3, _tmp$7, _tmp$11, _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4846, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$13, _tmp$15, _tmp$16, _M0FP319moonbit_2dcommunity7rabbita4html6buttonGsE(undefined, undefined, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4853, undefined, -1, _M0FP212pixeltessera3web22page__inspector__panelN6constrS4854, -1, undefined, undefined, -1, _func$4(_M0DTP212pixeltessera3web3Msg10LoadSample__), undefined, "载入示例")], 4))], 5));
  }
  function _M0FP212pixeltessera3web11page__stage(model, emit) {
    const _tmp$2 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4873, undefined, -1, undefined, "");
    const _tmp$3 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4874, undefined, -1, undefined, "苔原小径 · 迷你草稿");
    const _tmp$4 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4875, undefined, -1, undefined, "实时演示");
    const _func = emit;
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web11page__stageN6constrS4868, _M0FP212pixeltessera3web11page__stageN6constrS4869, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4870, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4871, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4872, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$2, _tmp$3, _tmp$4, _M0FP319moonbit_2dcommunity7rabbita4html6buttonGsE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4876, undefined, -1, _M0FP212pixeltessera3web11page__stageN6constrS4877, -1, undefined, undefined, -1, _func(_M0DTP212pixeltessera3web3Msg10LoadSample__), undefined, "重置示例")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4878, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__stageN6constrS4879, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web20page__palette__panel(model, emit), _M0FP212pixeltessera3web19page__canvas__panel(model, emit), _M0FP212pixeltessera3web22page__inspector__panel(model, emit)], 3))], 1))], 2))], 1))], 1));
  }
  function _M0FP212pixeltessera3web10stat__item(value, label) {
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web10stat__itemN6constrS4883, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2dtGsE(undefined, undefined, _M0FP212pixeltessera3web10stat__itemN6constrS4884, undefined, -1, undefined, label), _M0FP319moonbit_2dcommunity7rabbita4html2ddGsE(undefined, undefined, _M0FP212pixeltessera3web10stat__itemN6constrS4885, undefined, -1, undefined, value)], 2));
  }
  function _M0FP212pixeltessera3web11page__stats() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__statsN6constrS4888, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2dlGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__statsN6constrS4889, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web10stat__item("40", "个可编辑格，8 × 5 迷你画布"), _M0FP212pixeltessera3web10stat__item("5", "个图块选项，包含空地 / 橡皮"), _M0FP212pixeltessera3web10stat__item("2", "条历史栈：撤销与重做"), _M0FP212pixeltessera3web10stat__item("1", "个 IIFE 脚本，离线直接打开")], 4))], 1));
  }
  function _M0FP212pixeltessera3web9pain__row(left, right) {
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web9pain__rowN6constrS4890, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2dtGsE(undefined, undefined, _M0FP212pixeltessera3web9pain__rowN6constrS4891, undefined, -1, undefined, left), _M0FP319moonbit_2dcommunity7rabbita4html2ddGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web9pain__rowN6constrS4892, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web11check__icon(), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, right)], 2))], 2));
  }
  function _M0FP212pixeltessera3web11page__pains() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web11page__painsN6constrS4895, _M0FP212pixeltessera3web11page__painsN6constrS4896, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html6headerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__painsN6constrS4897, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__painsN6constrS4898, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("这些"), _M0FP212pixeltessera3web10mark__text("是不是很熟悉"), _M0FP319moonbit_2dcommunity7rabbita4html4text("？")], 3))], 1)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__painsN6constrS4899, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__painsN6constrS4900, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "一般的前端做法"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "在这张 MoonBit 页面里")], 2)), _M0FP319moonbit_2dcommunity7rabbita4html2dlGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11page__painsN6constrS4901, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web9pain__row("状态散落在各个 DOM 节点里，改一处要到处同步。", "Model 集中保存页面状态，每次交互只返回新的 Model。"), _M0FP212pixeltessera3web9pain__row("事件监听和手工 DOM 操作越写越多，行为难以追踪。", "按钮通过 emit(Msg) 发出类型化消息，纯函数 step 统一处理。"), _M0FP212pixeltessera3web9pain__row("想做像素风格页面，只能逐页拼样式，细节很难统一。", "共享 CSS 变量、像素描边、点阵画布与 Fusion Pixel 字体。"), _M0FP212pixeltessera3web9pain__row("前端项目往往要装 Node 和一长串构建依赖才能跑。", "MoonBit 编译成单个 IIFE 脚本，打开 index.html 即可运行。")], 4))], 2))], 2));
  }
  function _M0FP212pixeltessera3web16page__parts__nav() {
    return _M0FP319moonbit_2dcommunity7rabbita4html3navGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web16page__parts__navN6constrS4902, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2olGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, -1, undefined, undefined, _M0FP212pixeltessera3web16page__parts__navN6constrS4903, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2liGRP319moonbit_2dcommunity7rabbita4html4HtmlE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, _M0FP319moonbit_2dcommunity7rabbita4html1aGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, "#part-1", undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web16page__parts__navN6constrS4904, undefined, -1, undefined, "01"), _M0FP319moonbit_2dcommunity7rabbita4html4text("状态模型")], 2), -1)), _M0FP319moonbit_2dcommunity7rabbita4html2liGRP319moonbit_2dcommunity7rabbita4html4HtmlE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, _M0FP319moonbit_2dcommunity7rabbita4html1aGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, "#part-2", undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web16page__parts__navN6constrS4905, undefined, -1, undefined, "02"), _M0FP319moonbit_2dcommunity7rabbita4html4text("交互预览")], 2), -1)), _M0FP319moonbit_2dcommunity7rabbita4html2liGRP319moonbit_2dcommunity7rabbita4html4HtmlE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, _M0FP319moonbit_2dcommunity7rabbita4html1aGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, "#part-3", undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web16page__parts__navN6constrS4906, undefined, -1, undefined, "03"), _M0FP319moonbit_2dcommunity7rabbita4html4text("消息更新")], 2), -1)), _M0FP319moonbit_2dcommunity7rabbita4html2liGRP319moonbit_2dcommunity7rabbita4html4HtmlE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, _M0FP319moonbit_2dcommunity7rabbita4html1aGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, "#part-4", undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web16page__parts__navN6constrS4907, undefined, -1, undefined, "04"), _M0FP319moonbit_2dcommunity7rabbita4html4text("统一样式")], 2), -1)), _M0FP319moonbit_2dcommunity7rabbita4html2liGRP319moonbit_2dcommunity7rabbita4html4HtmlE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, _M0FP319moonbit_2dcommunity7rabbita4html1aGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, "#part-5", undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web16page__parts__navN6constrS4908, undefined, -1, undefined, "05"), _M0FP319moonbit_2dcommunity7rabbita4html4text("编译运行")], 2), -1))], 5))], 1));
  }
  function _M0FP212pixeltessera3web8how__box(label, steps) {
    const items = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([], 0);
    const _bind$3 = steps.len;
    const _bind$4 = steps.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const s = _bind$4[_];
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(items, _M0FP319moonbit_2dcommunity7rabbita4html2liGsE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, s));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web8how__boxN6constrS4909, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web8how__boxN6constrS4910, undefined, -1, undefined, label), _M0FP319moonbit_2dcommunity7rabbita4html2olGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, -1, undefined, undefined, _M0FP212pixeltessera3web8how__boxN6constrS4911, undefined, -1, undefined, items)], 2));
  }
  function _M0FP212pixeltessera3web15preview__visual() {
    let scene_buf = [0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 2, 2, 4, 4, 2, 2];
    let scene_len = 30;
    const cells = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([], 0);
    const _bind$3 = scene_len;
    const _bind$4 = scene_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const tile = _bind$4[_];
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "scene-cell tile-";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, tile);
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(cells, _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _string_builder.val, undefined, -1, undefined, ""));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4920, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4921, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4922, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4923, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "playtest / preview"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4924, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "MoonBit UI")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4925, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4926, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, cells), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4927, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4928, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4929, undefined, -1, undefined, "实时预览"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "← → 移动 · 空格 跳跃")], 2))], 3)), _M0FP319moonbit_2dcommunity7rabbita4html3divGsE(undefined, undefined, _M0FP212pixeltessera3web15preview__visualN6constrS4930, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, "画完直接预览，不用导出、也不用写控制器。")], 3))], 1));
  }
  function _M0FP212pixeltessera3web15palette__visual() {
    let names_buf = ["草地", "泥土", "石块", "水面", "橡皮"];
    let names_len = 5;
    const cards = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([], 0);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < 5) {
        const tile = i === 4 ? 0 : i + 1 | 0;
        const _tmp$3 = `showcase-card${i === 1 ? " active" : ""}`;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "swatch swatch-lg tile-";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, tile);
        const _tmp$4 = _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _string_builder.val, undefined, -1, undefined, "");
        if (i < 0 || i >= names_len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(cards, _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _tmp$3, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_tmp$4, _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web15palette__visualN6constrS4940, undefined, -1, undefined, names_buf[i])], 2)));
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15palette__visualN6constrS4941, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15palette__visualN6constrS4942, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15palette__visualN6constrS4943, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web15palette__visualN6constrS4944, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "tile palette / css"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web15palette__visualN6constrS4945, undefined, -1, undefined, ""), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "5 tiles")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web15palette__visualN6constrS4946, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, cards), _M0FP319moonbit_2dcommunity7rabbita4html3divGsE(undefined, undefined, _M0FP212pixeltessera3web15palette__visualN6constrS4947, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, "每个图块是独立 CSS 类，与 MoonBit 状态解耦。")], 3))], 1));
  }
  function _M0FP212pixeltessera3web14page__features() {
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4955, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html7articleGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4956, _M0FP212pixeltessera3web14page__featuresN6constrS4957, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4958, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4959, undefined, -1, undefined, "01 / 状态模型"), _M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4960, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("把状态、视图与交互，"), _M0FP319moonbit_2dcommunity7rabbita4html2br(undefined, undefined, undefined, undefined, -1, undefined), _M0FP212pixeltessera3web10mark__text("放进同一个模型"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4961, undefined, -1, undefined, "页面只维护一个 Model：8×5 的格子数组、当前图块、撤销与重做栈、网格开关和最近操作。视图从 Model 推导，任何按钮都只发出一个 Msg。"), _M0FP212pixeltessera3web8how__box("状态长这样", new _M0TPB5ArrayGsE(["Model：grid · selected_tile · undo_stack · redo_stack", "Msg：SelectTile / Paint / Undo / Redo / Clear / ToggleGrid", "step：纯函数，输入旧 Model 与 Msg，返回新 Model"], 3))], 4))], 1)), _M0FP319moonbit_2dcommunity7rabbita4html7articleGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4962, _M0FP212pixeltessera3web14page__featuresN6constrS4963, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web15preview__visual(), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4964, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4965, undefined, -1, undefined, "02 / 交互预览"), _M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4966, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("点一下格子，"), _M0FP212pixeltessera3web10mark__text("马上看到变化"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 3)), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4967, undefined, -1, undefined, "选择图块后点击画布格子，Rabbita 会发出 Paint(row, col) 消息；纯函数 step 生成新 Model，框架只更新发生变化的 DOM 节点。"), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4968, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web11check__icon(), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "5 个图块选项，包含空地 / 橡皮")], 2)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web11check__icon(), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "点击即可绘制，状态实时反映到统计面板")], 2)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web11check__icon(), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "桌面与窄屏布局都能操作")], 2))], 3)), _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4969, undefined, -1, "#stage", undefined, undefined, undefined, undefined, "回到工作台 ↗", -1)], 5))], 2)), _M0FP319moonbit_2dcommunity7rabbita4html7articleGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4970, _M0FP212pixeltessera3web14page__featuresN6constrS4971, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4972, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4973, undefined, -1, undefined, "03 / 消息更新"), _M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4974, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("每个操作，都是"), _M0FP319moonbit_2dcommunity7rabbita4html2br(undefined, undefined, undefined, undefined, -1, undefined), _M0FP212pixeltessera3web10mark__text("一条可追踪的消息"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4975, undefined, -1, undefined, "撤销、重做、清空、重载示例与网格开关全部走同一条更新路径；历史栈只保存格子快照，行为可预测、也方便在 MoonBit 里单独测试。"), _M0FP212pixeltessera3web8how__box("交互路径", new _M0TPB5ArrayGsE(["点击 → emit(Msg) → Rabbita 调度 → step(model, msg)", "修改格子时先把当前 grid 压入 undo_stack，再清空 redo_stack", "撤销 / 重做只交换两条栈顶快照，不触碰任何 DOM"], 3))], 4))], 1)), _M0FP319moonbit_2dcommunity7rabbita4html7articleGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4976, _M0FP212pixeltessera3web14page__featuresN6constrS4977, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web15palette__visual(), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4978, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4979, undefined, -1, undefined, "04 / 统一样式"), _M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4980, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("五块图块，"), _M0FP212pixeltessera3web10mark__text("一套统一的视觉语言"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 3)), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4981, undefined, -1, undefined, "纸张底色、1.5px 描边、黄色强调与 Fusion Pixel 字体都来自同一组 CSS 变量；图块图案用纯 CSS 渐变绘制，不引入外部图片资源。"), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4982, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web11check__icon(), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "点阵背景、像素描边卡片与纸质面板")], 2)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web11check__icon(), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "字体随页面本地打包，保留 OFL 许可")], 2)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web11check__icon(), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "MIT 许可与版权声明完整保留")], 2))], 3))], 4))], 2)), _M0FP319moonbit_2dcommunity7rabbita4html7articleGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4983, _M0FP212pixeltessera3web14page__featuresN6constrS4984, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4985, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4986, undefined, -1, undefined, "05 / 编译运行"), _M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4987, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("从 MoonBit 源码，到一个"), _M0FP319moonbit_2dcommunity7rabbita4html2br(undefined, undefined, undefined, undefined, -1, undefined), _M0FP212pixeltessera3web10mark__text("可离线打开的单页"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4988, undefined, -1, undefined, "页面使用 MoonBit 的声明式前端框架 Rabbita 构建：moonbit-community/rabbita@0.20.0。视图由 @html 构造，状态由 @rabbita.create_pure_state 管理。"), _M0FP319moonbit_2dcommunity7rabbita4html3preGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web14page__featuresN6constrS4989, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4codeGsE(undefined, undefined, undefined, undefined, -1, undefined, "cd moonbit-web\nmoon check --target js\nmoon build --target js --release\ncp _build/js/release/build/web.js app.js")], 1))], 4))], 1))], 5));
  }
  function _M0FP212pixeltessera3web12detail__item(title, body) {
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web12detail__itemN6constrS4990, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2dtGsE(undefined, undefined, undefined, undefined, -1, undefined, title), _M0FP319moonbit_2dcommunity7rabbita4html2ddGsE(undefined, undefined, undefined, undefined, -1, undefined, body)], 2));
  }
  function _M0FP212pixeltessera3web13page__details() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web13page__detailsN6constrS4993, _M0FP212pixeltessera3web13page__detailsN6constrS4994, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html6headerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web13page__detailsN6constrS4995, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web13page__detailsN6constrS4996, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("小地方，"), _M0FP212pixeltessera3web10mark__text("也做到位"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 3))], 1)), _M0FP319moonbit_2dcommunity7rabbita4html2dlGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web13page__detailsN6constrS4997, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web12detail__item("纯 MoonBit 状态", "一个 Model 包含网格、当前图块、撤销与重做栈，交互逻辑集中在 step 中。"), _M0FP212pixeltessera3web12detail__item("声明式视图", "所有元素由 Rabbita 的 @html 构造器生成，不需要手写 DOM 操作。"), _M0FP212pixeltessera3web12detail__item("单文件产物", "编译结果是一个 IIFE JavaScript 文件，直接挂到页面上的 #app 节点。"), _M0FP212pixeltessera3web12detail__item("离线可用", "字体、样式与脚本都随目录提供，不需要 Node 或在线服务即可打开。"), _M0FP212pixeltessera3web12detail__item("可撤销历史", "每次绘制前保存快照，撤销与重做互不干扰，状态面板显示剩余步数。"), _M0FP212pixeltessera3web12detail__item("图块统计", "草地、泥土、石块、水面与已绘制数量实时从 Model 推导。"), _M0FP212pixeltessera3web12detail__item("响应式布局", "桌面、平板与移动端都有对应断点，不出现横向溢出。"), _M0FP212pixeltessera3web12detail__item("许可合规", "代码采用 MIT License；Fusion Pixel 字体采用 SIL OFL 1.1 并附带许可文本。")], 8))], 2));
  }
  function _M0FP212pixeltessera3web10step__card(num, title, body) {
    return _M0FP319moonbit_2dcommunity7rabbita4html2liGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, _M0FP212pixeltessera3web10step__cardN6constrS4998, undefined, -1, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web10step__cardN6constrS4999, undefined, -1, undefined, num), _M0FP319moonbit_2dcommunity7rabbita4html2h3GsE(undefined, undefined, _M0FP212pixeltessera3web10step__cardN6constrS5000, undefined, -1, undefined, title), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web10step__cardN6constrS5001, undefined, -1, undefined, body)], 3));
  }
  function _M0FP212pixeltessera3web9page__how() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web9page__howN6constrS5005, _M0FP212pixeltessera3web9page__howN6constrS5006, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html6headerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web9page__howN6constrS5007, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web9page__howN6constrS5008, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("从空白画布到"), _M0FP212pixeltessera3web10mark__text("你的小关卡"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 3))], 1)), _M0FP319moonbit_2dcommunity7rabbita4html2olGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, -1, undefined, undefined, _M0FP212pixeltessera3web9page__howN6constrS5009, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web10step__card("01", "选一个图块", "在左侧图块面板选择草地、泥土、石块、水面或空地 / 橡皮。"), _M0FP212pixeltessera3web10step__card("02", "点一下格子", "点击画布里的任意格子，发出 Paint(row, col) 消息更新 Model。"), _M0FP212pixeltessera3web10step__card("03", "撤销或重做", "用右侧操作按钮回退与重放；历史栈会记录每一步。"), _M0FP212pixeltessera3web10step__card("04", "重载示例", "随时回到初始的 8×5 示例关卡，继续下一轮尝试。")], 4))], 2));
  }
  function _M0FP212pixeltessera3web8key__row(label, keys) {
    const badges = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([], 0);
    const _bind$3 = keys.len;
    const _bind$4 = keys.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const k = _bind$4[_];
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(badges, _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web8key__rowN6constrS5010, undefined, -1, undefined, k));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web8key__rowN6constrS5011, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web8key__rowN6constrS5012, undefined, -1, undefined, label), _M0FP319moonbit_2dcommunity7rabbita4html4spanGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web8key__rowN6constrS5013, undefined, -1, undefined, badges)], 2));
  }
  function _M0FP212pixeltessera3web10page__keys() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web10page__keysN6constrS5022, _M0FP212pixeltessera3web10page__keysN6constrS5023, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html6headerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web10page__keysN6constrS5024, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web10page__keysN6constrS5025, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("几个动作，"), _M0FP212pixeltessera3web10mark__text("一眼就懂"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 3))], 1)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web10page__keysN6constrS5026, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web10page__keysN6constrS5027, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web8key__row("选择图块", new _M0TPB5ArrayGsE(["Click"], 1)), _M0FP212pixeltessera3web8key__row("绘制格子", new _M0TPB5ArrayGsE(["Click"], 1)), _M0FP212pixeltessera3web8key__row("撤销", new _M0TPB5ArrayGsE(["Button"], 1)), _M0FP212pixeltessera3web8key__row("重做", new _M0TPB5ArrayGsE(["Button"], 1)), _M0FP212pixeltessera3web8key__row("清空 / 载入示例", new _M0TPB5ArrayGsE(["Button"], 1)), _M0FP212pixeltessera3web8key__row("显示 / 隐藏网格", new _M0TPB5ArrayGsE(["Button"], 1))], 6))], 1)), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web10page__keysN6constrS5028, undefined, -1, undefined, "当前页面只依赖鼠标与触控；所有操作都会即时更新右侧统计与最近操作日志。")], 3));
  }
  function _M0FP212pixeltessera3web12module__card(icon, title, code, body) {
    return _M0FP319moonbit_2dcommunity7rabbita4html7articleGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web12module__cardN6constrS5029, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web12module__cardN6constrS5030, undefined, -1, undefined, icon), _M0FP319moonbit_2dcommunity7rabbita4html2h3GsE(undefined, undefined, undefined, undefined, -1, undefined, title), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web12module__cardN6constrS5031, undefined, -1, undefined, code), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, undefined, undefined, -1, undefined, body)], 4));
  }
  function _M0FP212pixeltessera3web13page__modules() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web13page__modulesN6constrS5036, _M0FP212pixeltessera3web13page__modulesN6constrS5037, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html6headerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web13page__modulesN6constrS5038, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web13page__modulesN6constrS5039, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("小模块，"), _M0FP212pixeltessera3web10mark__text("拼成完整页面"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 3))], 1)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web13page__modulesN6constrS5040, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web12module__card("R", "Rabbita", "moonbit-community/rabbita", "声明式 Web UI 框架，提供组件状态、命令和增量 DOM 更新。"), _M0FP212pixeltessera3web12module__card("H", "@html 视图", "rabbita/html", "用 MoonBit 函数构造 HTML 元素与属性，不需要拼接模板字符串。"), _M0FP212pixeltessera3web12module__card("M", "Model", "grid · selected_tile · stacks", "页面的唯一事实来源，包含格子、当前图块和历史栈。"), _M0FP212pixeltessera3web12module__card("G", "Msg", "enum Msg", "描述用户意图的类型化消息：选择、绘制、撤销、重做、清空、切换网格。"), _M0FP212pixeltessera3web12module__card("S", "step", "step(model, msg) -> Model", "纯函数更新逻辑，收到旧状态和消息后返回新状态。"), _M0FP212pixeltessera3web12module__card("J", "app.js", "moon build --target js", "编译产物，单个 IIFE 脚本挂载到 index.html 的 #app 节点。")], 6))], 2));
  }
  function _M0FP212pixeltessera3web9faq__item(question, answer, open) {
    return _M0FP319moonbit_2dcommunity7rabbita4html7detailsGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web9faq__itemN6constrS5041, undefined, -1, open, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html7summaryGsE(undefined, undefined, undefined, undefined, -1, undefined, question), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, _M0FP212pixeltessera3web9faq__itemN6constrS5042, undefined, -1, undefined, answer)], 2));
  }
  function _M0FP212pixeltessera3web9page__faq() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, _M0FP212pixeltessera3web9page__faqN6constrS5046, _M0FP212pixeltessera3web9page__faqN6constrS5047, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html6headerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web9page__faqN6constrS5048, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2h2GsE(undefined, undefined, _M0FP212pixeltessera3web9page__faqN6constrS5049, undefined, -1, undefined, "你可能想问。")], 1)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web9page__faqN6constrS5050, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web9faq__item("这个页面用了什么 MoonBit 库？", "使用 moonbit-community/rabbita@0.20.0，通过 @html 构造视图、create_pure_state 管理状态；API 均通过 moon ide doc 查询并由编译器验证。", true), _M0FP212pixeltessera3web9faq__item("怎么运行这个页面？", "直接打开 moonbit-web/index.html 即可。它加载同目录的 app.js，不需要服务器，也不需要安装 Node。", false), _M0FP212pixeltessera3web9faq__item("如何修改页面内容？", "编辑 moonbit-web/main.mbt 与 page.mbt，然后执行 moon build --target js --release，并把 _build/js/release/build/web.js 复制为 app.js。", false), _M0FP212pixeltessera3web9faq__item("数据会保存到服务器吗？", "不会。这个示例的所有状态都在浏览器内存里，刷新页面会回到初始的 8×5 示例关卡。", false), _M0FP212pixeltessera3web9faq__item("为什么页面只有一个 app.js？", "MoonBit 的 JS 后端把整个程序编译成一个 IIFE 脚本，适合直接放进静态页面或 GitHub Pages。", false), _M0FP212pixeltessera3web9faq__item("许可证是什么？", "代码采用 MIT License，版权声明保留在仓库 LICENSE 与源文件头部；Fusion Pixel 字体使用 SIL OFL 1.1，许可文本位于 assets/fonts/OFL.txt。", false)], 6))], 2));
  }
  function _M0FP212pixeltessera3web12page__finale() {
    return _M0FP319moonbit_2dcommunity7rabbita4html7sectionGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web12page__finaleN6constrS5051, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web12page__finaleN6constrS5052, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2h2GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web12page__finaleN6constrS5053, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4text("你的 MoonBit 页面，值得"), _M0FP319moonbit_2dcommunity7rabbita4html2br(undefined, undefined, undefined, undefined, -1, undefined), _M0FP212pixeltessera3web10mark__text("亲手点一下"), _M0FP319moonbit_2dcommunity7rabbita4html4text("。")], 4)), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, undefined, undefined, -1, undefined, "回到工作台，选一块图块，点一下格子；然后看看它是怎么由 Model、Msg 和 step 驱动起来的。"), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web12page__finaleN6constrS5054, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, _M0FP212pixeltessera3web12page__finaleN6constrS5055, undefined, -1, "#stage", undefined, undefined, undefined, undefined, "回到工作台", -1), _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, _M0FP212pixeltessera3web12page__finaleN6constrS5056, undefined, -1, "https://github.com/PingGuoMiaoMiao/PixelTessera/tree/main/moonbit-web", _M0FP212pixeltessera3web12page__finaleN6constrS5057, _M0FP212pixeltessera3web12page__finaleN6constrS5058, undefined, undefined, "查看源码", -1)], 2))], 3))], 1));
  }
  function _M0FP212pixeltessera3web11footer__col(title, links) {
    return _M0FP319moonbit_2dcommunity7rabbita4html3navGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web11footer__colN6constrS5059, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html2h3GsE(undefined, undefined, undefined, undefined, -1, undefined, title), _M0FP319moonbit_2dcommunity7rabbita4html2ulGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, undefined, undefined, -1, undefined, undefined, links)], 2));
  }
  function _M0FP212pixeltessera3web12footer__link(href, label) {
    return _M0FP319moonbit_2dcommunity7rabbita4html2liGRP319moonbit_2dcommunity7rabbita4html4HtmlE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, _M0FP319moonbit_2dcommunity7rabbita4html1aGsE(undefined, undefined, undefined, undefined, -1, href, undefined, undefined, undefined, undefined, label, -1));
  }
  function _M0FP212pixeltessera3web12footer__text(label) {
    return _M0FP319moonbit_2dcommunity7rabbita4html2liGRP319moonbit_2dcommunity7rabbita4html4HtmlE(undefined, undefined, undefined, undefined, undefined, -1, undefined, undefined, _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, label));
  }
  function _M0FP212pixeltessera3web23page__marketing__footer() {
    return _M0FP319moonbit_2dcommunity7rabbita4html6footerGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__footerN6constrS5065, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__footerN6constrS5066, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__footerN6constrS5067, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__footerN6constrS5068, undefined, -1, undefined, "PixelTessera"), _M0FP319moonbit_2dcommunity7rabbita4html1pGsE(undefined, undefined, undefined, undefined, -1, undefined, "MoonBit × Rabbita 迷你网页示例：纯 MoonBit 状态与视图、类型化交互、离线可运行。")], 2)), _M0FP212pixeltessera3web11footer__col("页面", new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web12footer__link("#stage", "迷你工作台"), _M0FP212pixeltessera3web12footer__link("#details", "细节"), _M0FP212pixeltessera3web12footer__link("#how", "工作流"), _M0FP212pixeltessera3web12footer__link("#faq", "常见问题")], 4)), _M0FP212pixeltessera3web11footer__col("技术", new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web12footer__link("https://github.com/moonbit-community/rabbita", "Rabbita"), _M0FP212pixeltessera3web12footer__link("https://moonbitlang.com/", "MoonBit"), _M0FP212pixeltessera3web12footer__link("../index.html", "PixelTessera 主页"), _M0FP212pixeltessera3web12footer__link("../editor.html", "PixelTessera 编辑器")], 4)), _M0FP212pixeltessera3web11footer__col("许可", new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web12footer__link("../LICENSE", "MIT License"), _M0FP212pixeltessera3web12footer__link("../assets/fonts/OFL.txt", "字体许可 OFL"), _M0FP212pixeltessera3web12footer__text("Copyright (c) 2026 苹果喵喵")], 3))], 4)), _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__footerN6constrS5069, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web23page__marketing__footerN6constrS5070, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "MIT License · Copyright (c) 2026 苹果喵喵"), _M0FP319moonbit_2dcommunity7rabbita4html4spanGsE(undefined, undefined, undefined, undefined, -1, undefined, "由 MoonBit + Rabbita 编译生成 · 单页静态站点")], 2))], 1))], 2));
  }
  function _M0FP212pixeltessera3web10page__view(model, emit) {
    return _M0FP319moonbit_2dcommunity7rabbita4html3divGRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web10page__viewN6constrS5071, undefined, -1, undefined, undefined, undefined, undefined, undefined, undefined, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web23page__marketing__header(), _M0FP319moonbit_2dcommunity7rabbita4html6main__GRPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlEE(undefined, undefined, _M0FP212pixeltessera3web10page__viewN6constrS5072, undefined, -1, undefined, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita4html4HtmlE([_M0FP212pixeltessera3web21page__marketing__hero(), _M0FP212pixeltessera3web11page__stage(model, emit), _M0FP212pixeltessera3web11page__stats(), _M0FP212pixeltessera3web11page__pains(), _M0FP212pixeltessera3web16page__parts__nav(), _M0FP212pixeltessera3web14page__features(), _M0FP212pixeltessera3web13page__details(), _M0FP212pixeltessera3web9page__how(), _M0FP212pixeltessera3web10page__keys(), _M0FP212pixeltessera3web13page__modules(), _M0FP212pixeltessera3web9page__faq(), _M0FP212pixeltessera3web12page__finale()], 12)), _M0FP212pixeltessera3web23page__marketing__footer()], 3));
  }
  function _M0FP212pixeltessera3web15initial__sample() {
    return new _M0TPB5ArrayGiE([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 1, 1, 0, 3, 3, 0, 0, 1, 1, 2, 2, 2, 2, 4, 4, 2, 2, 2, 2], 40);
  }
  function _M0FP212pixeltessera3web14initial__model() {
    return new _M0TP212pixeltessera3web5Model(_M0FP212pixeltessera3web15initial__sample(), 1, new _M0TPB5ArrayGRPB5ArrayGiEE([], 0), new _M0TPB5ArrayGRPB5ArrayGiEE([], 0), true, "已载入示例关卡");
  }
  function _M0FP212pixeltessera3web10copy__ints(source) {
    const out = new _M0TPB5ArrayGiE([], 0);
    const _bind$3 = source.len;
    const _bind$4 = source.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const value = _bind$4[_];
        _M0MPC15array5Array4pushGiE(out, value);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out;
  }
  function _M0FP212pixeltessera3web11copy__stack(source) {
    const out = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
    const _bind$3 = source.len;
    const _bind$4 = source.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const grid = _bind$4[_];
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(out, _M0FP212pixeltessera3web10copy__ints(grid));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out;
  }
  function _M0FP212pixeltessera3web11empty__grid() {
    const out = new _M0TPB5ArrayGiE([], 0);
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < 40) {
        _M0MPC15array5Array4pushGiE(out, 0);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out;
  }
  function _M0FP212pixeltessera3web4step(model, msg) {
    switch (msg.$tag) {
      case 0: {
        const _SelectTile = msg;
        const _tile = _SelectTile._0;
        if (_tile < 0 || _tile >= 5) {
          return model;
        }
        return new _M0TP212pixeltessera3web5Model(model.grid, _tile, model.undo_stack, model.redo_stack, model.show_grid, `选择图块：${_M0FP212pixeltessera3web10tile__name(_tile)}`);
      }
      case 1: {
        const _Paint = msg;
        const _row = _Paint._0;
        const _col = _Paint._1;
        if (_row < 0 || (_row >= 5 || (_col < 0 || _col >= 8))) {
          return model;
        }
        const index = (Math.imul(_row, 8) | 0) + _col | 0;
        const _bind$3 = model.grid;
        if (index < 0 || index >= _bind$3.len) {
          $panic();
        }
        if (_bind$3.buf[index] === model.selected_tile) {
          return model;
        }
        const next_grid = _M0FP212pixeltessera3web10copy__ints(model.grid);
        const _bind$4 = model.selected_tile;
        if (index < 0 || index >= next_grid.len) {
          $panic();
        }
        next_grid.buf[index] = _bind$4;
        const next_undo = _M0FP212pixeltessera3web11copy__stack(model.undo_stack);
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(next_undo, _M0FP212pixeltessera3web10copy__ints(model.grid));
        const _tmp$2 = model.selected_tile;
        const _tmp$3 = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
        const _tmp$4 = model.show_grid;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "在第 ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _row + 1 | 0);
        const _p$3 = " 行第 ";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _col + 1 | 0);
        const _p$4 = " 列放置：";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP212pixeltessera3web10tile__name(model.selected_tile));
        return new _M0TP212pixeltessera3web5Model(next_grid, _tmp$2, next_undo, _tmp$3, _tmp$4, _string_builder.val);
      }
      case 2: {
        const len = model.undo_stack.len;
        if (len === 0) {
          return model;
        }
        const _bind$5 = model.undo_stack;
        const _bind$6 = len - 1 | 0;
        if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
          $panic();
        }
        const previous = _M0FP212pixeltessera3web10copy__ints(_bind$5.buf[_bind$6]);
        const next_undo$2 = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
        const _bind$7 = len - 1 | 0;
        let _tmp$5 = 0;
        while (true) {
          const i = _tmp$5;
          if (i < _bind$7) {
            const _bind$8 = model.undo_stack;
            if (i < 0 || i >= _bind$8.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(next_undo$2, _bind$8.buf[i]);
            _tmp$5 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const next_redo = _M0FP212pixeltessera3web11copy__stack(model.redo_stack);
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(next_redo, _M0FP212pixeltessera3web10copy__ints(model.grid));
        return new _M0TP212pixeltessera3web5Model(previous, model.selected_tile, next_undo$2, next_redo, model.show_grid, "撤销一步");
      }
      case 3: {
        const len$2 = model.redo_stack.len;
        if (len$2 === 0) {
          return model;
        }
        const _bind$8 = model.redo_stack;
        const _bind$9 = len$2 - 1 | 0;
        if (_bind$9 < 0 || _bind$9 >= _bind$8.len) {
          $panic();
        }
        const next_grid$2 = _M0FP212pixeltessera3web10copy__ints(_bind$8.buf[_bind$9]);
        const next_redo$2 = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
        const _bind$10 = len$2 - 1 | 0;
        let _tmp$6 = 0;
        while (true) {
          const i = _tmp$6;
          if (i < _bind$10) {
            const _bind$11 = model.redo_stack;
            if (i < 0 || i >= _bind$11.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(next_redo$2, _bind$11.buf[i]);
            _tmp$6 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const next_undo$3 = _M0FP212pixeltessera3web11copy__stack(model.undo_stack);
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(next_undo$3, _M0FP212pixeltessera3web10copy__ints(model.grid));
        return new _M0TP212pixeltessera3web5Model(next_grid$2, model.selected_tile, next_undo$3, next_redo$2, model.show_grid, "重做一步");
      }
      case 4: {
        const next_undo$4 = _M0FP212pixeltessera3web11copy__stack(model.undo_stack);
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(next_undo$4, _M0FP212pixeltessera3web10copy__ints(model.grid));
        return new _M0TP212pixeltessera3web5Model(_M0FP212pixeltessera3web11empty__grid(), model.selected_tile, next_undo$4, new _M0TPB5ArrayGRPB5ArrayGiEE([], 0), model.show_grid, "清空画布");
      }
      case 5: {
        const next_undo$5 = _M0FP212pixeltessera3web11copy__stack(model.undo_stack);
        _M0MPC15array5Array4pushGUsRP419moonbit_2dcommunity7rabbita8internal4vdom5INodeEE(next_undo$5, _M0FP212pixeltessera3web10copy__ints(model.grid));
        return new _M0TP212pixeltessera3web5Model(_M0FP212pixeltessera3web15initial__sample(), model.selected_tile, next_undo$5, new _M0TPB5ArrayGRPB5ArrayGiEE([], 0), model.show_grid, "重新载入示例关卡");
      }
      default: {
        return new _M0TP212pixeltessera3web5Model(model.grid, model.selected_tile, model.undo_stack, model.redo_stack, !model.show_grid, model.show_grid ? "隐藏网格线" : "显示网格线");
      }
    }
  }
  function _M0FP212pixeltessera3web4view(model, emit) {
    return _M0FP212pixeltessera3web10page__view(model, emit);
  }
  (() => {
    _M0MP219moonbit_2dcommunity7rabbita3App5mount(_M0FP219moonbit_2dcommunity7rabbita3new(() => {
      const _bind$3 = _M0FP219moonbit_2dcommunity7rabbita19create__pure__stateGRP212pixeltessera3web5ModelRP212pixeltessera3web3MsgE(_M0FP212pixeltessera3web14initial__model(), _M0FP212pixeltessera3web4step);
      const _model = _bind$3._0;
      const _emit = _bind$3._1;
      return _M0MP219moonbit_2dcommunity7rabbita3Val4viewGRP212pixeltessera3web5ModelE(_model, (model) => _M0FP212pixeltessera3web4view(model, _emit));
    }), "app");
  })();
})();
