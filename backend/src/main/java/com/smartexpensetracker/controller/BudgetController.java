package com.smartexpensetracker.controller;

import com.smartexpensetracker.entity.Budget;
import com.smartexpensetracker.entity.User;
import com.smartexpensetracker.repository.UserRepository;
import com.smartexpensetracker.service.BudgetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    @Autowired
    private BudgetService budgetService;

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
    public ResponseEntity<Budget> addBudget(@RequestBody Budget budget) {
        budget.setUser(getAuthenticatedUser());
        return ResponseEntity.ok(budgetService.addBudget(budget));
    }

    @GetMapping
    public ResponseEntity<List<Budget>> getAllBudgets() {
        User user = getAuthenticatedUser();
        return ResponseEntity.ok(budgetService.getBudgetsByUserId(user.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBudget(@PathVariable Long id) {
        budgetService.deleteBudget(id);
        return ResponseEntity.ok().build();
    }
}
