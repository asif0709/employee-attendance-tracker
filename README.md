[![Java CI](https://github.com/asif0709/employee-attendance-tracker/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/asif0709/employee-attendance-tracker/actions/workflows/ci.yml)

# AttendEase — Employee Attendance Tracker

A web-based employee and attendance management application built with Java, Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript.

## Features

- Dashboard with employee and daily attendance summary cards
- Employee records loaded from MySQL
- Employee management through REST API (create, view, update, and delete)
- Attendance marking for Present, Absent, and Leave
- Attendance history showing employee names, dates, check-in, check-out, and status
- Responsive browser-based frontend served by Spring Boot

## Technology stack

| Layer | Technology |
| --- | --- |
| Backend | Java 25, Spring Boot |
| Persistence | Spring Data JPA, Hibernate |
| Database | MySQL |
| Frontend | HTML, CSS, JavaScript |
| Build | Maven |

## Project structure

```text
employee-attendance-tracker/
├── src/
│   ├── main/
│   │   ├── java/com/asif/employee_attendance/
│   │   └── resources/
│   │       ├── static/          # HTML, CSS, JavaScript
│   │       └── application.properties
│   └── test/
├── sql/schema.sql
├── .github/workflows/ci.yml
├── Dockerfile
├── mvnw
├── mvnw.cmd
└── pom.xml
```

## Requirements

- JDK 25
- MySQL Server 8.x (or a compatible MySQL server)
- Git

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/asif0709/employee-attendance-tracker.git
cd employee-attendance-tracker
```

### 2. Create the database and tables

Run the schema script from the project root:

```bash
mysql -u root -p < sql/schema.sql
```

The schema creates the `employee_attendance` database and the `employees` and `attendance` tables used by the application's JPA entities.

### 3. Configure database environment variables

The application reads its connection settings from environment variables. Do not commit database passwords.

**Windows PowerShell:**

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/employee_attendance"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = Read-Host "Enter MySQL password"
```

**Git Bash:**

```bash
export DB_URL="jdbc:mysql://localhost:3306/employee_attendance"
export DB_USERNAME="root"
read -s -p "Enter MySQL password: " DB_PASSWORD
export DB_PASSWORD
echo
```

### 4. Start the application

**Windows PowerShell:**

```powershell
.\mvnw.cmd spring-boot:run
```

**macOS / Linux / Git Bash:**

```bash
chmod +x mvnw
./mvnw spring-boot:run
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

## Run tests

With a reachable MySQL database configured:

**Windows PowerShell:**

```powershell
.\mvnw.cmd test
```

**macOS / Linux / Git Bash:**

```bash
./mvnw test
```

GitHub Actions runs the Maven verification workflow against a temporary MySQL service on pushes and pull requests. The repository's three initial workflow runs are shown as successful in GitHub Actions.

## REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/employees` | List employees |
| GET | `/api/employees/{id}` | Get an employee |
| POST | `/api/employees` | Create an employee |
| PUT | `/api/employees/{id}` | Update an employee |
| DELETE | `/api/employees/{id}` | Delete an employee |
| GET | `/api/attendance` | List attendance records |
| POST | `/api/attendance` | Mark attendance |

## Configuration reference

| Variable | Purpose | Local default |
| --- | --- | --- |
| `DB_URL` | JDBC connection URL | `jdbc:mysql://localhost:3306/employee_attendance` |
| `DB_USERNAME` | Database username | `root` |
| `DB_PASSWORD` | Database password | Required |
| `PORT` | HTTP port | `8080` |

## Docker

Build the image:

```bash
docker build -t attendease .
```

Run it (the MySQL database must be reachable from the container):

```bash
docker run --rm -p 8080:8080 \
  -e DB_URL="jdbc:mysql://host.docker.internal:3306/employee_attendance" \
  -e DB_USERNAME="root" \
  -e DB_PASSWORD="your-password" \
  attendease
```

For production, use a managed MySQL database, a dedicated least-privilege database user, and secrets stored in your hosting provider's environment settings.

## Security and repository hygiene

- Keep database credentials in environment variables or your hosting provider's secret manager.
- Never commit real passwords, API keys, or production credentials.
- Build output, IDE settings, and local environment files are excluded through `.gitignore`.

## Screenshots and live demo

Screenshots and a public deployment URL will be added after the application has been captured running and deployed. No demo URL is published yet.

## Author

**Shaik Police Asif**  
GitHub: [asif0709](https://github.com/asif0709)
