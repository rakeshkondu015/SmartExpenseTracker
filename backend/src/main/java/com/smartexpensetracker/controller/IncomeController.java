package com.smartexpensetracker.controller;

import com.smartexpensetracker.entity.Income;
import com.smartexpensetracker.entity.User;
import com.smartexpensetracker.repository.UserRepository;
import com.smartexpensetracker.service.IncomeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/income")
public class IncomeController {

    @Autowired
    private IncomeService incomeService;

    @Autowired
    private UserRepository userRepository;

    private User getAuthenticatedUser() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof UserDetails) {
            String email = ((UserDetails) principal).getUsername();
            return userRepository.findByEmail(email)
                    .orElseThrow(() -> new com.smartexpensetracker.exception.ResourceNotFoundException("User not found"));
        }
        throw new IllegalArgumentException("User not authenticated");
    }

    @PostMapping
    public ResponseEntity<Income> addIncome(@RequestBody Income income) {
        income.setUser(getAuthenticatedUser());
        return ResponseEntity.ok(incomeService.addIncome(income));
    }

    @GetMapping
    public ResponseEntity<List<Income>> getAllIncomes() {
        User user = getAuthenticatedUser();
        return ResponseEntity.ok(incomeService.getIncomesByUserId(user.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteIncome(@PathVariable Long id) {
        incomeService.deleteIncome(id);
        return ResponseEntity.ok().build();
    }
}
