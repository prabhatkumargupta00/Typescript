const chaiFlavours : string[] = ["masala", "ginger", "lemon"]
// OR
const chaiFlavours1 : Array<string> = ["masala", "ginger", "lemon"]


const chaiPrices : number[] = [56,67,77]
//OR
const chaiPrices1 : Array<number> = [56,67,77]


type chai={
    name : string,
    price : number
}

const menu : chai[]=[
    {name : "masala", price: 34},
    {name : "ginger", price: 90},
    {name : "lemon", price: 100},
]

menu.push({name : "halka", price: 10})         // push allows 


// Readonly array ---------------------------------
const cities: readonly string []=[
    "delhi", "siwan", "bhopal"
]

// cities.push("Pune")     // throws error

// MULTIDIMENSIONAL ARRAY---------------------------------------

const table : number[][] =[
    [3,3,4],
    [6,7,8],
    [8,9,0,4,3]
]

// TUPLES-----------------------------------------
let chaiTuple : [string , number]

chaiTuple = ["masala", 38]
// chaitupleError = [ 20 ,"masala"]     //it will cause error cause tuples must also follow the heirarchy

let  userData : [string, number, string]
userData = ["prabaht ", 19, "bihar"]

// READ ONLY TUPLES------------------------------------------

// works because not read only
// let year :  [number, number]= [45,45]
// year[0] = 56;

// doesn't work because of read only
let year : readonly [number, number]= [45,45]
// year[0] = 56;

//  NAMED TUPLE
let chaiItems :[name: string, price : number]= ["masala", 78]


// ENUMS ----------------------------------------

enum cupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = cupSize.LARGE;

// if no value provided it will be incremented automatically for the next properties
enum status{
    PENDING = 100,
    SERVED,         // 101
    CANCELLED       // 102
}

enum chaiType{
    MASALA = "masaal",
    GINGER = "ginger"
}
function makeChai(type: chaiType){
    console.log(`making ${type}`)
}
// only pass values from enum otherwise , errro
makeChai(chaiType.GINGER)
// makeChai("masala")       // it will throw error

// HETROGENOUS VALUES PROBLEM : it says the in an enum all the values should be of same datatype. it wont give an error if used but it is just a standard practive to reduce bugs.

// not a good practice becaue it has multiple data types inside of it
enum randomEnum {
    ID = 1,
    NAME = "prabhat"
}

// UNCHANGABEL ENUM FOR SAFETY SO THAT IT CAN'T BE CHANGED IN FUTURE
// it is rare but still used 
const enum sugars {
    LOW = 1,
    HIGH = 2, 
    VERYHIGH = 3
}
const s = sugars.VERYHIGH;


let t :[string , number] = ['siwan', 29]
t.push("bihar")         // wont throw any errro because deep inside it is an array and thing can be pushed in an array.so keep in mind to not do something like this













