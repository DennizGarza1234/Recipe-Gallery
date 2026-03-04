import React from "react";

const recipes = [
  // Normal case
  { id: 1, title: "Spaghetti Carbonara", ingredients: ["Pasta", "Eggs", "Cheese", "Bacon"], image: "https://via.placeholder.com/250" },
  { id: 2, title: "Boiled Egg", ingredients: ["Egg"], image: "https://via.placeholder.com/250" },
  { id: 3, title: "Caprese Salad", ingredients: ["Tomatoes", "Mozzarella", "Basil"], image: "https://via.placeholder.com/250" },

  // Edge case
  { id: 4, title: "Mystery Recipe with No Ingredients", ingredients: [], image: "https://via.placeholder.com/250" },
  { id: 5, title: "This is a Very Long Recipe Title to Test Layout in the Gallery", ingredients: ["Ingredient 1", "Ingredient 2"], image: "https://via.placeholder.com/250" },
  { id: 6, title: "Recipe with Missing Image", ingredients: ["Water"], image: "" }, // missing image
];

const RecipeGallery = () => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {recipes.map((recipe) => (
        <div
          key={recipe.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "16px",
            width: "250px",
            boxShadow: "2px 2px 12px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={recipe.image}
            alt={recipe.title}
            style={{ width: "100%", borderRadius: "8px" }}
          />
          <h3>{recipe.title}</h3>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default RecipeGallery;