package org.example.notificationservice.service;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class KafkaConsumerService {

    private final SimpMessagingTemplate messagingTemplate;

    public KafkaConsumerService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @KafkaListener(topics = "notification-topic", groupId = "notification-group")
    public void listenNotification(String message) {
        System.out.println("Received Message in group notification-group: " + message);
        // Envoyer au frontend
        messagingTemplate.convertAndSend("/topic/notifications", message);
    }

    @KafkaListener(topics = "billing-events", groupId = "notification-group")
    public void listenBilling(String message) {
        System.out.println("New Bill Created: " + message);
        // Envoyer au frontend
        messagingTemplate.convertAndSend("/topic/notifications", "BILL: " + message);
    }

    @KafkaListener(topics = "product-promotion-events", groupId = "notification-group")
    public void listenPromotion(String message) {
        System.out.println("PROMOTION ALERT: " + message);
        // Envoyer au frontend
        messagingTemplate.convertAndSend("/topic/notifications", "PROMO: " + message);
    }
}

