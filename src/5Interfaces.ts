type chaiOrder = {
    type: string;
    sugar : number; 
    strong: boolean
}


function makeChai(order: {type: string; sugar : number; strong: boolean}){
    console.log(order)
}

function serveChai(order: {type: string; sugar : number; strong: boolean}){
    console.log(order)
}


type teaRecipe = {
    water : number;
    milk : number;
}
// this class throws no error because we can use either interface or type(should be structured like an object, but when the types are hard coded or not in an object structure then we need the interfaces)
// class masalaChai implements teaRecipe{
//     water = 100;
//     milk = 40;
// }

// type cupsize= "small" | "large";      // this is hard coded (CALLED LITERAL TYPES) so if we try to implement a class using this, it will throw and error and to solve that error we have to use interfaces.

// class chai implements cupsize{
//     size: "small"
// }

// the upper code throws an errro so now lets use interface for the same thing without having any errro
interface cupsize{                  // now it will work fine
    size: "small" | "large";
}

class chai implements cupsize{
    size: "small" | "large" = "small";      // now it works fine 
}

// another example which is not supported as type but with interface

// code block using type which cause problem
// type response = {ok: boolean} | {ok: boolean};

// class myResponse implements response{
//     ok: true;
// }

// when we use union{ "a" | "b"} like this we can either get a or b but what if we want both then we can use &

// type teaType = "ginger" | "masala"| "lemon"

// // here any of the three option should be provided not multiple (work like or operator)
// function orderChai(tea:teaType ){
//     console.log(tea)
// }

type baseChai = {teaLeaves : number}
type extra = {masala: number}

type masalaChai = baseChai & extra;             // now you have to provide both (works like and operator)

// here both the values Tealeaves and masala is required
const cup: masalaChai = {
    teaLeaves: 2,
    masala : 1
}


//Optional value : for a case when it might be give or might be not, in that case we can use "?"

type user ={
    username: string;
    bio? : string
}

// it will work anyway, doesn't matter if bio is provided or not
const u1 = {username : "prabhat"}
const u2 = {username : "prince", bio: "Homelander"}

// Read only values: there are some value which should be readonly then we use this keyword,to make a value readonly you need to add a read only keyword before it and it can be initialized only one time

type config= {
    readonly appName : string
    version : number
}
const cfg: config = {
    appName : "closetflow",
    version : 1
}

// now if we try to change the appname it will show an error cause appname is readonly
// cfg.appName = "QuickUrl"   // show error cause it is readonly
cfg.version = 2;          // no error cause it is not in readonly and can be changed multiple times














