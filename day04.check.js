import { menuItems } from "./menuData.js";
import { check, checkTrue, section, summary } from "./check.js";
import {
createEmitter,createCounter, createCartStore, makeAddToCartHandler
} from "./day04.js";
section("Day 4 checks: createEmitter", () => {
const emitter = createEmitter();
const log = [];
emitter.on("added", (p) => log.push("first:" + p));
emitter.on("added", (p) => log.push("second:" + p));
emitter.on("removed", (p) => log.push("removed:" + p));
emitter.emit("added", "pizza");
check("handlers run in order, with the payload", log, ["first:pizza", "second:pizza"]);
emitter.emit("nobody-listens", 1);
check("emit with no listeners does nothing", log.length, 2);
emitter.emit("removed", "soup");
check("other events do not interfere", log[2], "removed:soup");
const off = emitter.on("added", (p) => log.push("third:" + p));
off();
emitter.emit("added", "salmon");
check("unsubscribe stops only that handler", log.slice(3), ["first:salmon", "second:salmon"]);
let error = null;
try {
emitter.on("added", "not a function");
} catch (e) {
error = { name: e.name, message: e.message };
}
check("on() rejects a non-function", error, { name: "TypeError", message: "handler must be a function" });
});
section("Day 4 checks: createCounter", () => {
    const a = createCounter();
const b = createCounter(10);
a.increment();
a.increment();
b.decrement();
check("counter a", a.getCount(), 2);
check("counter b starts at 10", b.getCount(), 9);
check("count is private (no public count property)", a.count, undefined);
});
section("Day 4 checks: createCartStore", () => {
const store = createCartStore();
check("starts empty", store.getItems(), []);
const seen = [];
const off = store.subscribe((items) => seen.push(items.length));
const other = [];
store.subscribe((items) => other.push(items.map((i) => i.name).join(",")));
store.addItem(menuItems[0]);
const afterFirst = store.getItems();
store.addItem(menuItems[3]);
check("listeners receive the new items", seen, [1, 2]);
check("every subscriber is notified", other, ["Bruschetta", "Bruschetta,Margherita Pizza"]);
check("old array was not changed", afterFirst.length, 1);
checkTrue("a new array each time", store.getItems() !== afterFirst);
off();
store.addItem(menuItems[4]);
check("unsubscribed listener is silent", seen, [1, 2]);
check("others still hear it", other.length, 3);
});
section("Day 4 checks: makeAddToCartHandler", () => {
const store = createCartStore();
const handler = makeAddToCartHandler(store, menuItems[6]);
check("creating the handler adds nothing", store.getItems().length, 0);
checkTrue("it returns a function", typeof handler === "function");
handler();
handler();
check("each call adds the item", store.getItems().map((i) => i.name), ["Grilled Salmon", "Grilled Salmon"]);
});
summary();