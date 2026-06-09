import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getPlanters,
  addPlanter,
  updatePlanter,
  deletePlanter,
} from "../../State/Admin/Action";
import "./styles.css";

const PlanterManagement = () => {
  const dispatch = useDispatch();
  const { planters, loading } = useSelector((state) => state.admin);

  const initialFormState = {
    id: "",
    name: "",
    height: "",
    capacity: "",
    drainage_holes: "",
    color: "",
    shape: "",
    stock: "",
    cost: "",
    imageUrl: "",
  };
  const [formData, setFormData] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    dispatch(getPlanters());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedData = {
      ...formData,
      height: formData.height ? parseInt(formData.height) : null,
      capacity: formData.capacity ? parseInt(formData.capacity) : null,
      stock: formData.stock ? parseInt(formData.stock) : 0,
      cost: formData.cost ? parseFloat(formData.cost) : 0.0,
    };

    try {
      if (isEditing) {
        await dispatch(updatePlanter(formattedData));
        setIsEditing(false);
      } else {
        const { id, ...newData } = formattedData;
        await dispatch(addPlanter(newData));
      }

      await dispatch(getPlanters());

      setFormData(initialFormState);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (planter) => {
    setIsEditing(true);
    setFormData({
      id: planter.id,
      name: planter.name || "",
      height: planter.height || "",
      capacity: planter.capacity || "",
      drainage_holes: planter.drainage_holes || "",
      color: planter.color || "",
      shape: planter.shape || "",
      stock: planter.stock || "",
      cost: planter.cost || "",
      imageUrl: planter.imageUrl,
    });
  };

  return (
    <div>
      <h2 className="section-title">Manage Planters Inventory</h2>
      <form onSubmit={handleSubmit} className="crud-form">
        <div className="form-group">
          <label>Planter Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label>Color</label>
          <input
            type="text"
            value={formData.color}
            onChange={(e) =>
              setFormData({ ...formData, color: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label>Shape</label>
          <input
            type="text"
            value={formData.shape}
            onChange={(e) =>
              setFormData({ ...formData, shape: e.target.value })
            }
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
          <label>Capacity (L)</label>
          <input
            type="number"
            value={formData.capacity}
            onChange={(e) =>
              setFormData({ ...formData, capacity: e.target.value })
            }
          />
        </div>
        <div className="form-group">
          <label>Drainage Holes</label>
          <input
            type="text"
            value={formData.drainage_holes}
            onChange={(e) =>
              setFormData({ ...formData, drainage_holes: e.target.value })
            }
            placeholder="e.g. Yes / 4 holes"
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
            step="0.01"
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
            required
          />
        </div>
        <button type="submit" className="btn-submit">
          {isEditing ? "Update Planter" : "Add Planter"}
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
              <th>Image</th> {/* Added Header */}
              <th>Name</th>
              <th>Color</th>
              <th>Shape</th>
              <th>Stock</th>
              <th>Cost</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  Loading planters...
                </td>
              </tr>
            ) : (
              planters?.map((p) => (
                <tr key={p.id}>
                  {/* Render the Image Thumbnail */}
                  <td>
                    <img
                      src={p.imageUrl || "https://via.placeholder.com/50"}
                      alt={p.name}
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                        borderRadius: "4px",
                      }}
                    />
                  </td>
                  <td>
                    <strong>{p.name}</strong>
                  </td>
                  <td>{p.color}</td>
                  <td>{p.shape}</td>
                  <td>{p.stock} units</td>
                  <td>₹{p.cost}</td>
                  <td className="text-right">
                    <button onClick={() => handleEdit(p)} className="btn-edit">
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm("Delete planter?"))
                          dispatch(deletePlanter(p.id));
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

export default PlanterManagement;
