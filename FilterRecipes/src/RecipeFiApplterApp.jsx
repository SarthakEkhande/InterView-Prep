import React, { useState } from "react";
import "./index.css";
import recipesData from "./recipesData.js";

const RecipeFiApplterApp = () => {
  const [cartCount, setCartCount] = useState(0);
  const [selectedRating, setselectedRating] = useState(4.0);

  const filterRating = recipesData.filter(
    (item) => item.rating >= selectedRating
  );
  const Avaraterating=filterRating.length>0 &&filterRating.reduce((a,b)=>a+b.rating,0)/filterRating.length
  console.log("Avaraterating",Avaraterating);
  
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1>🍽️ Recipe Explorer</h1>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <h3>Filter by Rating</h3>

          <select
            onChange={(e) => {
              setselectedRating(e.target.value);
            }}
          >
            <option value="4.0">4.0+</option>
            <option value="4.3">4.3+</option>

            <option value="4.5">4.5+</option>
            <option value="4.7">4.7+</option>

            <option value="4.9">4.9+</option>
          </select>
        </div>
        <h3>🛒Cart Items:{cartCount}</h3>
      </div>
      <div>
        <h2>Average Rating:{Avaraterating}</h2>
      </div>

      {/* Recipe preview */}
      <div
        style={{
          display: "flex",
          gap: 20,
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {filterRating.map((item) => (
          <div
            style={{
              gap: 0,
              border: "2px solid black",
              borderRadius: 10,
              padding: 5,
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              style={{
                width: "230px",
                padding: 5,
                height: "130px",
                objectFit: "cover",
              }}
              src={item.image}
            />
            <p style={{ margin: "3px 0", fontSize: 20, fontWeight: 700 }}>
              {item.name}
            </p>
            <p style={{ margin: " 3px 0 15px", fontSize: 17 }}>
              🧂Cuisine: {item.cuisine}
            </p>
            <p style={{ margin: "3px 0 10px", fontSize: 16 }}>
              ⭐Rating: {item.rating}({item.reviewCount}reviews)
            </p>
            <button
              style={{
                backgroundColor: "green",
                color: "white",
                border: "none",
                padding: 7,
                borderRadius: 5,
                marginTop: 4,
                fontWeight: 700,
                marginBottom: 5,
              }}
              onClick={() => {
                setCartCount(cartCount + 1);
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeFiApplterApp;
