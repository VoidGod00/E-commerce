import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Row, Col, Button, Image } from 'react-bootstrap';

const ProductPage = ({ addToCart }) => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8080/api/products/${id}`)
            .then(res => setProduct(res.data));
    }, [id]);

    if (!product) return <div>Loading...</div>;

    return (
        <Row>
            <Col md={6}>
                <Image src={product.imageUrl} fluid />
            </Col>
            <Col md={6}>
                <h2>{product.name}</h2>
                <h4 className="text-muted">${product.price}</h4>
                <p>{product.description}</p>
                <p>Category: {product.category}</p>
                <Button variant="success" onClick={() => addToCart(product)}>Add to Cart</Button>
            </Col>
        </Row>
    );
};
export default ProductPage;