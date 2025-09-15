import { useState } from "react";
import { Button } from "react-bootstrap";

function Counter() {
  const [count, setCount] = useState(0);

  const handleAdd = () => setCount(count + 1);
  const handleSub = () => setCount(count - 1);

  return (
    <div className="counter-container">
      <div className="counter-controls">
        <Button
          variant="outline-secondary"
          onClick={handleSub}
          className="btn-counter"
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
      <Button className="btn-add-cart">Añadir al carrito</Button>
    </div>
  );
}

export default Counter;
