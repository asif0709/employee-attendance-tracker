
package com.asif.employee_attendance;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AttendanceRepository
        extends JpaRepository<Attendance, Integer> {

    List<Attendance> findByAttendanceDate(LocalDate date);

    List<Attendance> findByEmployeeId(Integer employeeId);
}
