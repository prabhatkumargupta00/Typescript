// Typenarrowing : typenarrowing means giving different return statement based on the input type, means input type can be different so does the output should be 

function getChai(kind: string | number) {
    if(typeof kind === "string"){
        return `Making ${kind} chai`;
    }
    return `Chai order: ${kind}`
}

// console.log(getChai(56))
// console.log(getChai("masala"))

function serveChai (msg? : string){
    if(msg){
        return `serving ${msg}`
    }
    return `Serving default masala chai`
}
// console.log(serveChai("masala with crunchy"))
// console.log(serveChai())

// Exhaustic checks 
function orderChai(size: 'small'| 'medium'|'large' | number){
    if(size === "small"){
        return `small cutting chai...`
    }
    if(size ==="medium" || size ==="large"){
        return `make extra chai...`
    }
    return `chai number #${size}`
}

// console.log(orderChai("small"))
// console.log(orderChai(5))


class kulhadChai{
    serve(){
        return `Serving kulhad chai`
    }
}
class cutting{
    serve(){
        return `Serving cutting chai`
    }
}

function serve(chai: kulhadChai | cutting){
    if(chai instanceof kulhadChai){
        return chai.serve();
    }
}

// custom made type
type chaiOrder ={
    type : string,
    suger : number
}

function isChaiOrder (obj: any ) : obj is chaiOrder{
    return(
        typeof obj === "object" &&
        obj != null &&
        typeof obj.type === "string" &&
        typeof obj.suger === "number"
    )
}

function serveOrder (item : chaiOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with ${item.suger}g suger.`
    }
    return `serving custom chai : ${item}`
} 


// making more custom types by typenarrowing 

type masalaChai = {type : "masala", spicelevel : number};
type gingerChai = {type : "ginger", ginger : number};
type elaichiChai = {type : "elaichi", aroma : number};

// here we have made type chai by using typenarrowing 
type chai = masalaChai | gingerChai | elaichiChai

function makeChai(order : chai){
    switch(order.type){
        case "masala":
            return `masala chai `
            break;
        case "ginger":
            return `ginger chai`
            break;
        case "elaichi":
            return `elaichi chai`
            break;

    }
}

function brew(order : masalaChai | gingerChai){
    if('spicelevel'  in order){
        // do something for masala chai
    }
}


function isStringArray(arr: unknown) : arr is string[]{
    return true;
}

