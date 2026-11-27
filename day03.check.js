import { menuItems } from "./menuData.js";
import { check,checkTrue, summary } from "./check.js";
import {
 matchesSearch, matchesCategory, matchesFilters, defaultFilters,
filterItems, isHidden, getHiddenReason, countActiveFilters
} from "./day03.js";
console.log("Day 3 checks");
const tiramisu = menuItems[11]; // Desserts, vegetarian, SOLD OUT
const wings = menuItems[1]; // Starters, not vegetarian, available
const f = (changes) => ({ ...defaultFilters, ...changes });
const idsOf = (changes) => filterItems(menuItems, f(changes))?.map((i) => i.id);

check("matchesSearch: trim and lower case", matchesSearch(tiramisu, " TIRA "), true);
check("matchesSearch: matches the category", matchesSearch(tiramisu, "dessert"), true);
check("matchesSearch: no match", matchesSearch(tiramisu, "pizza"), false);
check("matchesSearch: empty", matchesSearch(tiramisu, ""), true);
check("matchesSearch: only spaces", matchesSearch(tiramisu, " "), true);

check("matchesCategory: All", matchesCategory(tiramisu, "All"), true);
check("matchesCategory: same", matchesCategory(tiramisu, "Desserts"), true);
check("matchesCategory: other", matchesCategory(tiramisu, "Drinks"), false);
check("matchesCategory: exact, not case-insensitive", matchesCategory(tiramisu, "desserts"), false);

check("matchesFilters: default filters", matchesFilters(tiramisu, defaultFilters), true);
check("matchesFilters: sold out + hideSoldOut", matchesFilters(tiramisu, f({ hideSoldOut: true })),false);
check("matchesFilters: wings + vegetarianOnly", matchesFilters(wings, f({ vegetarianOnly: true })),false);
check("matchesFilters: all four rules pass", matchesFilters(tiramisu, f({searchTerm: " tira", category: "Desserts", vegetarianOnly: true,})), true);

check("filterItems: default -> all 15", filterItems(menuItems, defaultFilters)?.length, 15);
check("filterItems: search pizza", idsOf({ searchTerm: "pizza" }), [4, 5, 6]);
check("filterItems: search ri (name or category)", idsOf({ searchTerm: "ri" }), [4, 7, 9, 13, 14, 15
]);
check("filterItems: search with spaces and capitals", idsOf({ searchTerm: " CAKE " }), [11]);
check("filterItems: whitespace-only search", filterItems(menuItems, f({ searchTerm: " " }))?.length, 15);
check("filterItems: vegetarian only", idsOf({ vegetarianOnly: true })?.length, 10);
check("filterItems: hide sold out", idsOf({ hideSoldOut: true })?.length, 13);
check("filterItems: both switches", idsOf({ vegetarianOnly: true, hideSoldOut: true }), [1, 3, 4, 9,
11, 13, 14, 15]);
check("filterItems: Pizza + vegetarian", idsOf({ category: "Pizza", vegetarianOnly: true }), [4, 6])
;
check("filterItems: Pizza + vegetarian + available", idsOf({
category: "Pizza", vegetarianOnly: true, hideSoldOut: true,
}), [4]);
check("filterItems: Mains + search pizza", idsOf({ category: "Mains", searchTerm: "pizza" }), []);
check("filterItems: unknown category", idsOf({ category: "Sushi" }), []);

// isHidden must always be the opposite of matchesFilters.
let mismatches = 0;
for (const searchTerm of ["", " ", "pizza", "CAKE", "xyz"]) {
for (const category of ["All", "Pizza", "Mains", "Sushi"]) {
for (const vegetarianOnly of [false, true]) {
for (const hideSoldOut of [false, true]) {
for (const item of menuItems) {
const filters = { searchTerm, category, vegetarianOnly, hideSoldOut };
if (isHidden(item, filters) !== !matchesFilters(item, filters)) mismatches++;
}
}
}
}
}
check("isHidden is the opposite of matchesFilters (1200 cases)", mismatches, 0);

check("getHiddenReason: visible", getHiddenReason(wings, defaultFilters), null);
check("getHiddenReason: sold out", getHiddenReason(tiramisu, f({ hideSoldOut: true })), "sold out");
check("getHiddenReason: vegetarian", getHiddenReason(wings, f({ vegetarianOnly: true })), "vegetarian");
check("getHiddenReason: first failing rule wins", getHiddenReason(tiramisu, f({
category: "Pizza", hideSoldOut: true,
})), "category");
check("getHiddenReason: search comes first", getHiddenReason(tiramisu, f({
searchTerm: "pizza", category: "Pizza", hideSoldOut: true,
})), "search");

check("countActiveFilters: none", countActiveFilters(defaultFilters), 0);
check("countActiveFilters: spaces and All do not count", countActiveFilters(f({ searchTerm: " " }))
, 0);
check("countActiveFilters: all four", countActiveFilters({
searchTerm: "a", category: "Pizza", vegetarianOnly: true, hideSoldOut: true,
}), 4);
check("countActiveFilters: category only", countActiveFilters(f({ category: "Mains" })), 1);
checkTrue("filters object not changed", JSON.stringify(defaultFilters) ===
'{"searchTerm":"","category":"All","vegetarianOnly":false,"hideSoldOut":false}');
check("menu still has 15 items", menuItems.length, 15);
summary();