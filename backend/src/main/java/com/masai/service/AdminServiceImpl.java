package com.masai.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.masai.Errors.AdminException;
import com.masai.Errors.CustomerException;
import com.masai.Errors.OrderException;
import com.masai.Errors.PlantException;
import com.masai.Errors.PlanterException;
import com.masai.Errors.SeedException;
import com.masai.model.Admin;
import com.masai.model.Customers;
import com.masai.model.Order;
import com.masai.model.Plant;
import com.masai.model.Planter;
import com.masai.model.Seeds;
import com.masai.repository.AdminDao;
import com.masai.repository.CustomerDao;
import com.masai.repository.OrderDao;
import com.masai.repository.PlantDao;
import com.masai.repository.PlanterDao;
import com.masai.repository.SeedDao;

@Service
public class AdminServiceImpl implements AdminServices {
	@Autowired
	private PasswordEncoder passwordEncoder;

	@Autowired
	private AdminDao aDao;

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

	private void validateAdmin() throws AdminException {

		Authentication auth = SecurityContextHolder.getContext()
				.getAuthentication();

		if (auth == null ||
				auth.getAuthorities().stream()
						.noneMatch(a -> a.getAuthority()
								.equals("ROLE_ADMIN"))) {

			throw new AdminException(
					"Only Admin can perform this operation");
		}
	}

	@Override
	public Admin registerAdmin(Admin admin)
			throws AdminException {

		admin.setPassword(
				passwordEncoder.encode(
						admin.getPassword()));

		return aDao.save(admin);
	}

	@Override
	public Planter registerPlanter(Planter planter)
			throws PlanterException, AdminException {

		validateAdmin();

		if (planter == null) {
			throw new PlanterException(
					"Invalid planter data");
		}

		return planterDao.save(planter);
	}

	@Override
	public Planter updatePlanter(Planter planter)
			throws PlanterException, AdminException {

		validateAdmin();

		if (planter == null ||
				planter.getId() == null) {

			throw new PlanterException(
					"Planter ID required");
		}

		Planter existing = planterDao.findById(
				planter.getId())
				.orElseThrow(() -> new PlanterException(
						"Planter not found"));

		if (planter.getHeight() != null)
			existing.setHeight(
					planter.getHeight());

		if (planter.getCapacity() != null)
			existing.setCapacity(
					planter.getCapacity());

		if (planter.getDrainage_holes() != null)
			existing.setDrainage_holes(
					planter.getDrainage_holes());

		if (planter.getColor() != null)
			existing.setColor(
					planter.getColor());

		if (planter.getShape() != null)
			existing.setShape(
					planter.getShape());

		if (planter.getStock() != null)
			existing.setStock(
					planter.getStock());

		if (planter.getCost() != null)
			existing.setCost(
					planter.getCost());
		if (planter.getImageUrl() != null)
			existing.setImageUrl(
					planter.getImageUrl());
		return planterDao.save(existing);
	}

	@Override
	public Planter deletePlanter(Integer id)
			throws PlanterException, AdminException {

		validateAdmin();

		Planter planter = planterDao.findById(id)
				.orElseThrow(() -> new PlanterException(
						"Planter not found"));

		planterDao.delete(planter);

		return planter;
	}

	@Override
	public List<Planter> getPlanters()
			throws PlanterException, AdminException {

		validateAdmin();

		List<Planter> planters = planterDao.findAll();

		if (planters.isEmpty()) {
			throw new PlanterException(
					"No planters found");
		}

		return planters;
	}

	@Override
	public Plant registerPlant(Plant plant)
			throws PlantException, AdminException {

		validateAdmin();

		if (plant == null) {
			throw new PlantException(
					"Invalid plant data");
		}

		return plantDao.save(plant);
	}

	@Override
	public Plant deletePlant(Integer id)
			throws PlantException, AdminException {

		validateAdmin();

		Plant plant = plantDao.findById(id)
				.orElseThrow(() -> new PlantException(
						"Plant not found"));

		plantDao.delete(plant);

		return plant;
	}

	@Override
	public Plant updatePlant(Plant plant)
			throws PlantException, AdminException {

		validateAdmin();

		if (plant == null || plant.getId() == null) {
			throw new PlantException("Plant ID is required");
		}

		Plant existingPlant = plantDao.findById(plant.getId())
				.orElseThrow(() -> new PlantException(
						"Plant not found with ID: "
								+ plant.getId()));

		if (plant.getHeight() != null)
			existingPlant.setHeight(plant.getHeight());

		if (plant.getSpread() != null)
			existingPlant.setSpread(plant.getSpread());

		if (plant.getCommon_name() != null)
			existingPlant.setCommon_name(plant.getCommon_name());

		if (plant.getBloom_time() != null)
			existingPlant.setBloom_time(plant.getBloom_time());

		if (plant.getMedicinal_use() != null)
			existingPlant.setMedicinal_use(plant.getMedicinal_use());

		if (plant.getDifficulty_level() != null)
			existingPlant.setDifficulty_level(plant.getDifficulty_level());

		if (plant.getTemperature() != null)
			existingPlant.setTemperature(plant.getTemperature());

		if (plant.getType() != null)
			existingPlant.setType(plant.getType());

		if (plant.getDescription() != null)
			existingPlant.setDescription(plant.getDescription());

		if (plant.getStock() != null)
			existingPlant.setStock(plant.getStock());

		if (plant.getCost() != null)
			existingPlant.setCost(plant.getCost());

		if (plant.getImageUrl() != null)
			existingPlant.setImageUrl(
					plant.getImageUrl());
		return plantDao.save(existingPlant);
	}

	@Override
	public List<Plant> getPlant()
			throws PlantException, AdminException {

		validateAdmin();

		List<Plant> plants = plantDao.findAll();

		if (plants.isEmpty()) {
			throw new PlantException(
					"No plants found");
		}

		return plants;
	}

	@Override
	public Seeds registerSeed(Seeds seed)
			throws SeedException, AdminException {

		validateAdmin();

		if (seed == null) {
			throw new SeedException("Invalid seed data");
		}

		return seedDao.save(seed);
	}

	@Override
	public List<Seeds> getSeeds()
			throws SeedException, AdminException {

		validateAdmin();

		List<Seeds> seeds = seedDao.findAll();

		if (seeds.isEmpty()) {
			throw new SeedException(
					"No seeds found");
		}

		return seeds;
	}

	@Override
	public Seeds updateSeed(Seeds seed)
			throws SeedException, AdminException {

		validateAdmin();

		if (seed == null || seed.getId() == null) {
			throw new SeedException("Seed ID is required");
		}

		Seeds existingSeed = seedDao.findById(seed.getId())
				.orElseThrow(() -> new SeedException(
						"Seed not found with ID: "
								+ seed.getId()));

		if (seed.getName() != null)
			existingSeed.setName(seed.getName());

		if (seed.getBloom_time() != null)
			existingSeed.setBloom_time(seed.getBloom_time());

		if (seed.getDifficulty_level() != null)
			existingSeed.setDifficulty_level(seed.getDifficulty_level());

		if (seed.getPlanters() != null)
			existingSeed.setPlanters(seed.getPlanters());

		if (seed.getDescription() != null)
			existingSeed.setDescription(seed.getDescription());

		if (seed.getStock() != null)
			existingSeed.setStock(seed.getStock());

		if (seed.getWatering() != null)
			existingSeed.setWatering(seed.getWatering());

		if (seed.getType() != null)
			existingSeed.setType(seed.getType());

		if (seed.getCost() != null)
			existingSeed.setCost(seed.getCost());

		if (seed.getImageUrl() != null)
			existingSeed.setImageUrl(
					seed.getImageUrl());
		return seedDao.save(existingSeed);
	}

	@Override
	public Seeds deleteSeed(Integer id)
			throws SeedException, AdminException {

		validateAdmin();

		Seeds seed = seedDao.findById(id)
				.orElseThrow(() -> new SeedException(
						"Seed not found with ID: "
								+ id));

		seedDao.delete(seed);

		return seed;
	}

	@Override
	public List<Customers> getCustomers()
			throws CustomerException, AdminException {

		validateAdmin();

		List<Customers> customers = customerDao.findAll();

		if (customers.isEmpty()) {
			throw new CustomerException(
					"No customers found");
		}

		return customers;
	}

	@Override
	public List<Order> getOrder()
			throws OrderException, AdminException {

		validateAdmin();

		List<Order> orders = orderDao.findAll();

		if (orders.isEmpty()) {
			throw new OrderException(
					"No orders found");
		}

		return orders;
	}

	@Override
	public Customers deleteCustomer(Integer id)
			throws CustomerException, AdminException {

		validateAdmin();

		Customers customer = customerDao.findById(id)
				.orElseThrow(() -> new CustomerException(
						"Customer not found"));

		customerDao.delete(customer);

		return customer;
	}

	@Override
	public Admin getProfile() throws AdminException {

		Authentication auth = SecurityContextHolder.getContext()
				.getAuthentication();

		if (auth == null || !auth.isAuthenticated()) {
			throw new AdminException("Admin not authenticated");
		}

		String email = auth.getName();

		Admin admin = aDao.findByEmail(email);

		if (admin == null) {
			throw new AdminException("Admin not found");
		}

		return admin;
	}

}
