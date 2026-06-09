import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import SeedCard from "./SeedCard";
import "./Seeds.css";
import { getSeeds } from "../../State/Customer/Action";

const Seeds = () => {
  const dispatch = useDispatch();

  const seeds = useSelector(
    (store) => store.customer.seeds
  );

  useEffect(() => {
    dispatch(getSeeds());
  }, [dispatch]);

  return (
    <div className="product-grid">
      {seeds?.length > 0 ? (
        seeds.map((seed) => (
          <SeedCard
            key={seed.seedId}
            seed={seed}
          />
        ))
      ) : (
        <h2>No Seeds Available</h2>
      )}
    </div>
  );
};

export default Seeds;