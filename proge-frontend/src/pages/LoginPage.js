import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ setUser }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        console.log("Attempting login with:", username, password); // DEBUG 1

        axios.post('http://localhost:8080/api/users/login', { username, password })
            .then(res => {
                console.log("Backend Response:", res.data); // DEBUG 2

                // Check if response is empty string or valid object
                if (res.data && res.data.id) {
                    console.log("Login Success! Redirecting..."); // DEBUG 3
                    setUser(res.data);
                    navigate('/'); // Try to go to Home Page
                } else {
                    console.log("Login Failed: Invalid Creds"); // DEBUG 4
                    alert("Invalid credentials");
                }
            })
            .catch(err => {
                console.error("Login Error:", err); // DEBUG 5
                alert("Something went wrong. Check Console.");
            });
    };

    return (
        <Container style={{ maxWidth: '400px', marginTop: '50px' }}>
            <h2>Login</h2>
            <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3">
                    <Form.Label>Username</Form.Label>
                    <Form.Control type="text" onChange={(e) => setUsername(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" onChange={(e) => setPassword(e.target.value)} />
                </Form.Group>
                <Button variant="primary" type="submit">Login</Button>
            </Form>
        </Container>
    );
};
export default LoginPage;