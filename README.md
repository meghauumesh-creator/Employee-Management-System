# Employee-Management-System

A full-stack web-based mini project developed using Java, Spring Boot, Spring Data JPA, **H2 Database (no MySQL)**, HTML5, CSS3, Bootstrap 5 and JavaScript.

## **Features**

- Dashboard displaying the total number of employees
- Add new employee records with automatic employee ID generation
- View all employee details in a structured table
- Update existing employee information
- Delete employee records
- Search employees by employee ID
- Search employees by name prefix
- Search employees based on years of experience
- Filter employees based on minimum basic salary
- Input validation for employee name, salary and date of joining
- Gender selection: Male, Female and Other
- Date of joining displayed in DD/MM/YYYY format
- Success messages when employees are added, updated or deleted
- Responsive and attractive user interface with a blue and purple theme
- H2 file-based database for storing employee records

## **Requirements**

- JDK 17 or later (according to project configuration)
- Eclipse IDE with Spring Tools
- Maven
- Internet connection for the first Maven dependency download and Bootstrap CDN

## **Import into Eclipse**

1. Clone or download the project from GitHub.
2. Open Eclipse with Spring Tools.
3. Select **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `EmployeeManagement` folder.
5. Select `pom.xml` and click **Finish**.
6. If required, right-click the project → **Maven → Update Project**.

## **Run the project**

1. Open `EmployeeManagementApplication.java`.
2. Right-click → **Run As → Spring Boot App**.
3. Wait until the Console shows that the application has started on port 8080.
4. Open `http://localhost:8080/` in Chrome.
5. The Employee Management System dashboard will appear.

## **Main dashboard**

The dashboard provides an overview of employee records and navigation to different operations.

The application includes the following sections:

- **Dashboard:** Displays the total number of employees.
- **Add Employee:** Enter and save new employee details.
- **View Employees:** Display all employee records.
- **Search Employee:** Find an employee using their employee number.
- **Reports:** Generate reports based on name prefix, experience and minimum salary.
- **Edit Employee:** Modify existing employee information.
- **Delete Employee:** Remove employee records.

## **H2 Database**

The project uses a file-based H2 database. No MySQL installation, MySQL Workbench, database creation or external database server is required.

Database configuration:

- Database: H2
- JDBC URL: `jdbc:h2:file:./data/employee_db`
- User Name: `sa`
- Password: leave blank

H2 Console: `http://localhost:8080/h2-console`

The employee table is managed automatically through Spring Data JPA and Hibernate.

## **REST API Endpoints**

Base URL: `/api/v1/employees`

| **Operation** | **Method** | **URL** |
|---|---|---|
| Add employee | POST | `/api/v1/employees` |
| View all employees | GET | `/api/v1/employees` |
| View employee by ID | GET | `/api/v1/employees/{empNo}` |
| Update employee | PUT | `/api/v1/employees/{empNo}` |
| Delete employee | DELETE | `/api/v1/employees/{empNo}` |
| Search by name prefix | GET | `/api/v1/employees/reports/prefix` |
| Search by experience | GET | `/api/v1/employees/reports/experience` |
| Search by minimum salary | GET | `/api/v1/employees/reports/salary` |

## **Example JSON**

### Example JSON

```json
{
  "empName": "Asha Kumar",
  "doj": "2026-11-20",
  "gender": "Female",
  "bsalary": 45000
}
```


## **Before Project Evaluation**

1. Open the dashboard and check the total employee count.
2. Add a new employee and verify the success message and generated employee ID.
3. Open View Employees and check the employee details.
4. Search for an employee using their employee number.
5. Edit an existing employee record.
6. Delete a test employee record.
7. Open Reports and test all three report options.

## **🚀 Live Demo**

[Click here to open Employee Management System](https://employee-management-system-production-c9e8e423.up.railway.app/)

## Project Output Screenshots


## Project Output Screenshots

### 1. Dashboard
![Dashboard](./Screenshot/Dashboard.png)

### 2. Add Employee
![Add Employee](./Screenshot/AddEmployee.png)

### 3. View Employee
![View Employee](./Screenshot/ViewEmployee.png)

### 4. Search Employee by ID
![Search Employee by ID](./Screenshot/SearchEmployeeByID.png)

### 5. Report 1 - Search by Prefix
![Search by Prefix](./Screenshot/Report1Searchbyprefix.png)

### 6. Report 2 - Search by Experience
![Search by Experience](./Screenshot/Report2SearchbyExperience.png)

### 7. Report 3 - Search by Minimum Salary
![Search by Minimum Salary](./Screenshot/Report3SearchbyMinimumSalary.png)
