package com.anusha.rms.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.anusha.rms.Entity.Project;

public interface ProjectRepository extends JpaRepository<Project,Long> {
    boolean existsByName(String name);

}
