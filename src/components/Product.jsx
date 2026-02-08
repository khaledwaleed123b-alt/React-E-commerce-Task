import { useState } from "react";

import f1 from "../assets/products/f1.jpg";
import f2 from "../assets/products/f2.jpg";
import f3 from "../assets/products/f3.jpg";
import f4 from "../assets/products/f4.jpg";

import n1 from "../assets/products/n1.jpg";
import n2 from "../assets/products/n2.jpg";
import n3 from "../assets/products/n3.jpg";
import n4 from "../assets/products/n4.jpg";



export default function ProductDetails() {
  const [mainImg, setMainImg] = useState(f1);
  const [qty, setQty] = useState(1);


  return (
    <>
      {/* Product Details */}
      <section id="proDeatails" className="section-p1">
        <div className="single_pro_image">
          <img src={mainImg} width="100%" alt="" />

          <div className="small-img-group">
            <div className="small-image-col">
              <img src={f1} className="small_img" alt="" onClick={() => setMainImg(f1)} width={300} />
            </div>

            <div className="small-image-col">
              <img src={f2} className="small_img" alt="" onClick={() => setMainImg(f2)} width={300} />
            </div>

            <div className="small-image-col">
              <img src={f3} className="small_img" alt="" onClick={() => setMainImg(f3)} width={300} />
            </div>

            <div className="small-image-col">
              <img src={f4} className="small_img" alt="" onClick={() => setMainImg(f4)} width={300} />
            </div>
          </div>
        </div>

        <div className="single_pro_deatails">
          <h6>Home / T-Shirt</h6>
          <h4>Men's Fashion T-Shirt</h4>
          <h2>$139.00</h2>

          <select>
            <option>Select Size</option>
            <option>XL</option>
            <option>XXL</option>
            <option>Small</option>
            <option>Large</option>
            <option>X Large</option>
          </select>

          <input
            type="number"
            value={qty}
            min="1"
            onChange={(e) => setQty(e.target.value)}
          />

          <button className="normal">Add To Cart</button>

          <h4>Product Details</h4>

          <span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id
            beatae veritatis dolor pariatur iusto autem quod dolore...
          </span>
        </div>
      </section>

      {/* Featured Products */}
      <section id="Product1" className="section-p1">
        <h2>Featured Products</h2>
        <p>Summer Collection New Modern Design</p>

        <div className="pro_container">
          <div className="pro">
            <img src={n1} alt="" />
            <div className="descreption">
              <span>adidas</span>
              <h5>Carton Astrount T-Shirts</h5>
              <div className="star">
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
              </div>
              <h4>$90</h4>
            </div>
            <button className="cart">
              <i className="fa-solid fa-cart-plus"></i>
            </button>
          </div>

          <div className="pro">
            <img src={n2} alt="" />
            <div className="descreption">
              <span>adidas</span>
              <h5>Carton Astrount T-Shirts</h5>
              <div className="star">
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
              </div>
              <h4>$90</h4>
            </div>
            <button className="cart">
              <i className="fa-solid fa-cart-plus"></i>
            </button>
          </div>

          <div className="pro">
            <img src={n3} alt="" />
            <div className="descreption">
              <span>adidas</span>
              <h5>Carton Astrount T-Shirts</h5>
              <div className="star">
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
              </div>
              <h4>$90</h4>
            </div>
            <button className="cart">
              <i className="fa-solid fa-cart-plus"></i>
            </button>
          </div>

          <div className="pro">
            <img src={n4} alt="" />
            <div className="descreption">
              <span>adidas</span>
              <h5>Carton Astrount T-Shirts</h5>
              <div className="star">
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
              </div>
              <h4>$90</h4>
            </div>
            <button className="cart">
              <i className="fa-solid fa-cart-plus"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsLetter" className="section-p1 section-m1">
        <div className="newText">
          <h4>Sign Up For NewsLetters</h4>
          <p>
            Get E-mail Updates About Our Latest Shop And{" "}
            <span>Special Offers</span>
          </p>
        </div>

        <div className="form">
          <input type="text" placeholder="Your Email Address" />
          <button className="normal">Sign Up</button>
        </div>
      </section>
    </>
  );
}
