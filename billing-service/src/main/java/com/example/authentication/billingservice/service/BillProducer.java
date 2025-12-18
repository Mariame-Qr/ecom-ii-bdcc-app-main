package com.example.authentication.billingservice.service;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class BillProducer {
    private final KafkaTemplate<String, String> kafkaTemplate;

    public BillProducer(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void sendBillCreatedEvent(Long billId) {
        String message = "Bill created with ID: " + billId;
        kafkaTemplate.send("billing-events", message);
        System.out.println("Message sent to Kafka: " + message);
    }
}

