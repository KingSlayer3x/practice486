export function getCategoryTotals(items){
    return items.reduce((count, item) => {
        // console.log(item.price)
        count[item.category] = (count[item.category] || 0) + item.price;
        return count;
    },{})
}

export function getPriceRange(items){
    if(items.length === 0) return undefined;
    return items.reduce((acc, item) =>{
        acc.min = Math.min(acc.min, item.price);
        acc.max = Math.max(acc.max, item.price);
        return acc;
    },{min: Infinity, max: -Infinity})
}

export function groupNamesByCategory(items){
    return items.reduce((acc, item) => {
        acc[item.category] = [...(acc[item.category] || []), item.name];
        return acc;
    }, {})
}

// export function hasCheapSpicyItem(items, maxPrice){
//     return items.some((item) => item.spicy && item.price <= maxPrice)
// }

export function hasCheapSpicyItem(items, maxPrice){
    return items.some((item) => item.spicy && item.price <= maxPrice)
}