import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getPlants,
  addPlant,
  updatePlant,
  deletePlant,
} from "../../State/Admin/Action";
import "./styles.css";
import PlantCard from "../Plant/PlantCard";

const PlantManagement = () => {
  const dispatch = useDispatch();
  const { plants, loading } = useSelector((state) => state.admin);

  const initialFormState = {
    id: "",
    common_name: "",
    height: "",
    spread: "",
    bloom_time: "12:00",
    medicinal_use: "",
    difficulty_level: "",
    temperature: "",
    type: "",
    description: "",
    stock: "",
    cost: "",
    imageUrl: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    dispatch(getPlants());
  }, [dispatch]);
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedData = {
      ...formData,
      height: formData.height ? parseInt(formData.height) : null,
      spread: formData.spread ? parseInt(formData.spread) : null,
      stock: formData.stock ? parseInt(formData.stock) : 0,
      cost: formData.cost ? parseInt(formData.cost) : 0,
      bloom_time: formData.bloom_time ? `${formData.bloom_time}:00` : null,
    };

    if (isEditing) {
      await dispatch(updatePlant(formattedData));
      await dispatch(getPlants()); 
      setIsEditing(false);
    } else {
      const { id, ...newPlantData } = formattedData;
      await dispatch(addPlant(newPlantData));
      await dispatch(getPlants()); 
    }

    setFormData(initialFormState);
  };
  const handleEdit = (plant) => {
    setIsEditing(true);
    setFormData({
      id: plant.id,
      common_name: plant.common_name || "",
      height: plant.height || "",
      spread: plant.spread || "",
      bloom_time: plant.bloom_time ? plant.bloom_time.substring(0, 5) : "12:00",
      medicinal_use: plant.medicinal_use || "",
      difficulty_level: plant.difficulty_level || "",
      temperature: plant.temperature || "",
      type: plant.type || "",
      description: plant.description || "",
      stock: plant.stock || "",
      cost: plant.cost || "",
      imageUrl: plant.imageUrl || "",
    });
  };

  return (
    <div>
      <h2 className="section-title">Manage Plants Portfolio</h2>

      <form onSubmit={handleSubmit} className="crud-form">
        <div className="form-group">
          <label>Common Name</label>
          <input
            type="text"
            value={formData.common_name}
            onChange={(e) =>
              setFormData({ ...formData, common_name: e.target.value })
            }
            required
          />
        </div>
        <div className="form-group">
          <label>Type</label>
          <input
            type="text"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Height (cm)</label>
          <input
            type="number"
            value={formData.height}
            onChange={(e) =>
              setFormData({ ...formData, height: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label>Spread (cm)</label>
          <input
            type="number"
            value={formData.spread}
            onChange={(e) =>
              setFormData({ ...formData, spread: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label>Bloom Time</label>
          <input
            type="time"
            value={formData.bloom_time}
            onChange={(e) =>
              setFormData({ ...formData, bloom_time: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label>Difficulty</label>
          <input
            type="text"
            value={formData.difficulty_level}
            onChange={(e) =>
              setFormData({ ...formData, difficulty_level: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label>Temperature</label>
          <input
            type="text"
            value={formData.temperature}
            onChange={(e) =>
              setFormData({ ...formData, temperature: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label>Stock</label>
          <input
            type="number"
            value={formData.stock}
            onChange={(e) =>
              setFormData({ ...formData, stock: e.target.value })
            }
            required
          />
        </div>
        <div className="form-group">
          <label>Cost (₹)</label>
          <input
            type="number"
            value={formData.cost}
            onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label>Image URL</label>
          <input
            type="text"
            value={formData.imageUrl}
            onChange={(e) =>
              setFormData({ ...formData, imageUrl: e.target.value })
            }
          />
        </div>
        <div className="form-group" style={{ width: "100%" }}>
          <label>Medicinal Use</label>
          <input
            type="text"
            value={formData.medicinal_use}
            onChange={(e) =>
              setFormData({ ...formData, medicinal_use: e.target.value })
            }
          />
        </div>
        <div className="form-group" style={{ width: "100%" }}>
          <label>Description</label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>

        <button type="submit" className="btn-submit">
          {isEditing ? "Update Plant" : "Add Plant"}
        </button>
        {isEditing && (
          <button
            type="button"
            className="btn-status"
            onClick={() => {
              setIsEditing(false);
              setFormData(initialFormState);
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="table-container">
        <table className="crud-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Common Name</th>
              <th>Type</th>
              <th>Stock</th>
              <th>Cost</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  Loading plants...
                </td>
              </tr>
            ) : (
              plants?.map((plant) => (
                <tr key={plant.id}>
                  <td>
                    <img
                      src={plant.imageUrl || "https://via.placeholder.com/40"}
                      alt=""
                      style={{
                        width: "40px",
                        height: "40px",
                        objectFit: "cover",
                        borderRadius: "4px",
                      }}
                    />
                  </td>
                  <td>
                    <strong>{plant.common_name}</strong>
                  </td>
                  <td>{plant.type}</td>
                  <td>{plant.stock} units</td>
                  <td>₹{plant.cost}</td>
                  <td className="text-right">
                    <button
                      onClick={() => handleEdit(plant)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm("Delete plant?"))
                          dispatch(deletePlant(plant.id));
                      }}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlantManagement;
