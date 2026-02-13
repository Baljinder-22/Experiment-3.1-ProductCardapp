import React from "react";
import "./ProductCard.css";

function ProductCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt="product" />
      <h2>{props.name}</h2>
      <p className="price">₹{props.price}</p>

      <p className={props.inStock ? "stock in" : "stock out"}>
        {props.inStock ? "In Stock" : "Out of Stock"}
      </p>

      <button disabled={!props.inStock}>
        Buy Now
      </button>
    </div>
  );
}

export default ProductCard;
