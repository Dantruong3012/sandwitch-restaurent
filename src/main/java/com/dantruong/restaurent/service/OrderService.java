package com.dantruong.restaurent.service;

import com.dantruong.restaurent.entity.Condiment;
import com.dantruong.restaurent.entity.Order;
import com.dantruong.restaurent.repository.CondimentRepo;
import com.dantruong.restaurent.repository.OrderRepo;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {
    private final OrderRepo orderRepo;
    private final CondimentRepo condimentRepo;

    public OrderService(OrderRepo orderRepo, CondimentRepo condimentRepo) {
        this.orderRepo = orderRepo;
        this.condimentRepo = condimentRepo;
    }

//    public  String insertIntoOrder(Order order){
//        orderRepo.save(order);
//        return "Ordern has been created!";
//    }

    public String createOrdersBatch(List<Integer> condimentIds) {
        if (condimentIds == null || condimentIds.isEmpty()) {
            return "Chưa chọn món nào!";
        }
        Order newOrder = new Order();
        newOrder.setCreatedTime(new Timestamp(System.currentTimeMillis()));
        List<Condiment> selectedCondiments = condimentRepo.findAllById(condimentIds);
        newOrder.setCondiments(selectedCondiments);
        orderRepo.save(newOrder);
        return "Đã tạo Order thành công với " + selectedCondiments.size() + " loại nhân!";
    }

    public List<Order> getAllOrder(){
        return orderRepo.findAll();
    }
}
