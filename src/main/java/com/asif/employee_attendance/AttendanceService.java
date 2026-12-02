
package com.asif.employee_attendance;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class AttendanceService {

    private final AttendanceRepository repository;
    private final EmployeeRepository employeeRepository;

    public AttendanceService(AttendanceRepository repository,
                             EmployeeRepository employeeRepository) {
        this.repository = repository;
        this.employeeRepository = employeeRepository;
    }

    public List<Attendance> getAll() {
        return repository.findAll();
    }

    public Attendance mark(Attendance attendance) {
        if (!employeeRepository.existsById(attendance.getEmployeeId())) {
            throw new RuntimeException("Employee not found");
        }

        String status = attendance.getStatus();

        if (!List.of("Present", "Absent", "Leave").contains(status)) {
            throw new IllegalArgumentException("Invalid attendance status");
        }

        if (!"Present".equals(status)) {
            attendance.setCheckIn(null);
            attendance.setCheckOut(null);
        }

        return repository.save(attendance);
    }
}
