import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getSeeds,
  addSeed,
  updateSeed,
  deleteSeed,
} from "../../State/Admin/Action";
import "./styles.css";

const SeedsManagement = () => {
  const dispatch = useDispatch();
  const { seeds, loading } = useSelector((state) => state.admin);

  const initialFormState = {
    id: "",
    name: "",
    imageUrl: "",
    bloom_time: "12:00",
    watering: "",
    difficulty_level: "",
    temperature: "",
    type: "",
    description: "",
    stock: "",
    powerpack: false,
    cost: "",
  };
  const [formData, setFormData] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    dispatch(getSeeds());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedData = {
      ...formData,
      stock: formData.stock ? parseInt(formData.stock) : 0,
      cost: formData.cost ? parseInt(formData.cost) : 0,
      bloom_time: formData.bloom_time ? `${formData.bloom_time}:00` : null,
    };

    try {
      if (isEditing) {
        await dispatch(updateSeed(formattedData));
        setIsEditing(false);
      } else {
        const { id, ...newData } = formattedData;
        await dispatch(addSeed(newData));
      }

      await dispatch(getSeeds()); 

      setFormData(initialFormState);
    } catch (error) {
      console.error(error);
    }
  };
  const handleEdit = (seed) => {
    setIsEditing(true);
    setFormData({
      id: seed.id,
      name: seed.name || "",
      imageUrl: seed.imageUrl || "",
      bloom_time: seed.bloom_time ? seed.bloom_time.substring(0, 5) : "12:00",
      watering: seed.watering || "",
      difficulty_level: seed.difficulty_level || "",
      temperature: seed.temperature || "",
      type: seed.type || "",
      description: seed.description || "",
      stock: seed.stock || "",
      powerpack: seed.powerpack,
      cost: seed.cost || "",
    });
  };

  return (
    <div>
      <h2 className="section-title">Manage Seeds Stock</h2>
      <form onSubmit={handleSubmit} className="crud-form">
        <div className="form-group">
          <label>Seed Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
          <label>Watering Schedule</label>
          <input
            type="text"
            value={formData.watering}
            onChange={(e) =>
              setFormData({ ...formData, watering: e.target.value })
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
        <div
          className="form-group"
          style={{
            flexDirection: "row",
            gap: "10px",
            alignItems: "center",
            height: "38px",
          }}
        >
          <input
            type="checkbox"
            id="powerpack"
            checked={formData.powerpack}
            onChange={(e) =>
              setFormData({ ...formData, powerpack: e.target.checked })
            }
          />
          <label htmlFor="powerpack">Include Powerpack</label>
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
          {isEditing ? "Update Seed" : "Add Seed"}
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
              <th>Seed Name</th>
              <th>Type</th>
              <th>Powerpack</th>
              <th>Stock</th>
              <th>Cost</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  Loading seeds...
                </td>
              </tr>
            ) : (
              seeds?.map((s) => (
                <tr key={s.id}>
                  <td>
                    <img
                      src={s.imageUrl || "https://via.placeholder.com/40"}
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
                    <strong>{s.name}</strong>
                  </td>
                  <td>{s.type}</td>
                  <td>
                    <span
                      className={`badge ${s.powerpack ? "badge-active" : "badge-closed"}`}
                    >
                      {s.powerpack ? "Yes" : "No"}
                    </span>
                  </td>
                  <td>{s.stock} packs</td>
                  <td>₹{s.cost}</td>
                  <td className="text-right">
                    <button onClick={() => handleEdit(s)} className="btn-edit">
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm("Delete seeds?"))
                          dispatch(deleteSeed(s.id));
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

export default SeedsManagement;
