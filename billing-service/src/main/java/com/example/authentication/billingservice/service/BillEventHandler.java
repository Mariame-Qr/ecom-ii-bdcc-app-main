package com.example.authentication.billingservice.service;

import com.example.authentication.billingservice.entities.Bill;
import org.springframework.data.rest.core.annotation.HandleAfterCreate;
import org.springframework.data.rest.core.annotation.RepositoryEventHandler;
import org.springframework.stereotype.Component;

@Component
@RepositoryEventHandler(Bill.class)
public class BillEventHandler {
    private final BillProducer billProducer;

    public BillEventHandler(BillProducer billProducer) {
        this.billProducer = billProducer;
    }

    @HandleAfterCreate
    public void handleBillSave(Bill bill) {
        System.out.println("BillEventHandler: Bill created with ID: " + bill.getId());
        billProducer.sendBillCreatedEvent(bill.getId());
    }
}
