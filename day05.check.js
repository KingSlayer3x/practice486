import { menuItems } from "./menuData.js";
import { check, checkTrue, deepFreeze, section, summary } from "./check.js";
import {
addToCart, removeFromCart, changeQuantity, updateMenuPrice, getCartTotal, toCartLines
} from "./day05.js";
// Frozen data: any mutation throws "Cannot add property ... object is not extensible".
deepFreeze(menuItems);
const margherita = menuItems[3]; // id 4, $11.00
const salmon = menuItems[6]; // id 7, $18.50
const veggieSupreme = menuItems[5]; // id 6, sold out
const empty = deepFreeze([]);
let c1, c2, c3;
section("Day 5 checks: addToCart", () => {
c1 = deepFreeze(addToCart(empty, margherita));
check("first add creates a line", c1, [{ id: 4, name: "Margherita Pizza", price: 11, quantity: 1 }
]);
c2 = deepFreeze(addToCart(c1, margherita));
check("adding again increases the quantity", c2, [{ id: 4, name: "Margherita Pizza", price: 11, quantity: 2 }]);
check("the old cart is not changed", c1[0].quantity, 1);
c3 = deepFreeze(addToCart(c2, salmon));
check("a different item is added at the end", c3.map((l) => l.id), [4, 7]);
checkTrue("a new array is returned", c3 !== c2);
checkTrue("unchanged lines are the same objects", c3[0] === c2[0]);
checkTrue("sold-out items are ignored (same cart returned)", addToCart(c3, veggieSupreme) === c3);
check("line has only the 4 cart fields", Object.keys(c3[1]), ["id", "name", "price", "quantity"]);
});
section("Day 5 checks: removeFromCart", () => {
check("remove one line", removeFromCart(c3, 4)?.map((l) => l.id), [7]);
check("unknown id keeps the content", removeFromCart(c3, 99)?.map((l) => l.id), [4, 7]);
check("cart still has two lines", c3.length, 2);
});
section("Day 5 checks: changeQuantity", () => {
check("decrease by one", changeQuantity(c3, 4, -1)?.map((l) => l.quantity), [1, 1]);
check("increase by three", changeQuantity(c3, 7, 3)?.map((l) => l.quantity), [2, 4]);
check("zero removes the line", changeQuantity(c3, 4, -2)?.map((l) => l.id), [7]);
check("below zero removes the line", changeQuantity(c3, 7, -5)?.map((l) => l.id), [4]);
check("unknown id keeps the content", changeQuantity(c3, 99, 1)?.map((l) => l.quantity), [2, 1]);
const next = changeQuantity(c3, 4, 1);
checkTrue("other lines are the same objects", next?.[1] === c3[1]);
checkTrue("changed line is a new object", next?.[0] !== c3[0]);
});
section("Day 5 checks: updateMenuPrice", () => {
const next = updateMenuPrice(menuItems, 4, 12);
check("new price", next?.find((i) => i.id === 4)?.price, 12);
check("old menu keeps its price", menuItems[3].price, 11);
check("same length", next?.length, 15);
checkTrue("other items are the same objects", next?.[0] === menuItems[0] && next?.[14] === menuItems[14]);
checkTrue("updated item is a new object", next?.[3] !== menuItems[3]);
check("other fields are kept", next?.[3]?.name, "Margherita Pizza");
});
section("Day 5 checks: getCartTotal and toCartLines", () => {
check("total of two lines", getCartTotal(c3), 40.5);
check("empty cart", getCartTotal(empty), 0);
const wings = deepFreeze([{ id: 2, name: "Chicken Wings", price: 8.75, quantity: 3 }]);
check("quantity multiplies", getCartTotal(wings), 26.25);
const cents = deepFreeze([{ id: 1, name: "Test", price: 0.1, quantity: 3 }]);
check("rounded to 2 decimals (0.1 * 3 is 0.30000000000000004)", getCartTotal(cents), 0.3);
check("text lines", toCartLines(c3), ["2 x Margherita Pizza = $22.00", "1 x Grilled Salmon = $18.50"]);
check("empty cart has no lines", toCartLines(empty), []);
});
summary();