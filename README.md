# AttendEase — Employee Attendance Tracker

A web-based employee and attendance management application built with Java, Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript.

## Features

- Dashboard with employee and daily attendance summary cards
- Employee records displayed from the MySQL database
- Employee management through a REST API
- Attendance marking for Present, Absent, and Leave
- Attendance history with employee names, dates, check-in, check-out, and status
- Browser-based frontend served by Spring Boot

## Technology stack

| Layer | Technology |
| --- | --- |
| Backend | Java, Spring Boot |
| Persistence | Spring Data JPA, Hibernate |
| Database | MySQL |
| Frontend | HTML, CSS, JavaScript |
| Build | Maven |

## Project structure

```text
employee-attendance-tracker/
├── src/
│   └── main/
│       ├── java/com/asif/employee_attendance/
│       │   ├── Employee.java
│       │   ├── EmployeeRepository.java
│       │   ├── EmployeeService.java
│       │   ├── EmployeeController.java
│       │   ├── AttendanceRepository.java
│       │   ├── AttendanceService.java
│       │   ├── AttendanceController.java
│       │   └── EmployeeAttendanceWebApplication.java
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── style.css
│           │   └── script.js
│           └── application.properties
├── .gitignore
├── mvnw
├── mvnw.cmd
└── pom.xml
```

## Requirements

- Java 25 or a compatible JDK supported by the Maven project
- MySQL Server
- The Maven wrapper included in this repository

## Database configuration

Create or use a MySQL database named `employee_attendance`, with the employee and attendance tables expected by the JPA entities.

Set the database password as an environment variable. Do not hard-code credentials or commit passwords to Git.

### Windows PowerShell

For the current terminal session:

```powershell
$env:DB_PASSWORD = Read-Host "Enter MySQL password"
```

Check that the variable is set without displaying its value:

```powershell
if ($env:DB_PASSWORD) { "DB_PASSWORD is configured" } else { "DB_PASSWORD is missing" }
```

The application reads the password from `DB_PASSWORD` through `application.properties`.

## Run locally

Open PowerShell in the project root (the folder containing `pom.xml`) and run:

```powershell
.\mvnw.cmd spring-boot:run
```

Then open:

```text
http://localhost:8080
```

## REST endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/employees` | List employees |
| POST | `/api/employees` | Create an employee |
| PUT | `/api/employees/{id}` | Update an employee |
| DELETE | `/api/employees/{id}` | Delete an employee |
| GET | `/api/attendance` | List attendance records |
| POST | `/api/attendance` | Mark attendance |

## Security and repository hygiene

- Keep database passwords in environment variables.
- Do not commit `.env`, IDE settings, compiled classes, or Maven build output.
- Review changes before pushing: `git status` and `git diff`.

## Author

**Shaik Police Asif**  
GitHub: https://github.com/asif0709
