package com.dantruong.restaurent.service;

import com.dantruong.restaurent.entity.Condiment;
import com.dantruong.restaurent.repository.CondimentRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CondimentService {
    private final CondimentRepo condimentRepo;

    public CondimentService(CondimentRepo condimentRepo) {
        this.condimentRepo = condimentRepo;
    }

    public List<Condiment> getAllCondiment(){
        return condimentRepo.findAll();
    }
}
