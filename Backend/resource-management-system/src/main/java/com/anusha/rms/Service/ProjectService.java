package com.anusha.rms.Service;

import com.anusha.rms.Dto.ProjectRequestDTO;
import com.anusha.rms.Dto.ProjectResponseDTO;
import com.anusha.rms.Entity.Project;
import com.anusha.rms.Repository.ProjectRepository;
import com.anusha.rms.Exception.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;

    // CREATE
    public ProjectResponseDTO createProject(ProjectRequestDTO dto) {

        if (projectRepository.existsByName(dto.getName())) {
            throw new DuplicateResourceException("Project already exists");
        }

        Project project = dto.toEntity();
        Project saved = projectRepository.save(project);

        return ProjectResponseDTO.fromEntity(saved);
    }

    // GET BY ID
    public ProjectResponseDTO getProjectById(Long id) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Project not found with id: " + id));

        return ProjectResponseDTO.fromEntity(project);
    }

    // GET ALL
    public List<ProjectResponseDTO> getAllProjects() {

        return projectRepository.findAll()
                .stream()
                .filter(Project::getIsActive)
                .map(ProjectResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    // UPDATE
    public ProjectResponseDTO updateProject(Long id, ProjectRequestDTO dto) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Project not found with id: " + id));

        project.setName(dto.getName());
        project.setClientName(dto.getClientName());
        project.setStartDate(dto.getStartDate());
        project.setEndDate(dto.getEndDate());
        project.setStatus(dto.getStatus());

        Project updated = projectRepository.save(project);

        return ProjectResponseDTO.fromEntity(updated);
    }

    // SOFT DELETE
    public String deleteProject(Long id) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Project not found with id: " + id));

        project.setIsActive(false);
        projectRepository.save(project);

        return "Project deactivated successfully";
    }
}
