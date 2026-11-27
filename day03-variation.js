import { matchesFilters } from "./day03.js";

export function matchesPrice(item, maxPrice){
    if(maxPrice === undefined || maxPrice === null)
        return true;
    if(item.price <= maxPrice) return item;
}

export function matchesRating(item, minRating){
    if(minRating === undefined || minRating === null)
        return true;
    if(item.rating >= minRating) return item
}

export function matchesAnyCategory(item, categories){
    if(categories.length === 0) return true;
    if(categories.includes(item.category)) return true;
    return false;
}

export function matchesFiltersExtended(item, filters){
    if(matchesFilters(item, filters) &&
        matchesPrice(item, filters.maxPrice) &&
        matchesRating(item, filters.minRating) &&
        !(filters.excludeSpicy && item.spicy))
    return true;
}