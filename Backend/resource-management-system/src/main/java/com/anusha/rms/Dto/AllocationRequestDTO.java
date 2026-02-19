package com.anusha.rms.Dto;

import com.anusha.rms.Entity.*;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class AllocationRequestDTO {

    @NotNull
    private Long employeeId;

    @NotNull
    private Long projectId;

    @NotNull
    private LocalDate startDate;

    @NotNull
    private LocalDate endDate;

    @Min(1)
    @Max(100)
    private Integer allocationPercentage;
}
