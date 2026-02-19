package com.anusha.rms.Dto;

import com.anusha.rms.Entity.Project;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class ProjectRequestDTO {

    @NotBlank(message = "Project name is required")
    private String name;

    private String clientName;

    private LocalDate startDate;
    private LocalDate endDate;

    private String status;

    public Project toEntity() {
        Project project = new Project();
        project.setName(this.getName());
        project.setClientName(this.getClientName());
        project.setStartDate(this.getStartDate());
        project.setEndDate(this.getEndDate());
        project.setStatus(this.getStatus());
        return project;
    }
}
