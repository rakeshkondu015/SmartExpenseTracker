package com.smartexpensetracker.service;

import com.smartexpensetracker.entity.Budget;
import com.smartexpensetracker.repository.BudgetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BudgetService {

    @Autowired
    private BudgetRepository budgetRepository;

    public Budget addBudget(Budget budget) {
        return budgetRepository.save(budget);
    }

    public List<Budget> getBudgetsByUserId(Long userId) {
        return budgetRepository.findByUser_Id(userId);
    }

    public void deleteBudget(Long id) {
        budgetRepository.deleteById(id);
    }
}
