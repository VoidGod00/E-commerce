import React from 'react';
import axios from 'axios';
import { Table, Button } from 'react-bootstrap';

const CartPage = ({ cart, user }) => {

    const placeOrder = () => {
        if (!user) {
            alert("Please login first");
            return;
        }
        const order = {
            userId: user.id,
            products: cart,
            totalAmount: cart.reduce((sum, item) => sum + item.price, 0)
        };

        axios.post('http://localhost:8080/api/orders', order)
            .then(() => alert("Order Placed Successfully!"))
            .catch(err => console.error(err));
    };

    return (
        <div>
            <h2>Your Cart</h2>
            <Table striped bordered hover>
                <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                </tr>
                </thead>
                <tbody>
                {cart.map((item, index) => (
                    <tr key={index}>
                        <td>{item.name}</td>
                        <td>${item.price}</td>
                    </tr>
                ))}
                </tbody>
            </Table>
            <h4>Total: ${cart.reduce((sum, item) => sum + item.price, 0)}</h4>
            {cart.length > 0 && <Button variant="primary" onClick={placeOrder}>Checkout</Button>}
        </div>
    );
};
export default CartPage;