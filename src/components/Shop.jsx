
import { useNavigate } from "react-router-dom";

import f1 from "../assets/products/f1.jpg";
import f2 from "../assets/products/f2.jpg";
import f3 from "../assets/products/f3.jpg";
import f4 from "../assets/products/f4.jpg";
import f5 from "../assets/products/f5.jpg";
import f6 from "../assets/products/f6.jpg";
import f7 from "../assets/products/f7.jpg";
import f8 from "../assets/products/f8.jpg";

import n1 from "../assets/products/n1.jpg";
import n2 from "../assets/products/n2.jpg";
import n3 from "../assets/products/n3.jpg";
import n4 from "../assets/products/n4.jpg";
import n5 from "../assets/products/n5.jpg";
import n6 from "../assets/products/n6.jpg";
import n7 from "../assets/products/n7.jpg";
import n8 from "../assets/products/n8.jpg";

export default function Shop() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero */}
      <section id="page_header">
        <h2>#StayHome</h2>
        <p>Save More With Coupons & Up To 70% Off!</p>
      </section>

      {/* Products */}
      <section id="Product1" className="section-p1">
        <div
          className="pro_container"
          onClick={() => navigate("/product")}
        >

          <div className="pro">
            <img src={f1} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>

          <div className="pro">
            <img src={f2} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>

          <div className="pro">
            <img src={f3} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>

          <div className="pro">
            <img src={f4} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>

                  <div className="pro">
            <img src={f5} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>




                    <div className="pro">
            <img src={f6} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>





                    <div className="pro">
            <img src={f7} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>





                    <div className="pro">
            <img src={f8} alt="" />
            <div className="descreption">
              <span>adidas</span>
              <h5>Carton Astrount T-Shirts</h5>
              <div className="star">
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
              </div>
              <h4>$90</h4>
            </div>
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>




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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>




          
                    <div className="pro">
            <img src={n5} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>




          
                    <div className="pro">
            <img src={n6} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>




          
                    <div className="pro">
            <img src={n7} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>




          
                    <div className="pro">
            <img src={n8} alt="" />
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
            <a href="#"><i className="fa-solid fa-cart-plus cart"></i></a>
          </div>






          {/* كمّل بنفس النمط لباقي المنتجات */}
          
        </div>
      </section>

      {/* Pagination */}
      <section id="Pagination" className="section-p1">
        <a href="#">1</a>
        <a href="#">2</a>
        <a href="#"><i className="fa-solid fa-arrow-right"></i></a>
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
