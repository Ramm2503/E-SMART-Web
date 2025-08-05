import react from "react";
import './xiaomibank.css';
import Products from './product';

import { Link } from "react-router-dom";

export const Xiaomibank=()=>{
    const products = [
    
        {
            id:"318",
            name: "Xiaomi Power Bank 2000 MAH",
            img: "x1.webp",
            price: "₹2,999",
            discount: "20% Off",
            rating: 5
        },

        {
            id:"319",
            name: "Xiaomi Power Bank 4000 MAH",
            img: "x2.webp",
            price: "₹3,199",
            discount: "10% Off",
            rating: 4
        },

        {
           id:"320",
            name: "Xiaomi Power Bank 5000 MAH",
            img: "x3.jpg",
            price: "₹3,899",
            discount: "15% Off",
            rating: 4
        },

        {  
           id:"321",
            name: "Xiaomi Power Bank 3000 MAH",
            img: "x4.jpg",
            price: "₹2,499",
            discount: "30% Off",
            rating: 3
        }

    
  ];

  return (
   <div>
    <h1 className="h1dbank2">Apple's Power Bank</h1>
    <div className="product-gridbank">
      
      {products.map((item, index) => (
        <div className="cardbank2" key={item.id}>
          <Link to={`/products/${item.id}`} className="linktag">
          <img src={item.img} alt={item.name} />
          <h2>{item.name}</h2>
          <div className="pricebank2">{item.price}</div>
          <div className="discountbank2">{item.discount}</div>
          <div className="ratingbank2">{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</div>
          <div className="deliverybank2"><i className="fas fa-truck"></i> Free Delivery</div>
          <button className="add-btnbank2">Add to Cart</button>
          </Link> 
        </div>
      ))}
    </div>
    </div>
  );
};


    