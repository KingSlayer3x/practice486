export function createEmitter(){
    const handlersByEvent = new Map();
    function on(eventName, handler){
        if(typeof handler !== "function"){
            throw new TypeError("handler must be a function");
        }
        const current = handlersByEvent.get(eventName) ?? [];
        handlersByEvent.set(eventName, [...current, handler]);
        return function unsubscribe(){
            const list = handlersByEvent.get(eventName) ?? [];
            handlersByEvent.set(eventName, list.filter((h) => h !== handler));
        };
    }
    function emit(eventName, payload){
        const list = handlersByEvent.get(eventName) ?? [];
        list.forEach(handler => handler(payload));
    }
    return { on , emit };
}

export function createCounter(start = 0){
    let count = start;
    return{
        increment(){
            count += 1;
        },
        decrement(){
            count -= 1;
        },
        getCount(){
            return count;
        },
    };
}

export function createCartStore(){
    let items = [];
    const events = createEmitter();
    return {
        getItems() {
            return items;
        },
        addItem(item){
            items = [...items, item];
            events.emit("change", items);
        },
        subscribe(listener){
            return events.on("change", listener);
        },
    };
}

export function makeAddToCartHandler(store, item){
    return () => store.addItem(item);
}