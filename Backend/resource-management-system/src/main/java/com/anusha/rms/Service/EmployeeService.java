package com.anusha.rms.Service;

import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.anusha.rms.Dto.EmployeeRequestDTO;
import com.anusha.rms.Dto.EmployeeResponseDTO;
import com.anusha.rms.Entity.Employee;
import com.anusha.rms.Exception.DuplicateResourceException;
import com.anusha.rms.Exception.ResourceNotFoundException;
import com.anusha.rms.Repository.EmployeeRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmployeeService {
    private final EmployeeRepository employeeRepository;
     //Creatte
     public EmployeeResponseDTO createEmployee(EmployeeRequestDTO requestDTO) {

        if (employeeRepository.existsByEmail(requestDTO.getEmail())) {
            throw new DuplicateResourceException("Email already exists");
        }

        Employee employee = requestDTO.toEntity();
        Employee saved = employeeRepository.save(employee);

        return EmployeeResponseDTO.fromEntity(saved);
    }

    // ✅ GET BY ID
    public EmployeeResponseDTO getEmployeeById(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        return EmployeeResponseDTO.fromEntity(employee);
    }

    // ✅ GET ALL
    public List<EmployeeResponseDTO> getAllEmployees() {

        return employeeRepository.findAll()
                .stream()
                .filter(Employee::getIsActive) // only active employees
                .map(EmployeeResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    // ✅ UPDATE
    public EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO requestDTO) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        employee.setName(requestDTO.getName());
        employee.setEmail(requestDTO.getEmail());
        employee.setDesignation(requestDTO.getDesignation());

        Employee updated = employeeRepository.save(employee);

        return EmployeeResponseDTO.fromEntity(updated);
    }

    // ✅ SOFT DELETE
    public String deleteEmployee(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));

        employee.setIsActive(false);
        employeeRepository.save(employee);

        return "Employee deactivated successfully";
    }
}