import { useState } from 'react'
import Navbar from './componenets/Navbar'
import './App.css'
import Footer from './componenets/Footer'
import Body from './componenets/Body'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <div className="">
      <Navbar></Navbar>
      <Body className=""></Body>
      <Footer></Footer>
    </div>
      
    
    </>
  )
}

export default App
