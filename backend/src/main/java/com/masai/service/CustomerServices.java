package com.masai.service;

import java.util.List;

import com.masai.Errors.CustomerException;
import com.masai.Errors.OrderException;
import com.masai.Errors.PlantException;
import com.masai.Errors.PlanterException;
import com.masai.Errors.SeedException;
import com.masai.model.Customers;
import com.masai.model.Order;
import com.masai.model.Plant;
import com.masai.model.Planter;
import com.masai.model.Seeds;

public interface CustomerServices {
	public Customers createCustomer(Customers cs) throws CustomerException;

	public Customers getProfile()
			throws CustomerException;

	public Customers updateCustomer(
			Integer customerId,
			Customers customer)
			throws CustomerException;

	public List<Planter> getPlanters() throws PlanterException;

	public List<Plant> getPlants() throws PlantException;

	public List<Seeds> getSeeds() throws SeedException;

	public Order placeOrder(Order order, Integer customerId)
			throws OrderException, CustomerException;

	public List<Order> getOrders()
			throws OrderException;

	Plant getPlantById(Integer id)
			throws PlantException;

	Planter getPlanterById(Integer id)
			throws PlanterException;

	Seeds getSeedById(Integer id)
			throws SeedException;

    List<Order> getOrdersByCustomer(Integer customerId)
        throws CustomerException, OrderException;
}
