

import f1 from "../assets/products/f1.jpg";
import f2 from "../assets/products/f2.jpg";
import f3 from "../assets/products/f3.jpg";
import f4 from "../assets/products/f4.jpg";



const Cart = () => {
  const cartItems = [
    {
      id: 1,
      image: f1,
      name: "Cartoon Astronaut T-Shirt",
      price: 118.19,
      quantity: 1,
    },
    {
      id: 2,
      image: f2,
      name: "Cartoon Astronaut T-Shirt",
      price: 118.19,
      quantity: 1,
    },
    {
      id: 3,
      image: f3,
      name: "Cartoon Astronaut T-Shirt",
      price: 118.19,
      quantity: 1,
    },
    {
      id: 4,
      image: f4,
      name: "Cartoon Astronaut T-Shirt",
      price: 118.19,
      quantity: 1,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section id="page_header" className="about_header">
        <h2>#Cart</h2>
        <p>LEAVE MESSAGE, We Love To Hear From You!</p>
      </section>

      {/* Cart Section */}
      <section id="cart" className="section-p1">
        <table width="100%">
          <thead>
            <tr>
              <td>Remove</td>
              <td>Image</td>
              <td>Product</td>
              <td>Price</td>
              <td>Quantity</td>
              <td>SubTotal</td>
            </tr>
          </thead>

          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id}>
                <td>
                  <button className="remove-btn">
                    <i className="far fa-times-circle"></i>
                  </button>
                </td>
                <td>
                  <img src={item.image} alt={item.name} />
                </td>
                <td>{item.name}</td>
                <td>${item.price}</td>
                <td>
                  <input type="number" defaultValue={item.quantity} min="1" />
                </td>
                <td>${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
};

export default Cart;
