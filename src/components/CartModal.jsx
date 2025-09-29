import React from 'react';
import './CartModal.css';

const CartModal = ({ cart, onClose, onChangeAmount, onRemove }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.amount, 0);

  return (
    <div className="cart-modal__overlay">
      <div className="cart-modal">
        <h2>Il tuo carrello</h2>
        {cart.length === 0 ? (
          <p>Il carrello è vuoto.</p>
        ) : (
          <ul className="cart-modal__list">
            {cart.map((item) => (
              <li key={item.id} className="cart-modal__item">
                <div className="cart-modal__info">
                  <span className="cart-modal__name">{item.name}</span>
                  <span className="cart-modal__price">€{item.price.toFixed(2)}</span>
                </div>
                <div className="cart-modal__controls">
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={item.amount}
                    onChange={(e) => onChangeAmount(item.id, parseInt(e.target.value, 10) || 1)}
                  />
                  <button onClick={() => onRemove(item.id)} aria-label={`Rimuovi ${item.name}`}>🗑️</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="cart-modal__footer">
          <span className="cart-modal__total">Totale: <b>€{total.toFixed(2)}</b></span>
          <div className="cart-modal__actions">
            <button onClick={onClose} className="cart-modal__close">Chiudi</button>
            <button className="cart-modal__order" disabled={cart.length === 0}>Ordina</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
