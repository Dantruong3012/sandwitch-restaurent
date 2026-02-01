package com.dantruong.restaurent.repository;

import com.dantruong.restaurent.entity.Condiment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CondimentRepo extends JpaRepository<Condiment, Integer> {
}
