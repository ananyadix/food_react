import React, { useState } from 'react';
import './navbar.css';
import { assets } from '../../assets/assets';

const Navbar = () => {
  const [menu,setMenu]=useState("home");
  return (
    <div className="navbar">
      <img src={assets.logo} className="logo" alt="Logo" />
      <ul className='navbar-menu'>
        <li onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</li>
        <li onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</li>
        <li onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile App</li>
        <l1 onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>Contact Us</l1>
      </ul>
      <div className='navbar-right'>
        <img src={assets.search_icon}></img>
        <div className='navbar-search-icon'>
          <img src={assets.basket_icon}></img>
          <div className='dot'>
          </div>
        </div>
        <button className='navbar-button'>Sign In</button>
      </div>
    </div>
  );
};

export default Navbar;

