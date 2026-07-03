// // Normal objects
// const chai = {
//     name : "masala chai",
//     price : 20,
//     isHot : true
// }

// // inferred like  
// {
//     name : string;
//     price : number;
//     isHot : boolean
// }

// Objects in typescript
let tea:{
    name : string;
    price : number;
    isHot: true;
}

tea ={
    name : "ginger Tea",
    price: 23,
    isHot : true
}

// alias objects 
type Tea ={
    name : string;
    price : number;
    ingredients : string[];
}

const adrakChai : Tea ={
    name : "adrak chai",
    price : 30,
    ingredients: ["ginger", "leaves", "milk"]
}

// duck type in typescript

type cup = {size: number}
let bigCup = {size : 500, material : "steel"}
let smallCup : cup = bigCup;   // even though the material : steel is not in type cup but still the smallcup: cup  is not giving any error becaue it still get size :number ;


// this is called duck typing in typescript, it means if an object has all the properties required in a type then it will be considered as that type even if it has extra properties which are not in that type.

type brew = {brewTime : number}
const coffee = {brewTime : 5, beans : "australia"}
const chaiBrew : brew = coffee;   // still the beans property is not in type : brew but still no errro cause it has brewTime and thats enough;

// if we pass an object or data with extra properties compared to the type then it will give no error but if we pass an object or data with less properties it will surely give an error;

// example :--

type user ={
    username : string,
    password : string
}

// if we pass this one with extra properties which also consist all the properties required in type then we will get no error.
const user2 ={
    username : "prabhat",
    password : "56565657",
    id: 3
}


// if we pass this one with less properties which doesn't consist all the properties required in type then we will surely get errors.
// const user2 ={
//     username : "prabhat",
//     // password : "56565657",
//     // id: 3
// }
const u1: user = user2;

type item = {name : string, quantity : number}
type address = {street : string, pin : number}


// this is called splitting of types in typescript, it means we can split a type into multiple types and then use them to create a new type. This is useful when we want to create a new type which is a combination of multiple types.

// example :--
type order = {
    id : string,
    items : item[],
    address : address
}


// PARTIAL   vs   REQUIRED   vs   PICK  vs  OMIT    IN TYPESCRIPTS

// PARTIAL : it makes all the properties in a type optional meaning if any data or object has just one property or even blank it will not throw an errro meaning, there is no necessity to pass the the properties of a type;

// it makes all the properties in a type optional meaning if any data or object has just one property or even blank it won't throw an errro means, there is no necessity to pass the the properties of a type;

// type chai = {
//     name : string,
//     price : number
//     isHot : boolean
// }

// const updateChai = (updates : Partial<chai>){
//     console.log(updates)
// }

// updateChai({price :50 })
// updateChai({name : "masala chai"})
// updateChai({})


// REQUIRED : it makes all the properties in a type required meaning if any data or object has just one property or even blank it will throw an errro means, there is a necessity to pass the the properties of a type;

// it makes all the properties in a type necessary meaning if any data or object has oprional properties[ name? : string ] even then you have to pass all of them, otherwise it will throw an error .


// type chai = {
//     name? : string,     // optional
//     price? : number,    // optional
//     isHot? : boolean    // optional
// }

// const updateChai = (updates : Required<chai>){
//     console.log(updates)
// }

// updateChai({name : "masala chai", price :50, isHot : true})



// PICK : it allows us to pick the properties we want from a type and create a new type with those properties only, it is used when we want to use only some of the properties of a type and not all of them.


// type chai = {
    // name : string,
    // price : number,
    // isHot : boolean,
    // ingredients : string[]
// }

// type basicChaiInfo = Pick<chai, "name" | "price">

// const chaiInfo: basicChaiInfo = {
//     name : "masala",
//     price : 50,
//     // isHot : true,   // this will throw an error because isHot is not in basicChaiInfo type
// }


// OMIT : it allows us to omit the properties we don't want from a type and create a new type with those properties only, it is used when we want to use all the properties of a type except some of them.

// OMIT ka matlab hai ki hum kisi type ke kuch properties ko hata kar ek naya type bana sakte hain jisme sirf wahi properties hongi jo hum chahte hain, aur jo properties hum nahi chahte unhe hata denge. Ye tab use hota hai jab hum kisi type ke sabhi properties ko use karna chahte hain lekin kuch properties ko chhodna chahte hain.


type chaiNew ={
    name : string,
    price : number,
    isHot : boolean,
    secretIngredients : string[]
}

type publicChai = Omit<chaiNew, "secretIngredients">

const privateChai : publicChai={
    name : "masala",
    price: 59,
    isHot: true
}














