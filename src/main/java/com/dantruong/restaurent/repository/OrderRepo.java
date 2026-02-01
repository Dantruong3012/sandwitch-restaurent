package com.dantruong.restaurent.repository;

import com.dantruong.restaurent.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepo extends JpaRepository<Order, Integer> {
}
