import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";

function CartWidget() {
  return (
    <Button className="cart-widget">
      <img
        src="/images/carrito-de-compras.png"
        alt="Carrito de compras"
        className="cart-icon"
      />
      <Badge bg="" className="cart-count">
        9
      </Badge>
    </Button>
  );
}

export default CartWidget;
