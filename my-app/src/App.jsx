import { useState,useEffect } from 'react';
import './App.css'
import Home from "./Pages/Home"
import Auth from "./Pages/Auth"
import Navbar from './component/Navbar';
import Checkout from './Pages/checkout';
import {Routes,Route} from "react-router-dom";
function App() {
 return (
    <div className='app'>
        <Navbar />
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/auth" element={<Auth/>}/>
            <Route path="/checkout"  element={<Checkout/>}/> 
        </Routes>
    </div>
 )
}

export default App

