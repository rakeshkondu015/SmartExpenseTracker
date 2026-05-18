package com.smartexpensetracker.service;

import com.smartexpensetracker.entity.Income;
import com.smartexpensetracker.repository.IncomeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncomeService {

    @Autowired
    private IncomeRepository incomeRepository;

    public Income addIncome(Income income) {
        return incomeRepository.save(income);
    }

    public List<Income> getIncomesByUserId(Long userId) {
        return incomeRepository.findByUser_Id(userId);
    }

    public void deleteIncome(Long id) {
        incomeRepository.deleteById(id);
    }
}
