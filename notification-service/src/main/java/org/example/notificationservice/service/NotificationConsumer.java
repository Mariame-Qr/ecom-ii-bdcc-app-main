package org.example.notificationservice.service;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class NotificationConsumer {

    @KafkaListener(topics = "facturation", groupId = "notification-group")
    public void listen(String message) {
        System.out.println("=================================================");
        System.out.println("REÇU VIA KAFKA : " + message);
        System.out.println("Simulation d'envoi d'email pour : " + message);
        System.out.println("=================================================");
    }
}
