package com.proge.app.controller;
import com.proge.app.entity.Product;
import com.proge.app.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    @Autowired
    private ProductService productService;

    @GetMapping
    public List<Product> getAll() { return productService.getAllProducts(); }

    @GetMapping("/{id}")
    public Product getOne(@PathVariable String id) { return productService.getProductById(id); }

    @PostMapping
    public Product add(@RequestBody Product product) { return productService.saveProduct(product); }

    @GetMapping("/category/{category}")
    public List<Product> getByCategory(@PathVariable String category) { return productService.getProductsByCategory(category); }

    @GetMapping("/search")
    public List<Product> search(@RequestParam String q) { return productService.searchProducts(q); }
}