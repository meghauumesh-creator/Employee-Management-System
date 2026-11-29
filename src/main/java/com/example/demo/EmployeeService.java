package com.example.demo;


import com.example.demo.EmployeeDTO;
import java.math.BigDecimal;
import java.util.List;

public interface EmployeeService {

    EmployeeDTO addEmployee(EmployeeDTO dto);

    List<EmployeeDTO> getAllEmployees();

    EmployeeDTO getEmployeeById(Integer empNo);

    EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO dto);

    void deleteEmployee(Integer empNo);

    List<EmployeeDTO> getEmployeesByPrefix(String letter);

    List<EmployeeDTO> getEmployeesByExperience(int years);

    List<EmployeeDTO> getEmployeesBySalary(BigDecimal minSalary);
}