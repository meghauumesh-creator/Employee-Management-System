package com.example.demo;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // Add Employee
    @Override
    public EmployeeDTO addEmployee(EmployeeDTO dto) {

        Employee employee = new Employee();

        employee.setEmpName(dto.getEmpName());
        employee.setDoj(dto.getDoj());
        employee.setGender(dto.getGender());
        employee.setBsalary(dto.getBsalary());

        Employee savedEmployee = employeeRepository.save(employee);

        return convertToDTO(savedEmployee);
    }

    // Display All Employees
    @Override
    public List<EmployeeDTO> getAllEmployees() {

        return employeeRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Get Employee By ID
    @Override
    public EmployeeDTO getEmployeeById(Integer empNo) {

        Employee employee = employeeRepository.findById(empNo)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Employee not found with ID: " + empNo));

        return convertToDTO(employee);
    }

    // Update Employee
    @Override
    public EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO dto) {

        Employee employee = employeeRepository.findById(empNo)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Employee not found with ID: " + empNo));

        employee.setEmpName(dto.getEmpName());
        employee.setDoj(dto.getDoj());
        employee.setGender(dto.getGender());
        employee.setBsalary(dto.getBsalary());

        Employee updatedEmployee = employeeRepository.save(employee);

        return convertToDTO(updatedEmployee);
    }

    // Delete Employee
    @Override
    public void deleteEmployee(Integer empNo) {

        Employee employee = employeeRepository.findById(empNo)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Employee not found with ID: " + empNo));

        employeeRepository.delete(employee);
    }

    // Search Employee By Name Prefix
    @Override
    public List<EmployeeDTO> getEmployeesByPrefix(String letter) {

        return employeeRepository
                .findByEmpNameStartingWithIgnoreCase(letter)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Search Employee By Experience
    @Override
    public List<EmployeeDTO> getEmployeesByExperience(int years) {

        LocalDate cutoffDate = LocalDate.now().minusYears(years);

        return employeeRepository
                .findByDojBefore(cutoffDate)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Search Employee By Minimum Salary
    @Override
    public List<EmployeeDTO> getEmployeesBySalary(BigDecimal minSalary) {

        return employeeRepository
                .findByBsalaryGreaterThanEqual(minSalary)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Convert Employee Entity To DTO
    private EmployeeDTO convertToDTO(Employee employee) {

        EmployeeDTO dto = new EmployeeDTO();

        dto.setEmpNo(employee.getEmpNo());
        dto.setEmpName(employee.getEmpName());
        dto.setDoj(employee.getDoj());
        dto.setGender(employee.getGender());
        dto.setBsalary(employee.getBsalary());

        return dto;
    }
}
