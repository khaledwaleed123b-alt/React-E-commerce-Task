
import f1 from "../../assets/features/f1.png";
import f2 from "../../assets/features/f2.png";
import f3 from "../../assets/features/f3.png";
import f4 from "../../assets/features/f4.png";
import f5 from "../../assets/features/f5.png";
import f6 from "../../assets/features/f6.png";
import n1 from "../../assets/products/n1.jpg";
import n2 from "../../assets/products/n2.jpg";
import n3 from "../../assets/products/n3.jpg";
import n4 from "../../assets/products/n4.jpg";
import n5 from "../../assets/products/n5.jpg";
import n6 from "../../assets/products/n6.jpg";
import n7 from "../../assets/products/n7.jpg";
import n8 from "../../assets/products/n8.jpg";
import product1 from "../../assets/products/f1.jpg";
import product2 from "../../assets/products/f2.jpg";
import product3 from "../../assets/products/f3.jpg";
import product4 from "../../assets/products/f4.jpg";
import product5 from "../../assets/products/f5.jpg";
import product6 from "../../assets/products/f6.jpg";
import product7 from "../../assets/products/f7.jpg";
import product8 from "../../assets/products/f8.jpg";



export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="hero">
    
        <h4>Trade-In-Offer</h4>
        <h2>Super Value Deals</h2>
        <h1>On All Products</h1>
        <p>Save More With Coupons & Up To 70% Off!</p>
        <button>Shop Now</button>
        
      </section>

      {/* Features */}
      <section id="Features" className="section-p1">
        {[
          ["f1.png","Free Shipping"],
          ["f2.png","Online Order"],
          ["f3.png","Save Money"],
          ["f4.png","Promotions"],
          ["f5.png","Happy Sell"],
          ["f6.png","24/7 Support"],
        ].map((f, i) => (
          <div className="fe-box" key={i}>
            <img src={i === 0 ? f1 : i === 1 ? f2 : i === 2 ? f3 : i === 3 ? f4 : i === 4 ? f5 : f6} alt={f[1]} />
            <h6>{f[1]}</h6>
          </div>
        ))}
      </section>

      {/* Featured Products */}
      <section id="Product1" className="section-p1">
        <h2>Featured Products</h2>
        <p>Summer Collection New Modern Design</p>

        <div className="pro_container">
          {[1,2,3,4,5,6,7,8].map((n) => (
            <div className="pro" key={n}>
              <img src={n === 1 ? n1 : n === 2 ? n2 : n === 3 ? n3 : n === 4 ? n4 : n === 5 ? n5 : n === 6 ? n6 : n === 7 ? n7 : n8} alt={`Product ${n}`} />
              <div className="descreption">
                <span>adidas</span>
                <h5>Carton Astronaut T-Shirts</h5>
                <div className="star">
                  {[...Array(5)].map((_,i)=>(
                    <i key={i} className="fa fa-star"></i>
                  ))}
                </div>
                <h4>$90</h4>
              </div>
              <i className="fa-solid fa-cart-plus cart"></i>
            </div>
          ))}
        </div>
      </section>

      {/* Banner */}
      <section id="bannar" className="section-m1">
        <h4>Repair Services</h4>
        <h2>Up To <span>70% Off</span> - All T-Shirts & Accessories</h2>
        <button className="normal">Explore More</button>
      </section>

      {/* New Arrivals */}
      <section id="Product2" className="section-p1">
        <h2>New Arrivals</h2>
        <p>Summer Collection New Modern Design</p>

        <div className="pro_container">
          {[1,2,3,4,5,6,7,8].map((n) => (
            <div className="pro" key={n}>
              <img src={n === 1 ? product1 : n === 2 ? product2 : n === 3 ? product3 : n === 4 ? product4 : n === 5 ? product5 : n === 6 ? product6 : n === 7 ? product7 : product8} alt={`Product ${n}`} width={300} />
              <div className="descreption">
                <span>adidas</span>
                <h5>Carton Astronaut T-Shirts</h5>
                <div className="star">
                  {[...Array(5)].map((_,i)=>(
                    <i key={i} className="fa fa-star" style={{color: "#FFD43B"}}></i>
                  ))}
                </div>
                <h4>$90</h4>
              </div>
              <i className="fa-solid fa-cart-plus cart"></i>
            </div>
          ))}
        </div>
      </section>

      {/* Small Banners */}
      <section id="sm_bannar" className="section-p1">
        <div className="bannar_box">
          <h4>Crazy Deals</h4>
          <h2>Buy 1 Get 1 Free</h2>
          <span>The Best Classic Dress Is On Sale</span>
          <button className="white">Learn More</button>
        </div>

        <div className="bannar_box bannar_box2">
          <h4>Spring/Summer</h4>
          <h2>Upcoming Season</h2>
          <span>The Best Classic Dress Is On Sale</span>
          <button className="white">Collection</button>
        </div>
      </section>

      {/* Triple Banner */}
      <section id="bannar3">
        <div className="bannar_box">
          <h2>SEASONAL SALE</h2>
          <h3>Winter Collection -50% OFF</h3>
        </div>

        <div className="bannar_box bannnarr_1">
          <h2>NEW FOOTWEAR COLLECTION</h2>
          <h3>Spring / Summer 2022</h3>
        </div>

        <div className="bannar_box bannnarr_2">
          <h2>T-SHIRTS</h2>
          <h3>New Trendy Prints</h3>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsLetter" className="section-p1 section-m1">
        <div className="newText">
          <h4>Sign Up For Newsletters</h4>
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
