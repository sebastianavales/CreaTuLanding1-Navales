import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import { useNavigate } from "react-router";

function Item({ item }) {
  const navigate = useNavigate();

  return (
    <Col lg={3} md={6} className="mb-4">
      <Card>
        <Card.Img variant="top" src={item.thumbnail} />
        <Card.Body>
          <Card.Title className="item-title">{item.title}</Card.Title>
          <Card.Text className="item-category">{item.category}</Card.Text>
          <Button
            className="item-button"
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
