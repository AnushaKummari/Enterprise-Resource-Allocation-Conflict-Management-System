package com.anusha.rms.Dto;

import com.anusha.rms.Entity.Employee;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class EmployeeRequestDTO {

    @NotBlank(message = "Name is required")
    @Size(max = 100)
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    @Size(max = 150)
    private String email;

    @Size(max = 100)
    private String designation;

    public  Employee toEntity() {
        Employee employee = new Employee();
        employee.setName(this.getName());
        employee.setEmail(this.getEmail());
        employee.setDesignation(this.getDesignation());
        return employee;
    }
}
