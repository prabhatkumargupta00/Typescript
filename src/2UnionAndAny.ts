// Unions : when more that one type is defined for any variable , these types can be anything 

let subCount : number | string = "1M";

let apiRequestStatus : "pending" | "success" | "error" = "pending";

// apiRequestStatus = "done";  ERORR: cause done is not in the types 
apiRequestStatus = "success" ;     // no error cause success is in the types  "pending" | "success" | "error"


const orders = ["11", "34", "28" , "89"]

// let currentOrder ;          // if we dont pass any type it will be any automatically
// Here the valueof currentOrder could be undefined if the order doesn't match so we should either use type as any or include undefined as a type
// but in TS we must avoid using any so we include "undefined" as a type

let currentOrder : string | undefined;

for(let order of orders){
    if(order === "28"){
        currentOrder = order;
        break
    }
}
console.log(currentOrder)