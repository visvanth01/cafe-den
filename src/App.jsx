
import { useState } from "react";
import "./App.css";

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const foods = [
    { id: 1, name: "Masala Dosa", category: "Breakfast", price: 80, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500" },
    { id: 2, name: "Idli Sambar", category: "Breakfast", price: 50, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500" },
    { id: 3, name: "Chicken Biryani", category: "Lunch", price: 180, image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500" },
    { id: 4, name: "Veg Meals", category: "Lunch", price: 120, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500" },
    { id: 5, name: "Chicken Burger", category: "Dinner", price: 150, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
    { id: 6, name: "Pizza", category: "Dinner", price: 200, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
    { id: 7, name: "Cold Coffee", category: "Drinks", price: 90, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500" },
    { id: 8, name: "Fresh Juice", category: "Drinks", price: 60, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" }
  ];

  function addToCart(food) {
    const item = cart.find((item) => item.id === food.id);

    if (item) {
      setCart(cart.map((item) =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function changeQuantity(id, amount) {
    setCart(cart.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + amount };
      }
      return item;
    }).filter((item) => item.quantity > 0));
  }

  const filteredFoods = foods.filter((food) => {
    return (
      (category === "All" || food.category === category) &&
      food.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const cartCount = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  return (
    <div className="App">

      <nav className="navbar">
        <h2>Cafe Den</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#cart">Cart ({cartCount})</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Good Food, Good Mood!</h1>
          <p>Delicious food made with love. Find your favourite dish.</p>
          <a href="#menu" className="hero-btn">Explore Menu</a>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <h1>Our Menu</h1>
        <p className="subtitle">Choose your favourite food</p>

        <input
          type="text"
          placeholder="Search food..."
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="categories">
          {["All", "Breakfast", "Lunch", "Dinner", "Drinks"].map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="food-container">
          {filteredFoods.map((food) => (
            <div className="food-card" key={food.id}>
              <img src={food.image} alt={food.name} />

              <div className="food-details">
                <span className="food-category">{food.category}</span>
                <h3>{food.name}</h3>

                <div className="food-bottom">
                  <h3>₹{food.price}</h3>
                  <button onClick={() => addToCart(food)}>
                    Add +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredFoods.length === 0 && <p>No food found.</p>}
      </section>

      <section className="cart-section" id="cart">
        <h1>Your Cart</h1>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="cart-container">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price} × {item.quantity}</p>
                </div>

                <div className="quantity">
                  <button onClick={() => changeQuantity(item.id, -1)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => changeQuantity(item.id, 1)}>
                    +
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <h2 className="total">Total: ₹{total}</h2>

            <button
              className="order-btn"
              onClick={() => alert("Thank you for ordering from Cafe Den!")}
            >
              Place Order
            </button>
          </div>
        )}
      </section>

      <section className="about-section" id="about">
        <h1>About Cafe Den</h1>
        <p>
          Welcome to Cafe Den! We serve delicious food and refreshing
          drinks. Our goal is to make every meal special.
        </p>
      </section>

      <footer>
        <h2>Cafe Den</h2>
        <p>Made with love for food lovers.</p>
        <p>© 2026 Cafe Den. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
