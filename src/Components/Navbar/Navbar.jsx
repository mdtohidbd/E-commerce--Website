import React, { useState, useContext, useEffect } from 'react';
import "./Navbar.css";
import logo from "../../assets/logo.webp";
import cart_icon from "../../assets/cart_icon.png";
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
    const [menu, setMenu] = useState("home");
    const [scrolled, setScrolled] = useState(false); // স্ক্রল চেক
    const { getTotalCartItems } = useContext(ShopContext);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) { // স্ক্রল ৫০px হলে
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="nav-logo">
                <img src={logo} alt="Logo" height="50px" />
                <p>Shopify</p>
            </div>
            <ul className='nav-menu'>
                <li onClick={() => setMenu("home")}>
                    <Link to="/" style={{ textDecoration: "none", color: "#171717" }}>Home</Link>
                    {menu === "home" && <hr />}
                </li>
                <li onClick={() => setMenu("mens")}>
                    <Link to="/mens" style={{ textDecoration: "none", color: "#171717" }}>Men</Link>
                    {menu === "mens" && <hr />}
                </li>
                <li onClick={() => setMenu("womens")}>
                    <Link to="/womens" style={{ textDecoration: "none", color: "#171717" }}>Women</Link>
                    {menu === "womens" && <hr />}
                </li>
                <li onClick={() => setMenu("kids")}>
                    <Link to="/kids" style={{ textDecoration: "none", color: "#171717" }}>Kids</Link>
                    {menu === "kids" && <hr />}
                </li>
            </ul>
            <div className="nav-login-cart">
                <Link to="/login"><button>Login</button></Link>
                <Link to="/cart"><img src={cart_icon} alt="Cart" height="40px" /></Link>
                <div className="nav-cart-count">{getTotalCartItems()}</div>
            </div>
        </div>
    );
}

export default Navbar;
