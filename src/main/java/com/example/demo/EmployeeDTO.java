
package com.example.demo;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class EmployeeDTO {

    private Integer empNo;

    @NotBlank(message = "Employee name is required")
    @Size(max = 100, message = "Name cannot exceed 100 characters")
    @Pattern(
        regexp = "^[\\p{L}]+(?:[ '\\-][\\p{L}]+)*$",
        message = "Name must contain only letters, spaces, apostrophes or hyphens"
    )
    private String empName;

    @NotNull(message = "Date of joining is required")
    @PastOrPresent(message = "Future joining dates are not allowed")
    private LocalDate doj;

    @NotBlank(message = "Gender is required")
    private String gender;

    @NotNull(message = "Basic salary is required")
    @DecimalMin(value = "1", message = "Salary must be greater than zero")
    @Digits(integer = 10, fraction = 0, message = "Salary must be a whole number")
    private BigDecimal bsalary;

    public EmployeeDTO() {
    }

    public Integer getEmpNo() {
        return empNo;
    }

    public void setEmpNo(Integer empNo) {
        this.empNo = empNo;
    }

    public String getEmpName() {
        return empName;
    }

    public void setEmpName(String empName) {
        this.empName = empName;
    }

    public LocalDate getDoj() {
        return doj;
    }

    public void setDoj(LocalDate doj) {
        this.doj = doj;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public BigDecimal getBsalary() {
        return bsalary;
    }

    public void setBsalary(BigDecimal bsalary) {
        this.bsalary = bsalary;
    }
}
