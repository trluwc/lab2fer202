import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} className="text-center">
            <h5 className="footer-title">Student Information</h5>
            <p className="footer-info"><strong>Student Name:</strong> Trịnh Văn Lực</p>
            <p className="footer-info"><strong>Student ID:</strong> HE201874</p>
            <p className="footer-info"><strong>Class:</strong> SE2004</p>
            <p className="footer-info"><strong>Email:</strong> trinhvanluc412@gmail.com</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
