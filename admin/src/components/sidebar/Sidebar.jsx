import React from 'react';
import './Sidebar.css';
import { assets } from '../../assets/assets';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className='sidebar'>
      <div className="sidebar-options">
        <NavLink to='/Add' className="sidebar-option">
          <img src={assets.add_icon} alt="Add Icon" />
          <p className='add-items'>Add Items</p>
        </NavLink>
        <NavLink to='/List' className="sidebar-option">
          <img src={assets.order_icon} alt="List Icon" />
          <p className='add-items'>List Items</p>
        </NavLink>
        <NavLink to='/Orders' className="sidebar-option">
          <img src={assets.order_icon} alt="Order Icon" />
          <p className='add-items'>Orders</p>
        </NavLink>
      </div>
    </div>
  );
}

export default Sidebar;
