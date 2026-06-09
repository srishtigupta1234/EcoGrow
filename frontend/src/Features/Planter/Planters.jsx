import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPlanters } from "../../State/Customer/Action";
import PlanterCard from "./PlanterCard";
import "./Planters.css";
const Planters = () => {
  const dispatch = useDispatch();

  const { planters, loading } = useSelector(
    (store) => store.customer
  );

  useEffect(() => {
    dispatch(getPlanters());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="loading">
        Loading Planters...
      </div>
    );
  }

  return (
    <div className="product-grid">
      {planters?.map((planter, index) => (
        <PlanterCard
          key={planter.planterId || index}
          planter={planter}
        />
      ))}
    </div>
  );
};

export default Planters;