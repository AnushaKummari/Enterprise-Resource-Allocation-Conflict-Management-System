package com.anusha.rms.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.anusha.rms.Entity.Allocation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface AllocationRepository extends JpaRepository<Allocation, Long> {

    List<Allocation> findByEmployeeIdAndIsDeletedFalse(Long employeeId);

    List<Allocation> findByProjectIdAndIsDeletedFalse(Long projectId);
    Page<Allocation> findByIsDeletedFalse(Pageable pageable);

}
