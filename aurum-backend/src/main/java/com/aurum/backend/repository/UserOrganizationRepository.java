package com.aurum.backend.repository;

import com.aurum.backend.entity.UserOrganization;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserOrganizationRepository extends JpaRepository<UserOrganization, Long> {
    @Query(value = "SELECT * FROM user_organization WHERE user_id = :userId AND is_deleted = false", nativeQuery = true)
    List<UserOrganization> findByUserId(@Param("userId") Long userId);
} 