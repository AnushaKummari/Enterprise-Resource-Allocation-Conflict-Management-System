package com.anusha.rms.Service;

import com.anusha.rms.Dto.*;
import com.anusha.rms.Entity.*;
import com.anusha.rms.Repository.*;
import com.anusha.rms.Exception.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

@Service
@RequiredArgsConstructor
public class AllocationService {

    private final AllocationRepository allocationRepository;
    private final EmployeeRepository employeeRepository;
    private final ProjectRepository projectRepository;

    // CREATE
    public AllocationResponseDTO createAllocation(AllocationRequestDTO dto) {

        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found"));

        Project project = projectRepository.findById(dto.getProjectId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Project not found"));
         // 🔥 PROFESSIONAL VALIDATION
        validateOverallocation(dto, null);
        Allocation allocation = new Allocation();
        allocation.setEmployee(employee);
        allocation.setProject(project);
        allocation.setStartDate(dto.getStartDate());
        allocation.setEndDate(dto.getEndDate());
        allocation.setAllocationPercentage(dto.getAllocationPercentage());

        Allocation saved = allocationRepository.save(allocation);

        return AllocationResponseDTO.fromEntity(saved);
    }
//update
    public AllocationResponseDTO updateAllocation(Long id, AllocationRequestDTO dto) {

    Allocation allocation = allocationRepository.findById(id)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Allocation not found"));

    // Validate before updating
    validateOverallocation(dto, id);

    Employee employee = employeeRepository.findById(dto.getEmployeeId())
            .orElseThrow(() ->
                    new ResourceNotFoundException("Employee not found"));

    Project project = projectRepository.findById(dto.getProjectId())
            .orElseThrow(() ->
                    new ResourceNotFoundException("Project not found"));

    allocation.setEmployee(employee);
    allocation.setProject(project);
    allocation.setStartDate(dto.getStartDate());
    allocation.setEndDate(dto.getEndDate());
    allocation.setAllocationPercentage(dto.getAllocationPercentage());

    Allocation updated = allocationRepository.save(allocation);

    return AllocationResponseDTO.fromEntity(updated);
}


    // GET ALL
    public List<AllocationResponseDTO> getAllAllocations() {

        return allocationRepository.findAll()
                .stream()
                .filter(a -> !a.getIsDeleted())
                .map(AllocationResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AllocationResponseDTO> getByEmployee(Long employeeId) {

    return allocationRepository
            .findByEmployeeIdAndIsDeletedFalse(employeeId)
            .stream()
            .map(AllocationResponseDTO::fromEntity)
            .collect(Collectors.toList());
}

public List<AllocationResponseDTO> getByProject(Long projectId) {

    return allocationRepository
            .findByProjectIdAndIsDeletedFalse(projectId)
            .stream()
            .map(AllocationResponseDTO::fromEntity)
            .collect(Collectors.toList());
}


    // DELETE (Soft delete)
    public String deleteAllocation(Long id) {

        Allocation allocation = allocationRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Allocation not found"));

        allocation.setIsDeleted(true);
        allocationRepository.save(allocation);

        return "Allocation deleted successfully";
    }

    private void validateOverallocation(AllocationRequestDTO dto, Long excludeId) {

    List<Allocation> existingAllocations =
            allocationRepository.findByEmployeeIdAndIsDeletedFalse(dto.getEmployeeId());

    int totalPercentage = dto.getAllocationPercentage();

    for (Allocation allocation : existingAllocations) {

        // Skip self in case of update
        if (excludeId != null && allocation.getId().equals(excludeId)) {
            continue;
        }

        // Check date overlap
        boolean overlaps =
                !(dto.getEndDate().isBefore(allocation.getStartDate()) ||
                  dto.getStartDate().isAfter(allocation.getEndDate()));

        if (overlaps) {
            totalPercentage += allocation.getAllocationPercentage();
        }
    }

    if (totalPercentage > 100) {
        throw new IllegalArgumentException(
                "Overallocation error: Employee allocation exceeds 100%");
    }
}

public Page<AllocationResponseDTO> getPagedAllocations(Pageable pageable) {

    return allocationRepository
            .findByIsDeletedFalse(pageable)
            .map(AllocationResponseDTO::fromEntity);
}

}
