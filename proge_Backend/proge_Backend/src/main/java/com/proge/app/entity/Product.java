package com.proge.app.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "products")
public class Product {
    @Id
    private String id;
    private String name;
    private String description;
    private String imageUrl; // URL to image
    private String category; // "Men", "Women", "Kids"
    private Double price;
    private Integer stock;
}