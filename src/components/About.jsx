import a6 from "../assets/about/a6.jpg";
import video from "../assets/about/1.mp4"; 
import f1 from "../assets/features/f1.png";
import f2 from "../assets/features/f2.png";
import f3 from "../assets/features/f3.png";
import f4 from "../assets/features/f4.png";
import f5 from "../assets/features/f5.png";
import f6 from "../assets/features/f6.png";
export default function About() {
  return (
    <>
      {/* Page Header */}
      <section id="page_header" className="about_header">
        <h2>#KnowUs</h2>
        <p>Read All Case Studies About Our Products!</p>
      </section>

      {/* About Head */}
      <section id="about_head" className="section-p1">
        <img src={a6} alt="about" />

        <div>
          <h2>Who Are You ?</h2>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas facere
            reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos
            quis non exercitationem, itaque distinctio eaque voluptates aliquid
            soluta perspiciatis maiores rem!
          </p>

          <abbr>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas facere
            reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos.
          </abbr>

          <br />
          <br />

          {/* بدل marquee */}
          <div className="scroll-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas facere
            reprehenderit, impedit molestiae consequuntur nam quae rerum dignissimos.
          </div>
        </div>
      </section>

      {/* About App */}
      <section id="about_app" className="section-p1">
        <h1>
          Download Our <a href="#">App</a>
        </h1>

        <div className="video">
          <video autoPlay muted loop playsInline>
            <source src={video} type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Features */}
      <section id="Features" className="section-p1">
        {[
          ["f1.png", "Free Shipping"],
          ["f2.png", "Online Order"],
          ["f3.png", "Save Money"],
          ["f4.png", "Promotions"],
          ["f5.png", "Happy Sell"],
          ["f6.png", "24/7 Support"],
        ].map((f, i) => (
          <div className="fe-box" key={i}>
            <img src={i === 0 ? f1 : i === 1 ? f2 : i === 2 ? f3 : i === 3 ? f4 : i === 4 ? f5 : f6} alt={f[1]} />
            <h6>{f[1]}</h6>
          </div>
        ))}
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
