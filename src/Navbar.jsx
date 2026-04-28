import React from 'react'
import "./App.css";

import { NavLink } from 'react-router-dom'

import Userinfo from "./Userinfo.jsx";
function Navbar() {
    return (
        <div className='navbarwrapper'>
            <div className='logosection'>
                <img src='https://th.bing.com/th/id/OIP.MUXFMLX2DPJmH4lx81TEsAHaEK?w=280&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
                    alt='logo'
                    height={80}
                    width={80}></img>
            </div>
            <div className='navmenu'>
                <NavLink to='/' className="NavLink">Home</NavLink>
                <NavLink to='/contact' className="NavLink">Contact us</NavLink>
                <NavLink to='/aboutus' className="NavLink">About us</NavLink>
                {/* <NavLink to='/create' className="NavLink"> us</NavLink> */}
            </div>
            <div className='profile'>
                
                <Userinfo>
                    
                </Userinfo>
            </div>
        </div>
    )
}

export default Navbar
