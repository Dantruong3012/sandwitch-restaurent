package com.dantruong.restaurent.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.sql.Timestamp;
import java.util.List;

@Entity
@Data
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @Column(name = "created_time")
    private Timestamp createdTime;
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "order_condiments",
            joinColumns = @JoinColumn(name = "order_id"),
            inverseJoinColumns = @JoinColumn(name = "condiment_id")
    )
    private List<Condiment> condiments;
}