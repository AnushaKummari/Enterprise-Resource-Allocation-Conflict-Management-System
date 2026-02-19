package com.anusha.rms.Controller;

import com.anusha.rms.Dto.EmployeeRequestDTO;
import com.anusha.rms.Dto.EmployeeResponseDTO;
import com.anusha.rms.Service.EmployeeService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:3000")

@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

    // ✅ CREATE
    @PostMapping
    public EmployeeResponseDTO createEmployee(
            @Valid @RequestBody EmployeeRequestDTO requestDTO) {

        return employeeService.createEmployee(requestDTO);
    }

    // ✅ GET BY ID
    @GetMapping("/{id}")
    public EmployeeResponseDTO getEmployeeById(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    // ✅ GET ALL
    @GetMapping
    public List<EmployeeResponseDTO> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    // ✅ UPDATE
    @PutMapping("/{id}")
    public EmployeeResponseDTO updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeRequestDTO requestDTO) {

        return employeeService.updateEmployee(id, requestDTO);
    }

    // ✅ DELETE (Soft delete)
    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable Long id) {
        return employeeService.deleteEmployee(id);
    }

    
}
