import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import Placeorder from './pages/PlaceOrder/Placeorder';
import Footer from './Footer/Footer';
import LoginPopup from './LoginPopup/LoginPopup';
import Verify from './pages/verify/Verify';
import myOrders from './pages/myOrders/myOrders';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <div className='app'>
        {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<Placeorder />} />
          <Route path='/verify' element={<Verify/>}/>
          <Route path='/myorders' element={<myOrders/>}/>
          
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
