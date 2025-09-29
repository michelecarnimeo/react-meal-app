import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import MealsList from './components/MealsList';
import CartModal from './components/CartModal';

function App() {
  // Stato carrello: array di oggetti {id, name, price, amount}
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Aggiungi prodotto al carrello
  const handleAddToCart = (meal, amount) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === meal.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === meal.id ? { ...item, amount: item.amount + amount } : item
        );
      } else {
        return [...prevCart, { ...meal, amount }];
      }
    });
  };

  // Modifica quantità
  const handleChangeAmount = (id, newAmount) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, amount: newAmount } : item
      ).filter((item) => item.amount > 0)
    );
  };

  // Rimuovi prodotto
  const handleRemove = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Apri/chiudi modal
  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);

  // Totale articoli
  const cartItemsCount = cart.reduce((sum, item) => sum + item.amount, 0);

  return (
    <>
      <Header cartItemsCount={cartItemsCount} onCartClick={openCart} />
      <Hero />
      <MealsList onAddToCart={handleAddToCart} />
      {cartOpen && (
        <CartModal
          cart={cart}
          onClose={closeCart}
          onChangeAmount={handleChangeAmount}
          onRemove={handleRemove}
        />
      )}
    </>
  );
}

export default App;
