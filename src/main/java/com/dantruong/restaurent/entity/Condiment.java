package com.dantruong.restaurent.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "condiments")
public class Condiment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String condiment;
}
