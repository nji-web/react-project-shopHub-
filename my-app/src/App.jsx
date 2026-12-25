import { useState,useEffect } from 'react'
import './App.css'

function App() {
  const [showCounter , setShowCounter] = useState(0);
  return (
    <div>
        <cleanUpExample/>
     </div>
  )
}

export default App

function cleanUpExample(){
const [X, setX] = useState(0);

useEffect(() =>{
    function handleMove(e){
    setX(e.clientX);

  }
  window.addEventListener("mousemove",handleMove);

  return () =>{
    window.removeEventListener("mousemove",handleMove);
  }
    },[]);
    return <p>House X: {x}</p>;

}