package com.anusha.rms.Controller;

import com.anusha.rms.Dto.*;
import com.anusha.rms.Service.AllocationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/allocations")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class AllocationController {

    private final AllocationService allocationService;

    @PostMapping
    public AllocationResponseDTO createAllocation(
            @Valid @RequestBody AllocationRequestDTO dto) {

        return allocationService.createAllocation(dto);
    }

    @PutMapping("/{id}")
public AllocationResponseDTO updateAllocation(
        @PathVariable Long id,
        @Valid @RequestBody AllocationRequestDTO dto) {

    return allocationService.updateAllocation(id, dto);
}


    @GetMapping
    public List<AllocationResponseDTO> getAllAllocations() {
        return allocationService.getAllAllocations();
    }

    @GetMapping("/employee/{employeeId}")
public List<AllocationResponseDTO> getByEmployee(@PathVariable Long employeeId) {
    return allocationService.getByEmployee(employeeId);
}

@GetMapping("/project/{projectId}")
public List<AllocationResponseDTO> getByProject(@PathVariable Long projectId) {
    return allocationService.getByProject(projectId);
}


    @DeleteMapping("/{id}")
    public String deleteAllocation(@PathVariable Long id) {
        return allocationService.deleteAllocation(id);
    }
    @GetMapping("/paged")
public Page<AllocationResponseDTO> getPagedAllocations(Pageable pageable) {
    return allocationService.getPagedAllocations(pageable);
}
}

