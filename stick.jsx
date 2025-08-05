import react from "react";
import './stick.css';
import { Link } from "react-router-dom";
import Products from './product';


export const Stick=()=>{
 const products = [
    
    
  { id: "291", name: "We Cool S5", img: "sell1.jpg", price: "₹2,999", discount: "20% Off", rating: 5 },
  { id: "292", name: "We Cool S6s", img: "sell2.jpg", price: "₹1,199", discount: "10% Off", rating: 4 },
  { id: "293", name: "We Cool S4", img: "sell3.jpg", price: "₹1899", discount: "15% Off", rating: 4 },
  { id: "294", name: "We Cool S4s", img: "sell4.jpg", price: "₹1499", discount: "30% Off", rating: 3 },
  { id: "295", name: "We Cool S6s", img: "sell5.jpg", price: "₹2499", discount: "30% Off", rating: 3 },
  { id: "296", name: "We Cool S7", img: "sell6.jpg", price: "₹2499", discount: "30% Off", rating: 3 },
  { id: "297", name: "We Cool S8s", img: "sell7.jpg", price: "₹1499", discount: "30% Off", rating: 3 },
  { id: "298", name: "We Cool S9s", img: "sell8.jpg", price: "₹1499", discount: "30% Off", rating: 3 },
  { id: "299", name: "We Cool S2", img: "sell9.jpg", price: "₹2499", discount: "30% Off", rating: 3 },
  { id: "300", name: "We Cool S6s", img: "sell10.jpg", price: "₹1499", discount: "30% Off", rating: 3 },
  { id: "301", name: "We Cool S", img: "sell11.jpg", price: "₹1499", discount: "30% Off", rating: 3 },
  { id: "302", name: "We Cool 4S", img: "sell12.jpg", price: "₹1599", discount: "30% Off", rating: 3 },
  { id: "303", name: "We Cool S3", img: "sell13.jpg", price: "₹2499", discount: "30% Off", rating: 3 },
  { id: "304", name: "We Cool S", img: "sell14.webp", price: "₹1499", discount: "30% Off", rating: 3 },
  { id: "305", name: "We Cool 4S", img: "sell15.webp", price: "₹1599", discount: "30% Off", rating: 3 }
];

    

  

  return (
    
    <div className="product-grids">
      
      {products.map((item, index) => (
        <div className="cards" key={item.id}>
          <Link to={`/products/${item.id}`} className="linktag">
                    <img src={item.img} alt={item.name} />
          <h2>{item.name}</h2>
          <div className="prices">{item.price}</div>
          <div className="discounts">{item.discount}</div>
          <div className="ratings">{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</div>
          <div className="deliverys"><i className="fas fa-truck"></i> Free Delivery</div>
          <button className="add-btns">Add to Cart</button>
          </Link>
        </div>
      ))}
    </div>
  );
};
