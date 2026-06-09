package com.masai.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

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
import com.masai.repository.CustomerDao;
import com.masai.repository.OrderDao;
import com.masai.repository.PlantDao;
import com.masai.repository.PlanterDao;
import com.masai.repository.SeedDao;

@Service
public class CustomerServicesImpl implements CustomerServices {

	@Autowired
	private PasswordEncoder passwordEncoder;
	@Autowired
	private PlanterDao planterDao;

	@Autowired
	private PlantDao plantDao;

	@Autowired
	private SeedDao seedDao;

	@Autowired
	private OrderDao orderDao;

	@Autowired
	private CustomerDao customerDao;

	@Override
	public Customers createCustomer(Customers customer)
			throws CustomerException {

		customer.setPassword(
				passwordEncoder.encode(
						customer.getPassword()));

		return customerDao.save(customer);
	}

	@Override
	public Customers updateCustomer(
			Integer customerId,
			Customers updatedCustomer)
			throws CustomerException {

		Authentication auth = SecurityContextHolder.getContext()
				.getAuthentication();

		String email = auth.getName();

		Customers existingCustomer = customerDao.findById(customerId)
				.orElseThrow(() -> new CustomerException(
						"Customer not found"));

		if (!existingCustomer.getEmail().equals(email)) {
			throw new CustomerException(
					"You are not authorized to update this customer");
		}

		if (updatedCustomer.getCustomer_name() != null) {
			existingCustomer.setCustomer_name(
					updatedCustomer.getCustomer_name());
		}

		if (updatedCustomer.getEmail() != null) {
			existingCustomer.setEmail(
					updatedCustomer.getEmail());
		}

		if (updatedCustomer.getPassword() != null) {
			existingCustomer.setPassword(
					updatedCustomer.getPassword());
		}

		if (updatedCustomer.getCustomer_address() != null) {
			existingCustomer.setCustomer_address(
					updatedCustomer.getCustomer_address());
		}

		return customerDao.save(existingCustomer);
	}

	@Override
	public List<Planter> getPlanters()
			throws PlanterException {

		List<Planter> planters = planterDao.findAll();

		if (planters.isEmpty()) {
			throw new PlanterException(
					"No planters found");
		}

		return planters;
	}

	@Override
	public List<Plant> getPlants()
			throws PlantException {

		List<Plant> plants = plantDao.findAll();

		if (plants.isEmpty()) {
			throw new PlantException(
					"No plants found");
		}

		return plants;
	}

	@Override
	public List<Seeds> getSeeds()
			throws SeedException {

		List<Seeds> seeds = seedDao.findAll();

		if (seeds.isEmpty()) {
			throw new SeedException(
					"No seeds found");
		}

		return seeds;
	}

	@Override
	public Order placeOrder(Order order, Integer customerId)
			throws OrderException, CustomerException {

		if (order == null) {
			throw new OrderException("Please provide a valid order");
		}
		System.out.println("\nIncoming order id = " + order.getId());
		Customers customer = customerDao.findById(customerId)
				.orElseThrow(() -> new CustomerException("Customer not found"));

		order.setCustomer(customer);

		return orderDao.save(order);
	}

	@Override
	public List<Order> getOrders()
			throws OrderException {

		List<Order> orders = orderDao.findAll();

		if (orders.isEmpty()) {
			throw new OrderException(
					"No orders found");
		}

		return orders;
	}

	@Override
	public Customers getProfile() throws CustomerException {

		Authentication auth = SecurityContextHolder.getContext()
				.getAuthentication();

		if (auth == null || !auth.isAuthenticated()) {
			throw new CustomerException("User not authenticated");
		}

		String email = auth.getName();

		Customers customer = customerDao.findByEmail(email);

		if (customer == null) {
			throw new CustomerException("Customer not found");
		}

		return customer;
	}

	@Override
	public Plant getPlantById(Integer id)
			throws PlantException {

		return plantDao.findById(id)
				.orElseThrow(() -> new PlantException(
						"Plant not found with id : " + id));
	}

	@Override
	public Planter getPlanterById(Integer id)
			throws PlanterException {

		return planterDao.findById(id)
				.orElseThrow(() -> new PlanterException(
						"Planter not found with id : " + id));
	}

	@Override
	public Seeds getSeedById(Integer id)
			throws SeedException {

		return seedDao.findById(id)
				.orElseThrow(() -> new SeedException(
						"Seed not found with id : " + id));
	}

	@Override
	public List<Order> getOrdersByCustomer(Integer customerId)
			throws CustomerException, OrderException {

		Customers customer = customerDao.findById(customerId)
				.orElseThrow(() -> new CustomerException("Customer not found"));

		List<Order> orders = orderDao.getOrdersByCustomer(customerId);

		if (orders.isEmpty()) {
			throw new OrderException("No orders found");
		}

		return orders;
	}
}