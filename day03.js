export const defaultFilters = {
searchTerm: "",
category: "All",
vegetarianOnly: false,
hideSoldOut: false,
};

// export function matchesSearch(item, searchTerm){
//     const term = searchTerm?.trim().toLowerCase();
//     if(!searchTerm) return true;
//     return (
//         item.name.toLowerCase().includes(term) ||
//         item.category.toLowerCase().includes(term)
//     );
// }

// export function matchesCategory(item, category){
//     if(!category) return true;
//     if((category === 'All') || (item.category === category)){
//         return true;
//     }
//     return false;
// }

export function matchesSearch(item, searchTerm){
    const term = searchTerm?.trim().toLowerCase();
    if(!searchTerm) return true;
    return(
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
    )
}
export function matchesCategory(item, category){
    if(!category) return true
    if(category === 'All' || item.category === category) return true;
    return false;
}

export function matchesFilters(item, filters){
    return(
        matchesSearch(item, filters.searchTerm) &&
        matchesCategory(item, filters.category) &&
        (!filters.vegetarianOnly || item.vegetarian) &&
        (!filters.hideSoldOut || item.available)
    )
}

export function filterItems(items, filters){
    return items.filter((item) => matchesFilters(item, filters))
}

export function isHidden(item, filters){
    // if(!matchesFilters(item, filters)) return true
    // return false
    return(
        !matchesSearch(item, filters.searchTerm) ||
        !matchesCategory(item, filters.category) ||
        (filters.vegetarianOnly && !item.vegetarian) ||
        (filters.hideSoldOut && !item.available)
    )
}

export function getHiddenReason(item, filters){
    if(!matchesSearch(item, filters.searchTerm)) return "search";
    if(!matchesCategory(item, filters.category)) return "category";
    if(filters.vegetarianOnly && !item.vegetarian) return "vegetarian";
    if(filters.hideSoldOut && !item.available) return "sold out";
    return null
}

export function countActiveFilters(filters){
    let count = 0;
    if(filters.searchTerm.trim() !== "") count += 1;
    if(filters.category !== "All") count += 1;
    if(filters.vegetarianOnly) count += 1;
    if(filters.hideSoldOut) count += 1;
    return count;
}
