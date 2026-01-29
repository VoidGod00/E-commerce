import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Row, Col, Card, Button } from 'react-bootstrap';

const CategoryPage = () => {
    const { category } = useParams();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:8080/api/products/category/${category}`)
            .then(res => setProducts(res.data));
    }, [category]);

    return (
        <div>
            <h2>Category: {category}</h2>
            <Row>
                {products.map(prod => (
                    <Col key={prod.id} md={4} className="mb-3">
                        <Card>
                            <Card.Img variant="top" src={prod.imageUrl} style={{height: '200px'}} />
                            <Card.Body>
                                <Card.Title>{prod.name}</Card.Title>
                                <Link to={`/product/${prod.id}`}>
                                    <Button variant="primary">View</Button>
                                </Link>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};
export default CategoryPage;