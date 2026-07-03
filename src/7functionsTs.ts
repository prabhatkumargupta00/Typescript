// a normal function
function makeChai (type: string, cups : number){
    console.log(`making ${cups} , ${type} chai`)
}

makeChai("masala", 4)

// example of a function with return type

function getChaiCupsNumber(type: string, cups : number):number{
    return  cups
} 

// example of a function with parameter type, no  return type because it can return diff values
function makeOrder (order: string){
    if(!order) return null;
    return order;
}

// example of a function with void return type, it means it will not return anything
function logChai():void{
    console.log("chai")
}


// example of a function with optional parameter, it means the parameter can be passed or not passed, if not passed then it will be undefined
function orderChai1(type?: string){
    console.log("run when no paramater passed and if passed then should be a string ")
}

// example of a function with default parameter, it means the parameter can be passed or not passed, if not passed then it will take the default value
function orderChai(type: string = "masala"){
    console.log("run when a paramater passed and if not passed then use the default value `masala` ")
}

// this is used mostly in react when we want to pass a function as a prop to a component, we can use this type of function to define the type of the function prop, it is also used in event handlers, callbacks, etc.
function createChai(order:{
    type : string,
    sugar : number,
    size : "small" | "large"
}): string{
    return "this is a string"
}

















