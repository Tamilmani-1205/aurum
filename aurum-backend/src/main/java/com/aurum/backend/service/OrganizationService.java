package com.aurum.backend.service;

import com.aurum.backend.dto.OrganizationDto;
import java.util.List;

public interface OrganizationService {
    List<OrganizationDto> getAllOrganizations();
    OrganizationDto getOrganizationById(Long id);
    OrganizationDto createOrganization(OrganizationDto organizationDto);
    OrganizationDto updateOrganization(Long id, OrganizationDto organizationDto);
    void deleteOrganization(Long id);
} 