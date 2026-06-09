package com.masai.service;

import java.util.List;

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

public interface AdminServices {
        public Admin getProfile() throws AdminException;

        Admin registerAdmin(Admin admin)
                        throws AdminException;

        Planter registerPlanter(Planter planter)
                        throws PlanterException, AdminException;

        Planter updatePlanter(Planter planter)
                        throws PlanterException, AdminException;

        Planter deletePlanter(Integer id)
                        throws PlanterException, AdminException;

        List<Planter> getPlanters()
                        throws PlanterException, AdminException;

        Plant registerPlant(Plant plant)
                        throws PlantException, AdminException;

        Plant updatePlant(Plant plant)
                        throws PlantException, AdminException;

        Plant deletePlant(Integer id)
                        throws PlantException, AdminException;

        List<Plant> getPlant()
                        throws PlantException, AdminException;

        Seeds registerSeed(Seeds seed)
                        throws SeedException, AdminException;

        Seeds updateSeed(Seeds seed)
                        throws SeedException, AdminException;

        Seeds deleteSeed(Integer id)
                        throws SeedException, AdminException;

        List<Seeds> getSeeds()
                        throws SeedException, AdminException;

        List<Customers> getCustomers()
                        throws CustomerException, AdminException;

        Customers deleteCustomer(Integer id)
                        throws CustomerException, AdminException;

        List<Order> getOrder()
                        throws OrderException, AdminException;
}