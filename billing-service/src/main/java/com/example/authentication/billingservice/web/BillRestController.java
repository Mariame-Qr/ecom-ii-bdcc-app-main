package com.example.authentication.billingservice.web;

import com.example.authentication.billingservice.entities.Bill;
import com.example.authentication.billingservice.feign.CustomerRestClient;
import com.example.authentication.billingservice.feign.ProductRestClient;
import com.example.authentication.billingservice.repository.BillRepository;
import com.example.authentication.billingservice.repository.ProductItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class BillRestController {
    @Autowired
    private BillRepository billRepository;
    @Autowired
    private ProductItemRepository productItemRepository;
    @Autowired
    private CustomerRestClient customerRestClient;
    @Autowired
    private ProductRestClient productRestClient;
    @Autowired
    private KafkaTemplate<String, String> kafkaTemplate;

    @PostMapping(path = "/bills")
    public Bill saveBill(@RequestBody Bill bill) {
        // Ensure bidirectional relationship is set
        if (bill.getProductItems() != null) {
            bill.getProductItems().forEach(p -> {
                p.setBill(bill);
                // Récupérer les infos produit pour appliquer la promotion
                var product = productRestClient.getProductById(p.getProductId());
                if (product != null) {
                    double finalPrice = product.getPrice() * (1 - product.getPromotion());
                    p.setUnitPrice(finalPrice);
                }
            });
        }
        Bill savedBill = billRepository.save(bill);

        // Publish event to Kafka
        kafkaTemplate.send("billing-events", "New Bill Created with ID: " + savedBill.getId());

        return savedBill;
    }

    @GetMapping(path = "/bills/{id}")
    public Bill getBill(@PathVariable Long id){
        Bill bill = billRepository.findById(id).get();
        bill.setCustomer(customerRestClient.getCustomerById(bill.getCustomerId()));
        bill.getProductItems().forEach(productItem -> {
            productItem.setProduct(productRestClient.getProductById(productItem.getProductId()));
        });
        return bill;
    }
    // 🆕 NOUVEAU : Endpoint pour récupérer les factures d'un client
    @GetMapping(path = "/bills")
    public List<Bill> getBillsByCustomer(@RequestParam(required = false) Long customerId){
        if(customerId != null) {
            List<Bill> bills = billRepository.findByCustomerId(customerId);
            bills.forEach(bill -> {
                bill.setCustomer(customerRestClient.getCustomerById(bill.getCustomerId()));
                bill.getProductItems().forEach(productItem -> {
                    productItem.setProduct(productRestClient.getProductById(productItem.getProductId()));
                });
            });
            return bills;
        }
        // Si pas de customerId, retourner toutes les factures
        return billRepository.findAll();
    }
}