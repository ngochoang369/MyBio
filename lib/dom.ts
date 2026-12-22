let ctl = new AbortController();
const cleanups: Array<() => void> = [];

/** addEventListener tự gỡ khi gọi disposeAll(): L(el).addEventListener(...) */
export const L = (target: any) => ({
  addEventListener(type: string, fn: any, opts?: boolean | AddEventListenerOptions) {
    const o = typeof opts === 'object' ? opts : { capture: !!opts };
    target.addEventListener(type, fn, { ...o, signal: ctl.signal });
  },
});

export const onCleanup = (fn: () => void) => void cleanups.push(fn);

export function disposeAll() {
  ctl.abort();
  ctl = new AbortController();
  cleanups.splice(0).forEach((fn) => fn());
}
