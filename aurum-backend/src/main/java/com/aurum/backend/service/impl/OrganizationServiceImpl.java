package com.aurum.backend.service.impl;

import com.aurum.backend.dto.OrganizationDto;
import com.aurum.backend.entity.Organization;
import com.aurum.backend.entity.User;
import com.aurum.backend.entity.Product;
import com.aurum.backend.repository.OrganizationRepository;
import com.aurum.backend.repository.UserRepository;
import com.aurum.backend.repository.ProductRepository;
import com.aurum.backend.service.OrganizationService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrganizationServiceImpl implements OrganizationService {
    private final OrganizationRepository organizationRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<OrganizationDto> getAllOrganizations() {
        return organizationRepository.findAll().stream()
                .filter(org -> Boolean.FALSE.equals(org.getIsDeleted()))
                .map(org -> modelMapper.map(org, OrganizationDto.class))
                .collect(Collectors.toList());
    }

    @Override
    public OrganizationDto getOrganizationById(Long id) {
        Organization organization = organizationRepository.findById(id)
                .filter(org -> Boolean.FALSE.equals(org.getIsDeleted()))
                .orElseThrow(() -> new RuntimeException("Organization not found"));
        return modelMapper.map(organization, OrganizationDto.class);
    }

    @Override
    @Transactional
    public OrganizationDto createOrganization(OrganizationDto organizationDto) {
        if (!StringUtils.hasText(organizationDto.getName())) {
            throw new IllegalArgumentException("Organization name is required");
        }
        if (!StringUtils.hasText(organizationDto.getEmail())) {
            throw new IllegalArgumentException("Organization email is required");
        }
        
        // Check for email uniqueness
        if (organizationRepository.findAll().stream()
                .anyMatch(org -> org.getEmail().equalsIgnoreCase(organizationDto.getEmail()) 
                        && Boolean.FALSE.equals(org.getIsDeleted()))) {
            throw new DataIntegrityViolationException("Organization email already exists");
        }
        
        Organization organization = modelMapper.map(organizationDto, Organization.class);
        organization.setCreatedAt(LocalDateTime.now());
        organization.setUpdatedAt(LocalDateTime.now());
        organization.setIsDeleted(false);
        organization.setIsActive(true);
        
        Organization saved = organizationRepository.save(organization);
        return modelMapper.map(saved, OrganizationDto.class);
    }

    @Override
    @Transactional
    public OrganizationDto updateOrganization(Long id, OrganizationDto organizationDto) {
        Organization organization = organizationRepository.findById(id)
                .filter(org -> Boolean.FALSE.equals(org.getIsDeleted()))
                .orElseThrow(() -> new RuntimeException("Organization not found"));
        
        if (StringUtils.hasText(organizationDto.getName())) {
            organization.setName(organizationDto.getName());
        }
        if (StringUtils.hasText(organizationDto.getAddress())) {
            organization.setAddress(organizationDto.getAddress());
        }
        if (StringUtils.hasText(organizationDto.getPhone())) {
            organization.setPhone(organizationDto.getPhone());
        }
        if (StringUtils.hasText(organizationDto.getEmail()) && 
            !organization.getEmail().equalsIgnoreCase(organizationDto.getEmail())) {
            // Check for email uniqueness
            if (organizationRepository.findAll().stream()
                    .anyMatch(org -> org.getEmail().equalsIgnoreCase(organizationDto.getEmail()) 
                            && Boolean.FALSE.equals(org.getIsDeleted()))) {
                throw new DataIntegrityViolationException("Organization email already exists");
            }
            organization.setEmail(organizationDto.getEmail());
        }
        
        organization.setUpdatedAt(LocalDateTime.now());
        Organization saved = organizationRepository.save(organization);
        return modelMapper.map(saved, OrganizationDto.class);
    }

    @Override
    @Transactional
    public void deleteOrganization(Long id) {
        Organization organization = organizationRepository.findById(id)
                .filter(org -> Boolean.FALSE.equals(org.getIsDeleted()))
                .orElseThrow(() -> new RuntimeException("Organization not found"));
        
        // 1. Soft delete the organization
        organization.setIsDeleted(true);
        organization.setIsActive(false);
        organization.setUpdatedAt(LocalDateTime.now());
        organizationRepository.save(organization);
        
        // 2. Soft delete all users linked to this organization
        List<User> usersInOrganization = userRepository.findAll().stream()
                .filter(user -> Boolean.FALSE.equals(user.getIsDeleted()))
                .filter(user -> user.getOrganizations() != null)
                .filter(user -> user.getOrganizations().stream()
                        .anyMatch(org -> org.getId().equals(id)))
                .collect(Collectors.toList());
        
        for (User user : usersInOrganization) {
            user.setIsDeleted(true);
            user.setIsActive(false);
            user.setUpdatedAt(LocalDateTime.now());
            userRepository.save(user);
        }
        
        // 3. Soft delete all products associated with this organization
        List<Product> productsInOrganization = productRepository.findAll().stream()
                .filter(product -> Boolean.FALSE.equals(product.getIsDeleted()))
                .filter(product -> product.getOrganization() != null)
                .filter(product -> product.getOrganization().getId().equals(id))
                .collect(Collectors.toList());
        
        for (Product product : productsInOrganization) {
            product.setIsDeleted(true);
            product.setIsActive(false);
            product.setUpdatedAt(LocalDateTime.now());
            productRepository.save(product);
        }
    }
} 