import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import { useNavigate } from "react-router";

function Item({ item }) {
  const navigate = useNavigate();

  return (
    <Col lg={3} md={6} className="mb-4 d-flex">
      <Card className="w-100 h-100 d-flex flex-column">
        <Card.Img variant="top" src={item.image} style={{ objectFit: "contain", height: "300px" }}/>
        <Card.Body className="d-flex flex-column justify-content-between">
          <Card.Title className="item-title">{item.name}</Card.Title>
          <Card.Text className="item-title  fs-6">${item.price}</Card.Text>
          <Card.Text className="item-category">{item.category}</Card.Text>
          <Button
            className="item-button mt-auto"
            onClick={() => navigate(`/item/${item.id}`)}
            variant="primary"
          >
            Ver más
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Item;