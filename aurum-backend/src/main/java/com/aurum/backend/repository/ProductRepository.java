package com.aurum.backend.repository;

import com.aurum.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    @Query("SELECT p FROM Product p WHERE p.isDeleted = false AND p.isActive = true")
    List<Product> findByIsDeletedFalseAndIsActiveTrue();
    
    @Query("SELECT p FROM Product p WHERE p.organization.id = :organizationId AND p.isDeleted = false AND p.isActive = true")
    List<Product> findByOrganizationIdAndIsDeletedFalseAndIsActiveTrue(@Param("organizationId") Long organizationId);
    
    @Query("SELECT p FROM Product p WHERE p.id = :id AND p.isDeleted = false AND p.isActive = true")
    Optional<Product> findByIdAndIsDeletedFalseAndIsActiveTrue(@Param("id") Long id);
} 