import { menuItems } from "./menuData.js";
import { check, summary } from "./check.js";
import { defaultFilters } from "./day03.js";
import {
matchesPrice, matchesRating, matchesAnyCategory, matchesFiltersExtended
} from "./day03-variation.js";
console.log("Day 3 variation checks");
const idsWhere = (test) => menuItems.filter(test).map((i) => i.id);
const ext = (changes) => idsWhere((i) => matchesFiltersExtended(i, { ...defaultFilters, ...changes }
));
check("price up to 6", idsWhere((i) => matchesPrice(i, 6)), [3, 13, 14, 15]);
check("price: boundary is included", idsWhere((i) => matchesPrice(i, 3.5)), [13, 14, 15]);
check("price: undefined = no limit", idsWhere((i) => matchesPrice(i, undefined)).length, 15);
check("price: null = no limit", idsWhere((i) => matchesPrice(i, null)).length, 15);

check("rating at least 4.5", idsWhere((i) => matchesRating(i, 4.5)), [4, 5, 7, 8, 11, 12]);
check("rating at least 4.9", idsWhere((i) => matchesRating(i, 4.9)), [11]);
check("rating: undefined = no limit", idsWhere((i) => matchesRating(i, undefined)).length, 15);

check("categories: Starters and Drinks", idsWhere((i) => matchesAnyCategory(i, ["Starters", "Drinks"
])), [1, 2, 3, 13, 14, 15]);
check("categories: empty array = all", idsWhere((i) => matchesAnyCategory(i, [])).length, 15);

check("extended: nothing set", ext({}).length, 15);
check("extended: max 10, no spicy", ext({ maxPrice: 10, excludeSpicy: true }), [1, 3, 11, 12, 13, 14
, 15]);
check("extended: rating, available, vegetarian", ext({
minRating: 4.5, hideSoldOut: true, vegetarianOnly: true,
}), [4, 11]);
check("extended: price + rating + Starters", ext({ maxPrice: 10, minRating: 4.2, category: "Starters" }), [1]);
check("extended: old filters still work", ext({ excludeSpicy: true, searchTerm: "pizza" }), [4, 6]);
summary();
