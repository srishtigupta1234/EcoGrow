package com.masai.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Planter {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer id;
    private String name;
    private Integer height;
    private Integer capacity;
    private String drainage_holes;
    private String color;
    private String shape;
    private Integer stock;
    private Double cost;
    private String imageUrl;

    // 🔁 Many-to-Many with Plant
    @ManyToMany
	@JsonIgnore
    private List<Plant> plants_list;

    // 🔁 Many-to-Many with Seeds
    @ManyToMany
	@JsonIgnore
    private List<Seeds> seeds_list;

    // 🔁 Many-to-One with Address
    @ManyToOne
	@JsonIgnore
    private Address address;
    
    
    
    
}
