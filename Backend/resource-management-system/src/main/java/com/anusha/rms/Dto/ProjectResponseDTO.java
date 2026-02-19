package com.anusha.rms.Dto;

import com.anusha.rms.Entity.Project;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class ProjectResponseDTO {

    private Long id;
    private String name;
    private String clientName;
    private LocalDate startDate;
    private LocalDate endDate;
    private String status;
    private Boolean isActive;
    private LocalDateTime createdAt;

    public static ProjectResponseDTO fromEntity(Project project) {
        return ProjectResponseDTO.builder()
                .id(project.getId())
                .name(project.getName())
                .clientName(project.getClientName())
                .startDate(project.getStartDate())
                .endDate(project.getEndDate())
                .status(project.getStatus())
                .isActive(project.getIsActive())
                .createdAt(project.getCreatedAt())
                .build();
    }
}
