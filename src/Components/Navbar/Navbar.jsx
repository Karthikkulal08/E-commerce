import React from 'react';
import {Link} from 'react-router-dom';
import Navbars from "../../css/Navbars.css";
function Navbar(){
    const auth= localStorage.getItem("user")
    return(
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/" className='logo'>E-commerce</Link>
            </div>
        
            <ul className="navbar-links">
                <li>
                    <Link to="/" className='nav-links'>Home</Link>
                </li>
                <li>
                    <Link to="/products" className='nav-links'>Products</Link>
                </li>
                <li>
                    <Link to="/clearance" className='nav-links'>Clearance</Link>
                </li>
                <li>
                    <Link to="/" className='nav-links'>{auth?'LogOut':'Login'}</Link>
                </li>
                <li>
                    <Link to="/contact" className='nav-links'>Contact</Link>
                </li>
            </ul>
        </nav>
    );
}
export default Navbar;