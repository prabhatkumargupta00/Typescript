// let response : any = '234';
// let numericLen: number = response.length   Here even if the response is string ("234") the suggestions after response.  will not appear for that we have to do the forceful type assertion


// forcefull type assertion : it is a concept in typescript where the type of any variable or element is annotated by the user forcefully to get all the suggestions on that element.
// example : forcefull type assertion 
let response : any = '234';
let numericLen : number = (response as string).length       // here the suggestions for string will come

type Book ={
    name : string;
}

let bookString= '{"name": "game of thrones"}'
let bookObject = JSON.parse(bookString) as Book

console.log(bookObject.name)


const inputElement = document.getElementById("username") as HTMLInputElement;

// unknown vs any in typescript

let value: any;
value = " string"
value = [4,5,6,7,7]
value = 4.6 
// value.toUpperCase();    there is no error cause any let you change the data and also let use any of the methods 


let newValue: unknown;
newValue = " string"
newValue = [4,5,6,7,7]
newValue = 4.6 
// newValue.toUpperCase();   // there is error cause unknown type let you change the data but will not let use any of the methods 
// but what if we want to do that 
if(typeof newValue === "string"){
    newValue.toUpperCase();
}


// in try-catch this cause error so how to fix that

try {
    
} catch (error) {
    //console.log(error.message)  // this will show error cause what if the error doean't have anything like message in it. to solve this we can use (error : any) for casual code but in production levl code we can do this

    if(error instanceof Error){
        console.log(error.message)
    }
    console.log(error)
}


const data : unknown = 'chai aur code';
// const strData : string  = data ;    //it shows the line error because even if the data is string but type is unknown so we have to do forcefull type assertion
const strData: string = data as string;

// type : never, in typescript

type role = "admin"| "user"| "superAdmin"

function redirectBasedOnRole(role: role): void{
    if(role === "admin"){
        console.log("Redirecting to admin dashboard.")
        return
    }
    if(role === "user"){
        console.log("Redirecting to user dashboard.")
        return
    }
    role;
    // if all the case of role (user and admin ) is used then hovering on this role will show the type never(means it will never return anything or never be anything), but if any other type of role is added in future it will automatically be assined,
    // if we add the superAdmin in type role then the never will be shown as superadmin

}


// another thing or example (a function which returns nothing or never ends )

// commented cause of infinite loop, don't wanna take any risk
// function neverReturn (): never{
//     while(true){

//     }
// }






