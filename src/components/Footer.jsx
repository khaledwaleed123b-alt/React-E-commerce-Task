import React from 'react'
import logo from "../assets/logo.png";
import { Link } from "react-router";
import app from "../assets/pay/app.jpg";
import play from "../assets/pay/play.jpg";
import pay from "../assets/pay/pay.png";
const Footer = () => {
  return (
    <>
        <footer className="section-p1 ">
        <div className="col">
            <img className="logo" src={logo} alt="Logo"/>
            <h4>Contacts</h4>
            <p><strong>Adress: </strong> 563 Welligntone Roas , Street,San Fransisco</p>
            <p><strong>Phone: </strong> +002 010 64 50 16 82 </p>
            <p><strong>Hours: </strong> 10:00 - 18:00 , Mon - Sat</p>

            <div className="folow">
                <h4>Follw Us </h4>
                <div className="icon">
                    <i className="fa-brands fa-facebook"></i>
                    <i className="fa-brands fa-twitter"></i>
                    <i className="fa-brands fa-instagram"></i>
                    <i className="fa-brands fa-youtube"></i>
                    <i className="fa-brands fa-pinterest"></i>
                </div>
            </div>
        </div>

        <div className="col">
            <h4>About</h4>
            <Link to="/about">About Us</Link>
            <Link to="/delivery">Delivery Information</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Condition</Link>
            <Link to="/contact">Contact Us</Link>
         </div>


         <div className="col">
            <h4>My Account</h4>
            <Link to="/login">Sign In</Link>
            <Link to="/cart">View Cart</Link>
            <Link to="/wishlist">My Wishlist</Link>
            <Link to="/track-order">Track My Order</Link>
            <Link to="/help">Help</Link>
         </div>

         <div className="col install">
            <h4>Install App</h4>
            <p>From App Store Or Google Play</p>
            <div className="row">
                <img src={app} alt="App Store"/>
                <img src={play} alt="Google Play"/>
            </div>
            <p>Secured Payment Gateways</p>
            <img src={pay} alt="Payment Gateways"/>

         </div>

         <div className="copyRight">
            <p>@ 2022, Tech2 etc - HTML CSS ECOMMERCE TEMPLETS</p>
         </div>


    </footer>
    </>
  )
}

export default Footer