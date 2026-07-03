// Inference : where the file automatically detects the type 

let drink = 'chai';
let cups = Math.random()> 0.5 ? 10 : "5";

// annotate : when we explicitly define the type

let car : number = 45;
let name: string = "prabhat";
let employee : string | number ;  // the type might be any of there , also called as union