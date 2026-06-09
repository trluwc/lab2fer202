import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import anh1 from '../images/anh1.jpg';
import anh2 from '../images/anh2.jpg';
import anh3 from '../images/anh3.jpg';
import anh4 from '../images/anh4.jpg';
import anh5 from '../images/anh5.jpg';
import anh6 from '../images/anh6.jpg';

function ProductList({ onAddToCart, addedProducts }) {
  const products = [
    { id: 1, image: anh1, name: "Men's Hoodie", price: 450000, status: 'In Stock' },
    { id: 2, image: anh2, name: "Women's Dress", price: 620000, status: 'In Stock' },
    { id: 3, image: anh3, name: "Casual T-Shirt", price: 250000, status: 'In Stock' },
    { id: 4, image: anh4, name: "Denim Jacket", price: 780000, status: 'Low Stock' },
    { id: 5, image: anh5, name: "Summer Shorts", price: 320000, status: 'In Stock' },
    { id: 6, image: anh6, name: "Classic Sneakers", price: 550000, status: 'Out of Stock' },
  ];

  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + ' VND';
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'In Stock': return 'success';
      case 'Low Stock': return 'warning';
      case 'Out of Stock': return 'danger';
      default: return 'secondary';
    }
  };

  const isAdded = (productId) => {
    return addedProducts.includes(productId);
  };

  return (
    <section className="product-section">
      <Container>
        <h2 className="section-title">Our Products</h2>
        <Row className="g-4">
          {products.map((product) => (
            <Col key={product.id} xs={12} sm={6} md={4}>
              <Card className="product-card">
                <div className="product-img-wrapper">
                  <Card.Img variant="top" src={product.image} alt={product.name} className="product-img" />
                </div>
                <Card.Body className="product-body">
                  <Card.Title className="product-name">{product.name}</Card.Title>
                  <p className="product-price">{formatPrice(product.price)}</p>
                  <Badge bg={getStatusVariant(product.status)} className="product-status">
                    {product.status}
                  </Badge>
                  <Button
                    variant={
                      product.status === 'Out of Stock'
                        ? 'secondary'
                        : isAdded(product.id)
                          ? 'danger'
                          : 'success'
                    }
                    className="btn-add-cart"
                    disabled={product.status === 'Out of Stock' || isAdded(product.id)}
                    onClick={() => onAddToCart(product)}
                  >
                    {product.status === 'Out of Stock'
                      ? 'Sold Out'
                      : isAdded(product.id)
                        ? '✓ Added to Cart'
                        : 'Add to Cart'}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default ProductList;
