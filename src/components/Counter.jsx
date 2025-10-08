import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Button } from "react-bootstrap";

function Counter({ item }) {
  const [count, setCount] = useState(0);
  const { addToCart } = useContext(CartContext)

  const handleAdd = () => setCount(count + 1);
  const handleSub = () => setCount(count - 1);
  const handleAddToCart = () => {
    addToCart({...item, count})
  }

  return (
    <div className="counter-container">
      <div className="counter-controls">
        <Button
          variant="outline-secondary"
          onClick={handleSub}
          className="btn-counter"
          disabled={count === 0}
        >
          -
        </Button>
        <p className="counter-value">{count}</p>
        <Button
          variant="outline-secondary"
          onClick={handleAdd}
          className="btn-counter"
        >
          +
        </Button>
      </div>
      <Button onClick={handleAddToCart} className="btn-add-cart">Añadir al carrito</Button>
    </div>
  );
}

export default Counter;
