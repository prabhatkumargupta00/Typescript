// GENERICS IN TYPESCRIPT: genrics are used to create reusable components. It allows us to create a component that can work with a variety of data types rather than a single one.

function wrapArray<T>(item: T):T[]{
    return [item]
}

wrapArray("masala")
wrapArray(34)
wrapArray({})

function pair<A, B>(a: A, b: B):[A,B]{
    return [a, b]
}

// here any data type can be passed
pair("masala", "chai")
pair(45, "tea")
pair(64, {flavour:"ginger"})

interface Box<T>{
    content : T
}

const numberBox: Box<number> = { content : 34}
const numberBox1: Box<string> = { content : "must be a string"}


// USES OF GENERICS IN INTERFACES 

interface ApiResponse<T>{
    status: number,
    data : T
}
const response :ApiResponse<{flavour: string}>={
    status: 200,
    data: {flavour : "masala"}
}









