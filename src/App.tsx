import './App.css'
import Counter, { CounterProfile } from './components/Counter'
import Button from './components/Button'
import { useState } from 'react'
import TodoPage from './pages/TodoPage'

function App() {
  const [counter, setCounter] = useState(0)

  return (
    <>
    <Counter text={counter}/>
    <Button text={"Add"} 
    eventOnClick={() => {
      setCounter(counter + 1)
      }}
      />

      {counter>10? (<CounterProfile text={"Hore udah lebih dari sepuluh"}/>): (<CounterProfile text={"Belum sampai sepuluh"}/>)}

    
    <hr style={{ margin: "20px 0" }} />
      <TodoPage />
      
    </>
  )
}

export default App
