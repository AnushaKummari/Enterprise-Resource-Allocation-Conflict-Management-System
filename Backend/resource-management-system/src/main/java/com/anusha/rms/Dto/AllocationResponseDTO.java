package com.anusha.rms.Dto;

import com.anusha.rms.Entity.Allocation;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class AllocationResponseDTO {

    private Long id;
    private String employeeName;
    private String projectName;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer allocationPercentage;

    public static AllocationResponseDTO fromEntity(Allocation allocation) {
        return AllocationResponseDTO.builder()
                .id(allocation.getId())
                .employeeName(allocation.getEmployee().getName())
                .projectName(allocation.getProject().getName())
                .startDate(allocation.getStartDate())
                .endDate(allocation.getEndDate())
                .allocationPercentage(allocation.getAllocationPercentage())
                .build();
    }
}
