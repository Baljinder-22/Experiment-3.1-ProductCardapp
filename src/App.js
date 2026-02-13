import React from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <ProductCard
        name="Wireless Headphones"
        price="2999"
        image="https://via.placeholder.com/250"
        inStock={true}
      />

      <ProductCard
        name="Smart Watch"
        price="1999"
        image="https://via.placeholder.com/250"
        inStock={false}
      />
    </div>
  );
}

export default App;
