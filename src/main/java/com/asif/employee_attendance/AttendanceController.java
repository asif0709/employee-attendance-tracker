
package com.asif.employee_attendance;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService service;

    public AttendanceController(AttendanceService service) {
        this.service = service;
    }

    @GetMapping
    public List<Attendance> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Attendance mark(@RequestBody Attendance attendance) {
        return service.mark(attendance);
    }
}
