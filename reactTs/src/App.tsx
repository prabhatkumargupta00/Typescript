import './App.css'
import ChaiCard from './components/ChaiCard'
import ChaiList from './components/ChaiList'
import Counter from './components/Counter'
import OrderForm from './components/OrderForm'

import type { Chai } from './types'

const menu: Chai[]=[
  {id: 1, name : "cutting", price : 15},
  {id: 2, name : "masala", price : 39},
  {id: 3, name : "ginger", price : 29},
  {id: 4, name : "lemon", price : 50}
]

function App() {

  return (
    <>
      <h1>REACT WITH TYPESCRIPT</h1>

      <div>
        <ChaiCard 
        name = "Headphones"
        price= {500}
        />
        <ChaiCard 
        name = "Smartphone"
        price= {14999}
        isSpecial = {true}
        />
        <ChaiCard 
        name = "laptop"
        price= {49999}
        isSpecial = {false}
        />
      </div>
      <hr />
      <div>
        <Counter/>
      </div>
      <hr />
      <div>
        <OrderForm 
        onSubmit={(order)=>{
          console.log("placed", order.name, order.cups)
        }}
        />
      </div>
      <hr />
      <div>
        <ChaiList items={menu}/>
      </div>
      <hr />

    </>
  )
}

export default App
