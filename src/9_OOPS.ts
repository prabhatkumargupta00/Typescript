// class chai{
//     flavour : string;
//     price : number
// }

// const masalaChai = new chai()
// masalaChai.flavour = "masala"
// masalaChai.price = 40;


//  WITH CONSTRUCTOR
// class chai{
//     flavour : string;
//     price : number;

//     constructor(flavour: string, price : number){
//         this.flavour = flavour;
//         this.price = price;
//     }
    
//     //price is not mentioned in this constructor so at obj creation it isn't required but will show a red line problem in class creation
//     // constructor(flavour: string){
//     //     this.flavour= flavour;
//     //     console.log(this)
//     // }
// }

// const masalaChai = new chai("ginger", 20)
// const masalaChai = new chai("ginger")



// class chai{
//     public flavour: string = "masala"
//     private secretIngredient : string = "secret masala"

//     reveal(){
//         return this.secretIngredient;
//     }

// }

// const c = new chai();
// // console.log(c.secretIngredient)         // cant access provate property directly
// console.log(c.reveal())         // works


class shop{
    protected shopName = "Chai corner"
}

class Branch extends shop{
    getName(){
        return this.shopName;  // totally ok
    }
}

// Another way of declaring private properties

// class wallet {
//     #balance : number = 100;        // # at the starting means private

//     getBalance (){
//         return this.#balance;
//     }
// }

// const w = new wallet()
// // console.log(w.#balance )      // wrong
// console.log(w.getBalance())   // right


// READ ONLY PROPERTIES 
// class cup{
//     readonly capacity : number = 300;

//     constructor (capacity : number){
//         this.capacity = capacity;
//     }
// }

//  GETTER AND SETTER IN TYPESCRIPT

// class modernChai {
//     // this is a convention that we use _ underscore for private variables 

//     private  _sugar = 2;
//     get sugar(){
//         return this._sugar;
//     }
//     set sugar(value: number){
//         if(value > 5 ){
//             // throw new Error("Too sweet")
//             console.log("Too sweet.")
//         }else{
//             this._sugar = value;
//         }
        
//     }
// }

// const c = new modernChai()
// c.sugar= 4;
// console.log(c.sugar)


//  STATIC KEYWORD  : static property is a property of the class and not of the object. So we can access it without creating an object of the class. all teh static properties are shared among all the objects of the class but they are not accessible by the objects of the class but only by the class itself. 

// class ekChai{
//     static shopName = "Chaicoffee"

//     constructor(public flavour: string){}
// }
// console.log(ekChai.shopName)

//  ABSTRACT CLASSES : abstract classes are classes that cannot be instantiated directly. They can only be extended by other classes. They can have abstract methods which must be implemented by the derived classes. otherwise it will show an error.

abstract class Drink{
    abstract make():void;
}

// abstract keyword simply used to ensure the the abstract function must be created in the inheritec class
class myChai extends Drink{
    make(){
        console.log("Brewing chai");
    }
}


// composition : composition is a design pattern in which a class is composed of one or more objects of other classes. It is a way to achieve code reusability and to create complex objects from simpler ones.

class heater{
    heat(){}
}

class chaiMaker{
    constructor(private heater: heater){}   

    make(){
        this.heater.heat();
        console.log("Making chai");
    }
}

// You create the heater first (it exists on its own)
const myHeater = new heater(); 

// You "inject" (plug in) the heater when making the chai maker
const myChaiMaker = new chaiMaker(myHeater);
myChaiMaker.make(); // Making chai

function createChaiMaker() {
    const myHeater = new heater(); 
    return new chaiMaker(myHeater);
}

