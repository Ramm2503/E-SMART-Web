import react from "react";
import './stand.css'
import Products from './product';

import { Link } from "react-router-dom";


export const Stand=()=> {
 const products = [
    
    
    { id: "141", name: "Realme N1 SWS", img: "st1.webp", price: "₹2,999", discount: "20% Off", rating: 5 },
    { id: "142", name: "Realme Buds VS104", img: "st2.webp", price: "₹1,199", discount: "10% Off", rating: 4 },
    { id: "143", name: "Realme Buds N1", img: "st3.webp", price: "₹1899", discount: "15% Off", rating: 4 },
    { id: "144", name: "Realme Buds N1", img: "st4.webp", price: "₹1499", discount: "30% Off", rating: 3 },
    { id: "145", name: "Realme Buds 124", img: "st5.webp", price: "₹2499", discount: "30% Off", rating: 3 },
    { id: "146", name: "Realme Buds N1 Pro", img: "st6.webp", price: "₹2499", discount: "30% Off", rating: 3 },
    { id: "147", name: "Realme Buds N1 Pro Gold", img: "st7.webp", price: "₹1499", discount: "30% Off", rating: 3 },
    { id: "148", name: "Realme Airdrops joy", img: "st8.webp", price: "₹1499", discount: "30% Off", rating: 3 },
    { id: "149", name: "Realme Master Buds", img: "st9.webp", price: "₹2499", discount: "30% Off", rating: 3 },
    { id: "150", name: "Realme Buds N1 Pro", img: "st10.webp", price: "₹1499", discount: "30% Off", rating: 3 },
    { id: "151", name: "Realme Buds VS601", img: "st11.webp", price: "₹1499", discount: "30% Off", rating: 3 },
    { id: "152", name: "Realme Buds VS601", img: "st12.webp", price: "₹1599", discount: "30% Off", rating: 3 },
    { id: "153", name: "Realme Buds VS112", img: "st20.webp", price: "₹2499", discount: "30% Off", rating: 3 },
    { id: "154", name: "Realme Buds VS104", img: "st14.webp", price: "₹3799", discount: "30% Off", rating: 3 },
    { id: "155", name: "Realme Buds VS155", img: "st15.webp", price: "₹2899", discount: "15% Off", rating: 4 },
    { id: "156", name: "Realme Buds T300", img: "st16.webp", price: "₹2599", discount: "15% Off", rating: 4 },
    { id: "157", name: "Realme Buds Air 3 Neo", img: "st17.webp", price: "₹3499", discount: "25% Off", rating: 5 },
    { id: "158", name: "Realme Buds Air 5", img: "st18.webp", price: "₹3999", discount: "20% Off", rating: 5 },
    { id: "159", name: "Realme Buds Wireless 3", img: "st19.webp", price: "₹2999", discount: "20% Off", rating: 4 },
    { id: "160", name: "Realme Buds T100", img: "st21.webp", price: "₹2099", discount: "30% Off", rating: 4 }
];

    
    


  return (
    <div>
    <h1 className="h1d">Mobile Stand</h1>
    <div className="product-grid">
      
      {products.map((item, index) => (
        <div className="card1" key={item.id}>
          <Link to={`/products/${item.id}`} className="linktag">
          <img src={item.img} alt={item.name} />
          <h2>{item.name}</h2>
          <div className="price">{item.price}</div>
          <div className="discount">{item.discount}</div>
          <div className="rating">{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</div>
          <div className="delivery"><i className="fas fa-truck"></i> Free Delivery</div>
          <button className="add-btn">Add to Cart</button>
          </Link>
        </div>
      ))}
    </div>
    </div>
  );
};
