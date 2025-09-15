import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import Counter from "./Counter";

function ItemDetail({ item }) {
  return (
    <Container className="item-detail-container">
      <Row>
        <Col md={6} className="image-container">
          <Image src={item?.thumbnail} fluid rounded />
        </Col>
        <Col md={6} className="info-container">
          <h2 className="item-title">{item?.title}</h2>
          <p className="item-price">${item?.price}</p>
          <p className="item-description">{item?.description}</p>
          <Counter />
        </Col>
      </Row>
    </Container>
  );
}

export default ItemDetail;
