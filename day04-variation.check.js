import { check, section, summary } from "./check.js";
import { once, createStepCounter, createStore } from "./day04-variation.js";
section("Day 4 variation checks", () => {
let calls = 0;
const f = once((x) => { calls += 1; return x * 2; });
const first = f(21);
const second = f(100);
check("once: runs one time", calls, 1);
check("once: later calls return the first result", [first, second], [42, 42]);
});
section(" (continued)", () => {
const c = createStepCounter(10, 5);
c.increment();
c.increment();
c.decrement();
check("step counter", c.getCount(), 15);
check("step defaults to 1", (() => { const d = createStepCounter(); d.increment(); return d.getCount(); })(), 1);
});
section(" (continued)", () => {
const store = createStore(0);
const seen = [];
const off = store.subscribe((s) => seen.push(s));
store.setState(5);
store.setState((prev) => prev + 1);
store.setState((prev) => prev + 1);
check("setState with value and with updater", store.getState(), 7);
check("subscribers see each new state", seen, [5, 6, 7]);
off();
store.setState(0);
check("unsubscribed", seen, [5, 6, 7]);
const obj = createStore({ n: 1 });
obj.setState((prev) => ({ ...prev, n: prev.n + 1 }));
check("object state", obj.getState(), { n: 2 });
});
summary();
