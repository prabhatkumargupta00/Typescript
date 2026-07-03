import { useState } from "react"
const Counter = () => {
    // const [count, setCount] = useState(0)    // without typecasting
    const [count, setCount] = useState<number>(0)    // after typecasting: ensure that useState always gets the number data types by using generics
    return (
        <div>
            <p>
                Cups ordered : {count}
            </p>
            <br />
            <button className="counter" onClick={()=>{setCount(c => c + 1)}}>Order one more item</button>
        </div>
    )
}

export default Counter