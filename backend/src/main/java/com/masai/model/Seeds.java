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
public class Seeds {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer id;
    private String imageUrl;

    private String name;
    private LocalTime bloom_time;
    private String watering;
    private String difficulty_level;
    private String temperature;
    private String type;
    private String description;
    private Integer stock;
    private Boolean powerpack;
    private Integer cost;

    @ManyToMany(mappedBy = "seeds_list")
	@JsonIgnore
    private List<Planter> planters;

}
