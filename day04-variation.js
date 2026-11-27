import { createEmitter } from "./day04.js";

export function once(fn){
    let hasBeenCalled = false;
    let result;
    return function(...args){
        if(!hasBeenCalled){
            hasBeenCalled = true;
            result = fn(...args);
        }
        return result;
    }
}

export function createStepCounter(start=0, step=1){
    return{
        increment(){
            start += step;
        },
        decrement(){
            start -= step;
        },
        getCount(){ return start;}
    };
}

export function createStore(initialState){
    const emitter = createEmitter();
    let state = initialState;
    const eventName ="change";
    return{
        getState(){ return state;},
        setState(valueOrUpdater){
            state = typeof valueOrUpdater === 'function'
            ? valueOrUpdater(state)
            : valueOrUpdater;
            emitter.emit(eventName, state);
        },
        subscribe(listener){
            return emitter.on(eventName, listener);
        }
    }
}