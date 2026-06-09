import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOrders } from '../../State/Admin/Action';
import { RiLineChartLine, RiFileDownloadLine, RiSearchLine, RiCloseLine } from 'react-icons/ri';
import { MdPayment, MdReceiptLong, MdContactMail, MdLocationOn } from 'react-icons/md';
import './styles.css';

const OrdersManagement = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.admin);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('ALL');
  const [selectedUserOrder, setSelectedUserOrder] = useState(null);

  useEffect(() => {
    dispatch(getOrders());
  }, [dispatch]);

  // Operational Mathematics Calculations
  const totalRevenue = orders?.reduce((acc, curr) => acc + ((curr.quantity || 0) * (curr.cost || 0)), 0) || 0;
  const totalOrdersCount = orders?.length || 0;
  const totalItemsSold = orders?.reduce((acc, curr) => acc + (curr.quantity || 0), 0) || 0;

  // Search logic covering both item fields and nested customer identifiers
  const filteredOrders = orders?.filter((order) => {
    const itemName = order.item?.toLowerCase() || '';
    const customerName = order.customer?.customer_name?.toLowerCase() || '';
    const customerEmail = order.customer?.email?.toLowerCase() || '';
    const matchSearch = searchTerm.toLowerCase();

    const matchesSearchText = 
      itemName.includes(matchSearch) || 
      customerName.includes(matchSearch) || 
      customerEmail.includes(matchSearch);

    const matchesPaymentMode = 
      paymentFilter === 'ALL' || 
      order.transaction_mode?.toUpperCase() === paymentFilter;

    return matchesSearchText && matchesPaymentMode;
  });
 console.log(orders);
  return (
    <div className="orders-dashboard-wrapper">
      
      {/* HEADER OPERATIONS BAR */}
      <div className="workspace-header" style={{ marginBottom: '24px' }}>
        <div>
          <h2 className="section-title" style={{ margin: 0 }}>Fulfillment Ledger</h2>
          <p style={{ color: '#666', fontSize: '14px', margin: '4px 0 0 0' }}>Monitor client logs, check locations, and review contact records.</p>
        </div>
        <button className="btn-status" onClick={() => window.print()} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px' }}>
          <RiFileDownloadLine /> Print Master Manifest
        </button>
      </div>

      {/* METRIC COUNTER WIDGETS */}
      <div className="metrics-summary-grid" style={{ marginBottom: '24px' }}>
        <div className="metric-card-wrapper valuation-card" style={{ borderLeftColor: '#2e7d32' }}>
          <div className="metric-card-content">
            <span className="metric-label">Gross Revenue</span>
            <h3 className="metric-giant-number" style={{ color: '#1b5e20' }}>₹{totalRevenue.toLocaleString('en-IN')}</h3>
          </div>
          <div className="metric-card-icon" style={{ color: '#2e7d32', opacity: 0.15 }}><RiLineChartLine /></div>
        </div>

        <div className="metric-card-wrapper valuation-card" style={{ borderLeftColor: '#0284c7' }}>
          <div className="metric-card-content">
            <span className="metric-label">Processed Invoices</span>
            <h3 className="metric-giant-number">{totalOrdersCount}</h3>
          </div>
          <div className="metric-card-icon" style={{ color: '#0284c7', opacity: 0.15 }}><MdReceiptLong /></div>
        </div>

        <div className="metric-card-wrapper valuation-card" style={{ borderLeftColor: '#f59e0b' }}>
          <div className="metric-card-content">
            <span className="metric-label">Products Dispatched</span>
            <h3 className="metric-giant-number">{totalItemsSold}</h3>
          </div>
          <div className="metric-card-icon" style={{ color: '#f59e0b', opacity: 0.15 }}><MdPayment /></div>
        </div>
      </div>

      {/* SEARCH AND INTERACTIVE FILTERS CONTROLS */}
      <div className="crud-form" style={{ padding: '16px', display: 'flex', gap: '16px', backgroundColor: '#fff', borderRadius: '12px', marginBottom: '20px' }}>
        <div className="form-group" style={{ flex: 1 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><RiSearchLine /> Deep Search Registry</label>
          <input 
            type="text" 
            placeholder="Search by product, buyer name, or email identifier..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="form-group" style={{ width: '220px' }}>
          <label>Payment Method Group</label>
          <select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value.toUpperCase())} style={{ padding: '8px 12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', outline: 'none', height: '37px' }}>
            <option value="ALL">Show All Channels</option>
            <option value="ONLINE">Online Transactions</option>
            <option value="COD">Cash On Delivery (COD)</option>
          </select>
        </div>
      </div>

      {/* WORKSPACE FLEX CONTAINER FOR DYNAMIC EXPANSION */}
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        
        {/* MASTER TABLE LIST */}
        <div className="table-container" style={{ flex: 1, transition: 'all 0.3s ease' }}>
          <table className="crud-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Purchasing Client</th>
                <th>Product Item</th>
                <th>Quantity</th>
                <th>Channel</th>
                <th className="text-right">Net Value</th>
                <th className="text-center">Details</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: '32px' }}>Loading transaction matrix...</td></tr>
              ) : filteredOrders?.length === 0 ? (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: '40px' }}>No matching items found.</td></tr>
              ) : (
                filteredOrders?.map((order) => (
                  <tr 
                    key={order.id} 
                    className={selectedUserOrder?.id === order.id ? 'feed-item-selected' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedUserOrder(order)}
                  >
                    <td><strong>#{order.id}</strong></td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: '600' }}>{order.customer?.customer_name || 'Walk-in Client'}</span>
                        <span style={{ fontSize: '11px', color: '#777' }}>{order.customer?.email}</span>
                      </div>
                    </td>
                    <td><span className="profile-role-badge">{order.item || 'Generic Item'}</span></td>
                    <td><strong>{order.quantity || 0}</strong></td>
                    <td>
                      <span className={`badge ${order.transaction_mode?.toUpperCase() === 'COD' ? 'badge-suspended' : 'badge-active'}`}>
                        {order.transaction_mode || 'OFFLINE'}
                      </span>
                    </td>
                    <td className="text-right font-semibold" style={{ color: '#1b5e20' }}>
                      ₹{((order.quantity || 0) * (order.cost || 0)).toLocaleString('en-IN')}
                    </td>
                    <td className="text-center">
                      <button 
                        className="btn-edit" 
                        style={{ margin: 0, padding: '4px 8px', fontSize: '12px' }}
                        onClick={(e) => { e.stopPropagation(); setSelectedUserOrder(order); }}
                      >
                        View User
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

     {/* SIDEWAYS DRAWER: INTERACTIVE CUSTOMER FILE SPECIFICATION */}
{selectedUserOrder && (
  <div className="active-user-drawer" style={{ width: '320px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', animation: 'fadeIn 0.2s ease' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #edf2f7', paddingBottom: '12px', marginBottom: '16px' }}>
      <h4 style={{ margin: 0, color: '#2d3748', display: 'flex', alignItems: 'center', gap: '6px' }}><MdContactMail style={{ color: '#2e7d32' }} /> Buyer Dossier</h4>
      <button onClick={() => setSelectedUserOrder(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: '#a0aec0' }}><RiCloseLine /></button>
    </div>

    {selectedUserOrder.customer ? (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="drawer-info-group">
          <small style={{ color: '#a0aec0', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '10px' }}>System Account Reference</small>
          <p style={{ margin: '2px 0 0 0', fontWeight: '600', color: '#2d3748' }}>UID #{selectedUserOrder.customer.customer_id || 'N/A'}</p>
        </div>

        <div className="drawer-info-group">
          <small style={{ color: '#a0aec0', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '10px' }}>Full Name</small>
          <p style={{ margin: '2px 0 0 0', color: '#2d3748', fontSize: '15px', fontWeight: '500' }}>{selectedUserOrder.customer.customer_name}</p>
        </div>

        <div className="drawer-info-group">
          <small style={{ color: '#a0aec0', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '10px' }}>Email Address</small>
          <p style={{ margin: '2px 0 0 0', color: '#4a5568', fontSize: '13px' }}>{selectedUserOrder.customer.email}</p>
        </div>

        <div className="drawer-info-group" style={{ borderTop: '1px dashed #edf2f7', paddingTop: '12px' }}>
          <small style={{ color: '#a0aec0', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '2px' }}><MdLocationOn /> Shipping Destination Address</small>
          
          {/* UPDATED ADDRESS STRUCTURE MATCHING YOUR EXACT JAVA FIELDS */}
          {selectedUserOrder.customer.customer_address ? (
            <div style={{ marginTop: '6px', fontSize: '13px', color: '#4a5568', lineHeight: '1.4', backgroundColor: '#f7fafc', padding: '10px', borderRadius: '6px' }}>
              <div>House/Flat No: {selectedUserOrder.customer.customer_address.house_no || 'N/A'}</div>
              <div>Colony/Area: {selectedUserOrder.customer.customer_address.colony || 'N/A'}</div>
              <strong>{selectedUserOrder.customer.customer_address.city}, {selectedUserOrder.customer.customer_address.state}</strong>
              <div style={{ marginTop: '4px', color: '#718096' }}>Pincode: <strong>{selectedUserOrder.customer.customer_address.pincode || 'N/A'}</strong></div>
            </div>
          ) : (
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#a0aec0', fontStyle: 'italic' }}>No dispatch location map compiled.</p>
          )}
        </div>
      </div>
    ) : (
      <p style={{ color: '#718096', fontSize: '13px', textAlign: 'center', margin: '20px 0' }}>This transaction records an external walk-in/anonymous retail transaction. No unified relational account entity mapped.</p>
    )}
  </div>
)}
      </div>
    </div>
  );
};

export default OrdersManagement;