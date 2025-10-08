import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { serverTimestamp } from "firebase/firestore";
import { createOrder } from "../firebase/db";
import { useNavigate } from "react-router";

function Checkout() {
  const { getTotal, cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const name = form.name.value;
    const phone = form.phone.value;

    const order = {
      buyer: { email, name, phone },
      total: getTotal(),
      items: cart,
      date: serverTimestamp(),
    };

    const ok = await createOrder(order);

    if (ok) {
      navigate("/");
      clearCart();
    }
  };

  return (
    <div className="d-flex flex-column align-items-center mt-5">
      <h1 className="titulo-carrito mb-4">Finaliza tu compra</h1>
      <Form className="custom-form w-50" onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Correo Electrónico</Form.Label>
          <Form.Control
            type="email"
            placeholder="Ingresa un correo electrónico"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="name">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" placeholder="Ingresa tu nombre" required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="phone">
          <Form.Label>Número de teléfono</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ingresa un número de teléfono"
            required
          />
        </Form.Group>
        
        <div className="contenedor-boton">
            <Button className="btn-submit" type="submit">Enviar 📤</Button>
        </div>
      </Form>
    </div>
  );
}

export default Checkout;