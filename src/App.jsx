import { Suspense, useState } from 'react'
import Navbar from './componenets/Navbar'
import './App.css'
import Footer from './componenets/Footer'
import Body from './componenets/Body'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify'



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
       <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false} 
        newestOnTop={false} 
        closeOnClick 
        rtl={false} 
        pauseOnFocusLoss 
        draggable 
        pauseOnHover 
      />
    </div>
      
    
    </>
  )
}

export default App
