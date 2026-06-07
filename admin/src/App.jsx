import React from 'react';
import Navbar from './components/navbar/Navbar.jsx';
import Sidebar from './components/sidebar/Sidebar.jsx';
import { Route, Routes } from 'react-router-dom';
import Add from './pages/add/Add.jsx';
import List from './pages/List/List.jsx';
import Orders from './pages/orders/Orders.jsx';
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'; // Ensure you have a CSS file for styling your App component

const App = () => {
  const url = "http://localhost:4000"
  return (
    <div>
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
          <Route path='/Add' element={<Add url={url} />} />
          <Route path='/List' element={<List url={url} />} />
          <Route path='/Orders' element={<Orders url={url} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
