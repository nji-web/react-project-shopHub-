import { useState,useEffect } from 'react';
import './App.css'
import Home from './Pages/Home';
import Auth from './Pages/Auth';
import Navbar from './component/Navbar';
import Checkout from './Pages/checkout';
import {Routes,Route} from 'react-router-dom';

import {AuthProvider} from './context/AuthContext';
function App() {
 return (
    <AuthProvider>
        <div className='app'>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/auth" element={<Auth/>}/>
                <Route path="/checkout"  element={<Checkout/>}/> 
            </Routes>
        </div>
    </AuthProvider>
 )
}

export default App

