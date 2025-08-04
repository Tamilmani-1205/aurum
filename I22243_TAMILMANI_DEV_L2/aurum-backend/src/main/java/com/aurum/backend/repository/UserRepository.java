package com.aurum.backend.repository;

import com.aurum.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    @Query(value = "SELECT * FROM users WHERE is_deleted = false", nativeQuery = true)
    List<User> findAllActiveUsers();

    @Query(value = "SELECT * FROM users WHERE email = :email AND is_deleted = false", nativeQuery = true)
    Optional<User> findUserByEmail(@Param("email") String email);
    
    @Query(value = "SELECT u.* FROM users u " +
                   "JOIN User_Organization uo ON u.id = uo.user_id " +
                   "WHERE uo.organization_id = :organizationId AND u.is_deleted = false", nativeQuery = true)
    List<User> findUsersByOrganizationId(@Param("organizationId") Long organizationId);
    
    // Add findByEmail method for authentication
    Optional<User> findByEmail(String email);
} 