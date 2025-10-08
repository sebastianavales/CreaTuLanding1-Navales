import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router";
import ListGroup from "react-bootstrap/ListGroup";
import Button from "react-bootstrap/Button";

function CartContainer() {
  const { cart, getTotal, deleteItem, aumentarCantidad, disminuirCantidad, clearCart } = useContext(CartContext);

  const total = getTotal();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100 mensaje-carrito">
        <p>No tienes productos en el carrito.</p>
        <p>😢</p>
        <Button className="boton-carrito-2 mt-4" onClick={() => navigate("/")}>Seguir comprando</Button>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column mt-5 justify-content-start align-items-center vh-100">
      <h1 className="titulo-carrito mb-4">Tu pedido</h1>

      <ListGroup className="w-50 lista-carrito">
        {cart.map((item) => (
          <ListGroup.Item
            key={item.id}
            className="d-flex justify-content-between align-items-center">
            <div className="item-name">{item.name}</div>
            <div className="d-flex align-items-center justify-content-end botones-cantidad">
              <Button className="btn-cantidad" onClick={() => disminuirCantidad(item.id)} disabled={item.count === 1}>-</Button>
              <span className="cantidad-display">{item.count}</span>
              <Button className="btn-cantidad" onClick={() => aumentarCantidad(item.id)}>+</Button>
              <Button variant="danger" size="sm" className="ms-3 btn-delete" onClick={() => deleteItem(item.id)}>🗑️</Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
      <Button className="boton-vaciar mt-4" variant="outline-danger" onClick={clearCart}>Vaciar carrito 🧹</Button>
      <h4 className="total-carrito mt-4">Total de tu pedido: ${total}</h4>
      <Button className="boton-carrito mt-4" onClick={() => navigate("/checkout")}>Finalizar compra</Button>
      <Button className="boton-carrito-2 mt-4" onClick={() => navigate("/")}>Seguir comprando</Button>
    </div>
  );
}

export default CartContainer;