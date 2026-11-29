// import { menuItems } from "./menuData.js";
export function addToCart(cart, item){
    if(!item.available){
        return cart;
    }
        const itemExist = cart.some((line) => {
            return line.id === item.id})
        if(itemExist){
            return cart.map((line) => line.id === item.id ?
                {...line, quantity: line.quantity + 1}
                : line
            );
        }
    const newLine = {id: item.id, name: item.name, price: item.price, quantity: 1};
    return [...cart, newLine]
}

export function removeFromCart(cart, id){
    return cart.filter((item) => item.id !== id)
}

export function changeQuantity(cart, id, delta){
    return cart.map((line) => (line.id === id
        ? {...line, quantity: line.quantity + delta }
        : line)).filter((line) => line.quantity > 0);
}

export function updateMenuPrice(menu, id, newPrice){
    return menu.map((item) => (item.id === id
        ? {...item, price: newPrice}
        : item)
    )
}

export function getCartTotal(cart){
     const total = cart.reduce((sum, item) =>  sum + item.price*item.quantity, 0)
     return Math.round(total *100)/100;
}

export function toCartLines(cart){
    return cart.map(
        (line) => `${line.quantity} x ${line.name} = $${(line.price * line.quantity).toFixed(2)}`
    );
}