import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Carousel, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:8080/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <Carousel className="mb-4">
                {products.slice(0, 3).map(prod => (
                    <Carousel.Item key={prod.id}>
                        <img className="d-block w-100" src={prod.imageUrl} alt={prod.name} style={{height: '400px', objectFit: 'cover'}} />
                        <Carousel.Caption>
                            <h3>{prod.name}</h3>
                            <p>{prod.description}</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                ))}
            </Carousel>

            <h2>Latest Arrivals</h2>
            <Row>
                {products.map(prod => (
                    <Col key={prod.id} md={4} className="mb-3">
                        <Card>
                            <Card.Img variant="top" src={prod.imageUrl} style={{height: '250px', objectFit: 'cover'}} />
                            <Card.Body>
                                <Card.Title>{prod.name}</Card.Title>
                                <Card.Text>${prod.price}</Card.Text>
                                <Link to={`/product/${prod.id}`}>
                                    <Button variant="outline-primary">View</Button>
                                </Link>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};
export default HomePage;