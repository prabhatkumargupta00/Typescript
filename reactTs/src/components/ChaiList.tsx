import type { Chai } from "../types"
import ChaiCard from "./ChaiCard"

interface chaiListProps{
    items : Chai[]
}

const ChaiList = ({items}: chaiListProps) => {
    return (
        <div>
            {items.map((item)=>(
                <ChaiCard
                key={item.id}
                name = {item.name}
                price = {item.price}
                isSpecial= {item.price > 30}
                />
                
            ))}
        </div>
    )
}

export default ChaiList