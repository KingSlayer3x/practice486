import { addToCart } from "./day05.js";

export function addManyToCart(cart, items){
    return items.reduce((current,item) => addToCart(current, item), cart);
}

export function setNote(cart, id, text){
    return cart.map((line) => line.id === id ? {...line, note: text} : line)
}

export function moveToFront(cart, id){
    const item = cart.find((line) => line.id === id)
    if(item){
        return [item, ...cart.filter((line) => line.id !== id)]
    } else {
        return cart;
    }
}