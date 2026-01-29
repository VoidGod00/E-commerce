package com.proge.app.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;
import java.time.LocalDateTime;

@Data
@Document(collection = "orders")
public class Order {
    @Id
    private String id;
    private String userId;
    private List<Product> products; // Simplified: embedding products
    private Double totalAmount;
    private String status; // "PENDING", "COMPLETED"
    private LocalDateTime orderDate = LocalDateTime.now();
}