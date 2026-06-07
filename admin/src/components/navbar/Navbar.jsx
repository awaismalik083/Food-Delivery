import React from 'react'
import {assets} from '../../assets/assets.js'
import './Navbar.css'
const Navbar = () => {
  return (
    <div className='navbar'>
      <img  className='logo' src={assets.logo} />
      <img src={assets.profile_image} className='profile' />
    </div>
  )
}

export default Navbar