import { useState } from 'react'
import Home from './Pages/Home'


function App() {
  const [count, setCount] = useState(0)

  return (
   <div className='h-screen relative  overflow-hidden' >
    <img className='bg-contain absolute w-full h-full bg-no-repeat bg-center' src=" https://images.unsplash.com/photo-1771967141873-8b714205f4bd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
 <div className="relative ">
        <Home />
      </div>
   </div>
  )
}

export default App
