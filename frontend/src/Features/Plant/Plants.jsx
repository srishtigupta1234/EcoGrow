import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import PlantCard from "./PlantCard";
import { getPlants } from "../../State/Customer/Action";

const Plants = () => {
  const dispatch = useDispatch();

  const { plants, loading } = useSelector(
    (store) => store.customer
  );

  useEffect(() => {
    dispatch(getPlants());
  }, [dispatch]);

  if (loading) {
    return <h2>Loading Plants...</h2>;
  }

  return (
    <div className="product-grid">
      {plants?.map((plant, index) => (
        <PlantCard
          key={plant.plantId || index}
          plant={plant}
        />
      ))}
    </div>
  );
};

export default Plants;