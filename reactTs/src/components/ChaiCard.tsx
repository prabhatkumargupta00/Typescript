
interface CardProp{
    name : string,
    price: number,
    isSpecial? : boolean
}


const ChaiCard = ({name , price, isSpecial = false}: CardProp) => {
    return (
        <article>
            <h2>
                Name : {name} 
                <br />
                {isSpecial && <span>⭐⭐⭐⭐⭐</span>}
            </h2>
            <p>Price : {price}</p>
            <br />
        </article>
    )
}

export default ChaiCard