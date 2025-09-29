import React from 'react';
import './Header.css';

const Header = ({ cartItemsCount, onCartClick }) => {
  return (
    <header className="header">
      <h1 className="header__title">React Meal</h1>
      <button className="header__cart" aria-label="Apri il carrello con gli articoli selezionati" onClick={onCartClick}>
        <span className="header__cart-icon" aria-hidden="true">🛒</span>
        <span>Your Cart</span>
        <span className="header__cart-badge" tabIndex={0}>{cartItemsCount}</span>
      </button>
    </header>
  );
};

export default Header;
