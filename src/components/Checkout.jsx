import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { serverTimestamp } from "firebase/firestore";
import { createOrder } from "../firebase/db";

function Checkout() {
  const { getTotal, cart } = useContext(CartContext);

  const handleSubmit = (e) => {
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

    createOrder(order);
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <Form className="w-50" onSubmit={handleSubmit}>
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

        <Button variant="primary" type="submit">
          Enviar 📤
        </Button>
      </Form>
    </div>
  );
}

export default Checkout;
