package com.dantruong.restaurent.controller;

import com.dantruong.restaurent.entity.Condiment;
import com.dantruong.restaurent.entity.Order;
import com.dantruong.restaurent.service.CondimentService;
import com.dantruong.restaurent.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/restaurent/order/application")
@CrossOrigin("*")
public class AppController {
    private final OrderService orderService;
    private final CondimentService condimentService;

    public AppController(OrderService orderService, CondimentService condimentService) {
        this.orderService = orderService;
        this.condimentService = condimentService;
    }

    // tao order
    @PostMapping("/create-order-batch")
    public String createOrderBatch(@RequestBody List<Integer> condimentIds){
        return orderService.createOrdersBatch(condimentIds);
    }

    // xem order
    @GetMapping("/get-order-list")
    public List<Order> getAllOrder(){
        return  orderService.getAllOrder();
    }

    // Xem toan bo condiment

    @GetMapping("/get-all-condiment")
    public List<Condiment> getAllCondiment(){
        return condimentService.getAllCondiment();
    }
}
