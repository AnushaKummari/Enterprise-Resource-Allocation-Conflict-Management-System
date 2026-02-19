package com.anusha.rms.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.anusha.rms.Entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee,Long> {

      Optional<Employee> findByEmail(String email);
      boolean existsByEmail(String email);
}
