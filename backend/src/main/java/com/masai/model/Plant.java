package com.masai.model;

import java.time.LocalTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Plant {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer id;
    
    private Integer height;
    private Integer spread;
    private String common_name;
    private LocalTime bloom_time;
    private String medicinal_use;
    private String difficulty_level;
    private String temperature;
    private String type;
    private String description;
    private Integer stock;
    private Integer cost;

    private String imageUrl;

    // Planters this plant belongs to (optional backreference)
    @ManyToMany(mappedBy = "plants_list")
    @JsonIgnore
    private List<Planter> planters;

	
}

