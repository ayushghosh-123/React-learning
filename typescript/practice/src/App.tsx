
import './App.css'
import { Card } from './component/Card.tsx'
import { ChaiCard } from './component/ChaiCard.tsx'
import { ChaiList } from './component/Chailist.tsx'
import { Counter } from './component/Counter.tsx'
import { OrderForm } from './component/Orderform.tsx'
import type { Chai } from './type.ts'

const menu: Chai[] =[
  {id: 1, name: "masala", price: 30},
  {id: 2, name: "ginger", price: 25},
  {id: 3, name: "ginger", price: 45}
]

function App() {


  return (
    <>
    <ChaiCard
    name='Head'
    price={5000}/>
    <ChaiCard
    name='Head'
    price={8000}/>
    <div>
      <Counter/>
    </div>
    <div>
      <ChaiList items={menu}/>
    </div>
    <div>
      <OrderForm
      onSubmit={(order)=>{
        console.log('placed', order.name, order.cups)
      }}/>
    </div>
    <div>
      <Card
      title='chai aur Typescript'
      footer={
        <button>
          Order Now
        </button>
      }/>
    </div>
    </>
  )
}

export default App
