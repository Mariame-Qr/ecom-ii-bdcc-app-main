package com.example.authentication.inventoryservice.web;

import com.example.authentication.inventoryservice.entities.Product;
import com.example.authentication.inventoryservice.repository.ProductRepository;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/products")
public class ProductPromotionController {

    private final ProductRepository productRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public ProductPromotionController(ProductRepository productRepository, KafkaTemplate<String, String> kafkaTemplate) {
        this.productRepository = productRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    @PostMapping("/{id}/promotion")
    public Product setPromotion(@PathVariable String id, @RequestParam double promotion) {
        Product product = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
        product.setPromotion(promotion);
        Product savedProduct = productRepository.save(product);

        // Publier l'événement Kafka
        String message = String.format("Promotion updated for Product %s: New Promotion %.2f%%", product.getName(), promotion * 100);
        kafkaTemplate.send("product-promotion-events", message);

        return savedProduct;
    }
}

