
import logo from "../assets/logo.png";



import { Link } from 'react-router'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartShopping , faOutdent , faXmark} from "@fortawesome/free-solid-svg-icons"





const Navbar = () => {
  return (
    <section id="header">
        <a href="#"> <img src={logo} alt="Logo"/> </a>
        
        <div>
            <ul id="navBar">
             <li><Link to="/">Home</Link></li>
             <li><Link to="/shop">Shop</Link></li>
             <li><Link to="/blog">Blog</Link></li>
             <li><Link to="/about" >About</Link></li>
             <li><Link to="/contact">Contact</Link></li>
             <li><Link id="lg_bag" to="/cart"><FontAwesomeIcon  icon={faCartShopping} /></Link></li>
             <Link href="#" id="close"><FontAwesomeIcon  icon={faXmark} /></Link>
            </ul>
            
        </div>
        <div id="mobil">
            <Link to="/cart"><FontAwesomeIcon  icon={faCartShopping} /></Link>
            <FontAwesomeIcon  icon={faOutdent} />
            

        </div>
    </section>
  )
}

export default Navbar