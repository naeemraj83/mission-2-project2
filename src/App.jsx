import { Suspense, useState } from 'react'
import Navbar from './componenets/Navbar'
import './App.css'
import Footer from './componenets/Footer'
import Body from './componenets/Body'
import Banner from './componenets/Banner'


const fetchData = async()=>{
 const res = await fetch('/public/data.json')
 return res.json();
}



function App() {
  const [count, setCount] = useState(0)
  const dataPromise = fetchData()

  return (
    <>

    <div className="">
      <Navbar></Navbar>
      
      <Suspense>
        <Body dataPromise ={dataPromise }></Body>
      </Suspense>
      <Footer></Footer>
    </div>
      
    
    </>
  )
}

export default App
