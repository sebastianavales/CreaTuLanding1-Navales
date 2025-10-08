import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from "react-router";


function CartWidget() {
  const { getQuantity } = useContext(CartContext)
  const quantity = getQuantity()
  const navigate = useNavigate()

  return (
    <Button className="cart-widget" onClick={() => navigate('/cart')}>
      <img
        src="/images/carrito-de-compras.png"
        alt="Carrito de compras"
        className="cart-icon"
      />
      <Badge bg="" className="cart-count">
        { quantity }
      </Badge>
    </Button>
  );
}

export default CartWidget;
