package com.example.authentication.billingservice.repository;

import com.example.authentication.billingservice.entities.ProductItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(exported = false)
public interface ProductItemRepository extends JpaRepository<ProductItem, Long> {
}
