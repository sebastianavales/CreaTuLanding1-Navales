import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router";
import ListGroup from "react-bootstrap/ListGroup";
import Button from "react-bootstrap/Button";

function CartContainer() {
  const { cart, getTotal } = useContext(CartContext);
  const total = getTotal()
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100 mensaje-carrito">
        <p>No tienes productos en el carrito.</p>
        <p>😢</p>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column mt-5 justify-content-start align-items-center vh-100">
      <h1 className="titulo-carrito mb-4">Tu pedido:</h1>
      <ListGroup className="w-40 lista-carrito">
        {cart.map((item) => (
          <ListGroup.Item key={item.id}>
            {item.name} x {item.count}
          </ListGroup.Item>
        ))}
      </ListGroup>
      <h4 className="total-carrito mt-4">Total de tu pedido: ${total}</h4>
      <Button className="boton-carrito mt-4" onClick={() => navigate('/checkout')}>Finalizar compra</Button>
    </div>
  );
}

export default CartContainer;