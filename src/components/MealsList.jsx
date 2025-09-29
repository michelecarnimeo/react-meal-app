import React from 'react';
import './MealsList.css';

const DUMMY_MEALS = [
  {
    id: 'm1',
    name: 'Sushi',
    description: 'Il miglior pesce e verdure fresche',
    price: 22.99,
  },
  {
    id: 'm2',
    name: 'Schnitzel',
    description: 'Una specialità tedesca!',
    price: 16.5,
  },
  {
    id: 'm3',
    name: 'Barbecue Burger',
    description: 'Americano, succoso e saporito',
    price: 12.99,
  },
  {
    id: 'm4',
    name: 'Green Bowl',
    description: 'Sano... e tutto verde...',
    price: 18.99,
  },
];

const MealsList = ({ onAddToCart }) => {
  // Handler per il click su + Add
  const handleAdd = (e, meal) => {
    e.preventDefault();
    const input = document.getElementById(`amount_${meal.id}`);
    const amount = parseInt(input.value, 10) || 1;
    onAddToCart(meal, amount);
    input.value = 1; // resetta a 1
  };

  return (
    <section className="meals">
      <ul className="meals__list">
        {DUMMY_MEALS.map((meal) => (
          <li key={meal.id} className="meals__item">
            <div>
              <h3>{meal.name}</h3>
              <div className="meals__desc">{meal.description}</div>
              <div className="meals__price">€{meal.price.toFixed(2)}</div>
            </div>
            <form className="meals__form">
              <label htmlFor={`amount_${meal.id}`}>Quantità</label>
              <input id={`amount_${meal.id}`} type="number" min="1" max="10" defaultValue="1" />
              <button type="button" onClick={(e) => handleAdd(e, meal)}>+ Add</button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MealsList;
