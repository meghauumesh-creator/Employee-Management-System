package com.example.demo;


import com.example.demo.EmployeeDTO;
import com.example.demo.EmployeeService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Add Employee
    @PostMapping
    public ResponseEntity<EmployeeDTO> addEmployee(
            @Valid @RequestBody EmployeeDTO dto) {

        EmployeeDTO saved = employeeService.addEmployee(dto);

        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    // Display All Employees
    @GetMapping
    public ResponseEntity<List<EmployeeDTO>> getAllEmployees() {

        return ResponseEntity.ok(
                employeeService.getAllEmployees());
    }

    // Get Employee By ID
    @GetMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> getEmployeeById(
            @PathVariable Integer empNo) {

        return ResponseEntity.ok(
                employeeService.getEmployeeById(empNo));
    }

    // Update Employee
    @PutMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> updateEmployee(
            @PathVariable Integer empNo,
            @Valid @RequestBody EmployeeDTO dto) {

        return ResponseEntity.ok(
                employeeService.updateEmployee(empNo, dto));
    }

    // Delete Employee
    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> deleteEmployee(
            @PathVariable Integer empNo) {

        employeeService.deleteEmployee(empNo);

        return ResponseEntity.noContent().build();
    }

    // Report: Employee Name Prefix
    @GetMapping("/reports/prefix")
    public ResponseEntity<List<EmployeeDTO>> getEmployeesByPrefix(
            @RequestParam String letter) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByPrefix(letter));
    }

    // Report: Employee Experience
    @GetMapping("/reports/experience")
    public ResponseEntity<List<EmployeeDTO>> getEmployeesByExperience(
            @RequestParam int years) {

        return ResponseEntity.ok(
                employeeService.getEmployeesByExperience(years));
    }

    // Report: Minimum Salary
    @GetMapping("/reports/salary")
    public ResponseEntity<List<EmployeeDTO>> getEmployeesBySalary(
            @RequestParam BigDecimal minSalary) {

        return ResponseEntity.ok(
                employeeService.getEmployeesBySalary(minSalary));
    }
}
