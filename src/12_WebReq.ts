// import axios, {AxiosResponse} from "axios"           // shows red quircky line
// import axios, {type AxiosResponse} from "axios"        // works fine
// it is also recommended  to import types alone like this

// to eliminate the red line from axiosResponse we have to either import types or install types if not available
// to install types we can simply run this
// npm i -D @types/library_name
// npm i -D @types/axios in this case but axios already provides types so we can just import it. (see quick fixes)


// recommended practice
import axios from "axios"
import type { AxiosResponse } from "axios"


interface Todo{
    userId: number,
    id: number,
    title : string,
    completed: boolean
}

// basic structure of axios
// axios.get("https://example.com/data").
// then(response =>{
//     console.log(response)
// })

const fetchData = async()=>{
    try {
        const response: AxiosResponse<Todo> = await axios.get("https://jsonplaceholder.typicode.com/todos/1");

        console.log("Todo", response.data)
    } catch (error : any) {
        // console.log(error.message);
        if(axios.isAxiosError(error)){
            console.log("Axios error", error.message)
            
            // FULLY OPTIONAL
            if(error.response){
                console.log(error.response.status)
            }
        }
    }
}




// response from https://jsonplaceholder.typicode.com/todos/1
// {
//     "userId": 1,
//     "id": 1,
//     "title": "delectus aut autem",
//     "completed": false
// }