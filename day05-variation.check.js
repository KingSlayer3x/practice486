import { menuItems } from "./menuData.js";
import { check, deepFreeze, section, checkTrue, summary } from "./check.js";
import { addToCart } from "./day05.js";
import { addManyToCart, setNote, moveToFront } from "./day05-variation.js";
deepFreeze(menuItems);
const [m, s, e] = [menuItems[3], menuItems[6], menuItems[13]]; // pizza, salmon, espresso
section("Day 5 variation checks", () => {
const cart = deepFreeze(addManyToCart([], [m, s, m, e]));
check("addManyToCart ids", cart?.map((l) => l.id), [4, 7, 14]);
check("addManyToCart quantities", cart?.map((l) => l.quantity), [2, 1, 1]);
const noted = deepFreeze(setNote(cart, 7, "no butter"));
check("note is set", noted?.find((l) => l.id === 7)?.note, "no butter");
checkTrue("other lines are the same objects", noted?.[0] === cart[0] && noted?.[2] === cart[2]);
check("old cart has no note", cart[1].note, undefined);
const again = addToCart(noted, s);
check("adding again keeps the note", [again[1].note, again[1].quantity], ["no butter", 2]);
check("moveToFront order", moveToFront(cart, 14)?.map((l) => l.id), [14, 4, 7]);
check("moveToFront unknown id", moveToFront(cart, 99)?.map((l) => l.id), [4, 7, 14]);
checkTrue("moveToFront returns a new array", moveToFront(cart, 4) !== cart);
});
summary();
