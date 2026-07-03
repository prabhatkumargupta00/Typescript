import { useState } from "react"

interface OrderFormProps {
    onSubmit(order:{name: string, cups: number}):void,

}
const OrderForm = ({onSubmit}:OrderFormProps) => {

    const [name ,setName] = useState<string>("masala")
    const [cups, setCups] = useState<number>(1)

    function handleSubmit(e : React.SubmitEvent<HTMLFormElement>){
        e.preventDefault()
        onSubmit({name, cups});
    }
    
    return (
        <form onSubmit={handleSubmit}>
            <label>Chai name</label>
            <input
                type="text"
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setName(e.target.value);
                }}
            />
            <label>Cups</label>
            <input
                type="number"
                value={cups}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    // setCups(e.target.value);  will throw error as : Argument of type 'string' is not assignable to parameter of type number
                    setCups(Number(e.target.value));    // No errro now and 0 is for extra safety
                }}
            />
            <button className="counter">Submit form</button>
        </form>
    );
}

export default OrderForm