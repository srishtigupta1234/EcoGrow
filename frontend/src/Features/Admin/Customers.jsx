import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCustomers, deleteCustomer } from '../../State/Admin/Action';
import './styles.css';

const CustomerManagement = () => {
  const dispatch = useDispatch();
  const { customers, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getCustomers());
  }, [dispatch]);

  return (
    <div>
      <h2 className="section-title">Registered Customer Base</h2>
      <div className="table-container">
        <table className="crud-table">
          <thead>
            <tr>
              <th>ID Reference</th>
              <th>Customer Name</th>
              <th>Email Address</th>
              <th className="text-right">Action Authority</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" style={{ textAlign: 'center' }}>Loading user profiles...</td></tr>
            ) : (
              customers?.map((customer) => (
                <tr key={customer.customer_id}>
                  <td><strong>#{customer.customer_id}</strong></td>
                  <td>{customer.customer_name || 'Anonymous User'}</td>
                  <td>{customer.email}</td>
                  <td className="text-right">
                    <button 
                      onClick={() => { if(window.confirm("Permanently wipe this customer profile?")) dispatch(deleteCustomer(customer.customer_id)) }} 
                      className="btn-delete"
                    >
                      Delete Profile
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

export default CustomerManagement;