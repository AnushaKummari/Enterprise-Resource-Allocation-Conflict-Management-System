package com.anusha.rms.Dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

import com.anusha.rms.Entity.Employee;

@Data
@Builder
public class EmployeeResponseDTO {

    private Long id;
    private String name;
    private String email;
    private String designation;
    private Boolean isActive;
    private LocalDateTime createdAt;

    public static EmployeeResponseDTO fromEntity(Employee employee) {
    return EmployeeResponseDTO.builder()
            .id(employee.getId())
            .name(employee.getName())
            .email(employee.getEmail())
            .designation(employee.getDesignation())
            .isActive(employee.getIsActive())
            .createdAt(employee.getCreatedAt())
            .build();
}

}
