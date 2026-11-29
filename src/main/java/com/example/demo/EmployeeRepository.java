
package com.example.demo;
import com.example.demo.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.math.BigDecimal;
import java.util.List;

@Repository
public interface EmployeeRepository
        extends JpaRepository<Employee, Integer> {

    List<Employee> findByEmpNameStartingWithIgnoreCase(String letter);

    List<Employee> findByDojBefore(LocalDate cutoffDate);

    List<Employee> findByBsalaryGreaterThanEqual(BigDecimal salary);
}
