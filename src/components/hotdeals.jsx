import React,{useState} from 'react';
import { Link } from 'react-router-dom';
import '../index.css';
import perfume1 from '../assets/perfume-images/perfume1.jpg';
import perfume4 from '../assets/perfume-images/perfume4.jpg';
import perfume5 from '../assets/perfume-images/perfume5.jpg';
import perfume6 from '../assets/perfume-images/perfume6.jpg';
import perfume7 from '../assets/perfume-images/perfume7.jpg';
import perfume9 from '../assets/perfume-images/perfume9.jpg';
import perfume10 from '../assets/perfume-images/perfume10.jpg';

function Hotdeals() {
    const [cart, setCart] = useState([]);
     
      const items = [
    {  id :1,img: perfume1, name: 'AuraMist', desc: 'soft & elegant fragrance feel',price:250 },
    {  id :2,img: perfume5, name: 'Lush Essence', desc: 'rich perfume vibes',price :300 },
    {  id:3,img: perfume9, name: 'Veloura', desc: 'smooth, velvety touch',price :350 },
    {  id:4,img: perfume4, name: 'Malar Mist', desc: 'flower freshness',price :250 },
    {  id :5,img: perfume9, name: 'Amora', desc: 'meaning love & beauty',price :250 },
    { id :6,img: perfume6, name: 'Celestia', desc: 'heavenly fragrance' ,price:350},
    { id:7,img: perfume7, name: 'Sugam Scents', desc: 'pleasant essence',price:400 },
    { id:8,img: perfume5, name: 'BlissDrops', desc: 'sweet & youthful',price:300 },
    { id:9, img: perfume10, name: 'Blooméra', desc: 'stylish bloom-inspired, luxury touch',price:250 },
    { id:10,img: perfume4, name: 'Essentia', desc: 'pure essence, elegant feel',price :250 },
    { id :6,img: perfume6, name: 'Celestia', desc: 'heavenly fragrance' ,price:350},
    { id:7,img: perfume7, name: 'Sugam Scents', desc: 'pleasant essence',price:400 },

  ];
   
    const addToCart = (item) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      const updatedCart = cart.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };
    
    const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + amount } : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };


  return (
    <div className='background'>
      <h1 className='off'>
        <Link to="/home" style={{textDecoration: 'none'}}> Upto 50% Off</Link>
      </h1>
      <p className='para'>
        Best Seller!
      </p>
            <h1>Offers</h1>
      <div className="offers">
        {items.map((item) => (
          <div key={item.id} className="offer-item">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <p>Price: ₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add To Cart</button>
          </div>
        ))}
      </div>

      <h1>Cart</h1>
      {cart.length === 0 && <p>Your cart is empty</p>}
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <div>
            <h4>{item.name}</h4>
            <p>Quantity: {item.quantity}</p>
            <p>Price: ₹{item.price * item.quantity}</p>
          </div>
          <div>
            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
            <button onClick={() => updateQuantity(item.id, -1)}>-</button>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
           </div>
      ))}
    </div>
  );
}

export default Hotdeals;
