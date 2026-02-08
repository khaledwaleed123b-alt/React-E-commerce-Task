
import b1 from "../assets/blog/b1.jpg";
import b2 from "../assets/blog/b2.jpg";
import b3 from "../assets/blog/b3.jpg";
import b4 from "../assets/blog/b4.jpg";
import b5 from "../assets/blog/b5.jpg";
import b6 from "../assets/blog/b6.jpg";
import b7 from "../assets/blog/b7.jpg";



export default function Blog() {

  const blogs = [
    { img: "b1.jpg", title: "The Cotton-Jersey Zip-Up Hoodie", date: "13/01" },
    { img: "b2.jpg", title: "The Cotton-Jersey Zip-Up Hoodie", date: "13/01" },
    { img: "b3.jpg", title: "The Cotton-Jersey Zip-Up Hoodie", date: "13/01" },
    { img: "b4.jpg", title: "The Cotton-Jersey Zip-Up Hoodie", date: "13/01" },
    { img: "b5.jpg", title: "The Cotton-Jersey Zip-Up Hoodie", date: "13/01" },
    { img: "b6.jpg", title: "The Cotton-Jersey Zip-Up Hoodie", date: "13/01" },
    { img: "b7.jpg", title: "The Cotton-Jersey Zip-Up Hoodie", date: "13/01" },
  ];

  return (
    <>
      {/* Header */}
      <section id="page_header" className="blog_header">
        <h2>#ReadMore</h2>
        <p>Read All Case Studies About Our Products!</p>
      </section>

      {/* Blog List */}
      <section id="blog">
        {blogs.map((blog, i) => (
          <div className="blog-box" key={i}>

            <div className="blog-imag">
              <img src={blog.img === "b1.jpg" ? b1 : blog.img === "b2.jpg" ? b2 : blog.img === "b3.jpg" ? b3 : blog.img === "b4.jpg" ? b4 : blog.img === "b5.jpg" ? b5 : blog.img === "b6.jpg" ? b6 : b7} alt={blog.title} />
            </div>

            <div className="blog-details">
              <h4>{blog.title}</h4>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt
                temporibus commodi placeat earum.
              </p>
              <a href="#">CONTINUE READING</a>
            </div>

            <h1>{blog.date}</h1>

          </div>
        ))}
      </section>

      {/* Pagination */}
      <section id="Pagination" className="section-p1">
        <a href="#">1</a>
        <a href="#">2</a>
        <a href="#">
          <i className="fa-solid fa-arrow-right"></i>
        </a>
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
