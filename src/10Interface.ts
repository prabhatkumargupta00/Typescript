interface chai{
    flavour: string,
    price : number
}

const masalaChai: chai= {
    flavour: "masala",
    price: 40
}


interface shop{
    readonly id: number,
    name : string
}

const s : shop = {id:1, name : "chaiCoffee" }
// s.id = 2      // will throw error as id is readonly property

// FUNCTIONS IN TYPESCRIPT INTERFACE
// an interface only define the structure but doesn't do the implementation

interface discountCal{
    (price: number) : number
}

// const apply50:discountCal =(p)=>{return   p*0.5  }
// or
const apply50:discountCal =(p)=>  p*0.5;


interface teaMachine{
    start():void;
    stop(): void
}

const machine: teaMachine={
    start(){
        console.log("start")
    },
    stop(){
        console.log("stop")
    }
}

// INDEX SIGNATURE 

interface chaiRatings{
    [flavour: string]: number
}

const ratings: chaiRatings={
    masala : 4,
    ginger : 5,
    nothing : 3.2
}
// interface also gets merget automatically means if there are multiple interfaces with same name but different properties still when implementing you have to satisfy all the interface.

// example
interface user{
    name : string
}
interface user{
    age : number
}
const u1 : user={
    name : "prabhat",
    age : 20 
    // if we dont provide both the values it will throw and error
}



// manually merging interfaces which has different names

interface A {a: string}
interface B {b: string}

interface C extends A,B{} // here we merget two different interface

const abcd : C ={
    a: "kuchh to hai",
    b: "ab error nahi hai"
    // if we dont provide both the values it will throw and error
}













