import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPlants, getPlanters, getSeeds, getCustomers, getAllSupportMessages, getOrders } from '../../State/Admin/Action';

import { RiLeafLine, RiLineChartLine, RiAlertLine, RiSparklingLine } from 'react-icons/ri';
import { FiGrid, FiUsers } from 'react-icons/fi';
import { GiSprout } from 'react-icons/gi';
import { BiSupport } from 'react-icons/bi';
import { MdReceiptLong, MdOutlineLocalShipping, MdInventory2 } from 'react-icons/md';
import './styles.css';

const DashboardOverview = () => {
  const dispatch = useDispatch();
  const { plants, planters, seeds, customers, supportMessages, orders, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    if (!plants?.length) dispatch(getPlants());
    if (!planters?.length) dispatch(getPlanters());
    if (!seeds?.length) dispatch(getSeeds());
    if (!customers?.length) dispatch(getCustomers());
    if (!supportMessages?.length) dispatch(getAllSupportMessages());
    if (!orders?.length) dispatch(getOrders());
  }, [dispatch]);

  // Operational Mathematics Calculations for Inventory
  const totalPlantsStock = plants?.reduce((acc, curr) => acc + (curr.stock || 0), 0) || 0;
  const totalPlantersStock = planters?.reduce((acc, curr) => acc + (curr.stock || 0), 0) || 0;
  const totalSeedsStock = seeds?.reduce((acc, curr) => acc + (curr.stock || 0), 0) || 0;
  const absoluteTotalStock = totalPlantsStock + totalPlantersStock + totalSeedsStock;

  const totalInventoryValue = 
    (plants?.reduce((acc, curr) => acc + ((curr.cost || 0) * (curr.stock || 0)), 0) || 0) +
    (planters?.reduce((acc, curr) => acc + ((curr.cost || 0) * (curr.stock || 0)), 0) || 0) +
    (seeds?.reduce((acc, curr) => acc + ((curr.cost || 0) * (curr.stock || 0)), 0) || 0);

  const totalGrossRevenue = orders?.reduce((acc, curr) => acc + ((curr.quantity || 0) * (curr.cost || 0)), 0) || 0;
  const totalItemUnitsSold = orders?.reduce((acc, curr) => acc + (curr.quantity || 0), 0) || 0;
  const pendingSupportCount = supportMessages?.filter(msg => !msg.replied).length || 0;

  // Smart Insight: Find items with stock lower than 5 units for an active Admin Warning system
  const lowStockPlants = plants?.filter(p => (p.stock || 0) < 5) || [];
  const lowStockPlanters = planters?.filter(p => (p.stock || 0) < 5) || [];
  const lowStockSeeds = seeds?.filter(s => (s.stock || 0) < 5) || [];
  const totalCriticalAlerts = lowStockPlants.length + lowStockPlanters.length + lowStockSeeds.length;

  const maxStockVal = Math.max(totalPlantsStock, totalPlantersStock, totalSeedsStock, 1);

  if (loading && !plants?.length) {
    return (
      <div className="creative-loader-container">
        <div className="spinning-sprout">🌱</div>
        <p>Cultivating live nursery analytical maps...</p>
      </div>
    );
  }

  return (
    <div className="overview-workspace">
      
      {/* CREATIVE HERO WELCOME BAR */}
      <div className="overview-hero-header creative-gradient-hero">
        <div className="hero-text-block">
          <h2>Welcome Back, Command Desk</h2>
          <p>Here is your ecosystem breakdown. You have <strong>{totalCriticalAlerts} critical stock alerts</strong> and <strong>{pendingSupportCount} unresolved support entries</strong> needing review.</p>
        </div>
        <div className="live-status-timestamp glass-pill">
          <span className="live-pulse-dot"></span> Core Status: Healthy
        </div>
      </div>

      {/* METRIC VALUE GRID CARDS */}
      <div className="metrics-summary-grid text-cards-optimized">
        <div className="metric-card-wrapper plants-card interactive-hover-card">
          <div className="metric-card-content">
            <span className="metric-label">Plants Flora</span>
            <h3 className="metric-giant-number">{plants?.length || 0} <span className="metric-subtext">varieties</span></h3>
            <span className="metric-footer-note">Stock Total: {totalPlantsStock} units</span>
          </div>
          <div className="metric-card-icon"><RiLeafLine /></div>
        </div>

        <div className="metric-card-wrapper planters-card interactive-hover-card">
          <div className="metric-card-content">
            <span className="metric-label">Planters Deck</span>
            <h3 className="metric-giant-number">{planters?.length || 0} <span className="metric-subtext">designs</span></h3>
            <span className="metric-footer-note">Stock Total: {totalPlantersStock} units</span>
          </div>
          <div className="metric-card-icon"><FiGrid /></div>
        </div>

        <div className="metric-card-wrapper seeds-card interactive-hover-card">
          <div className="metric-card-content">
            <span className="metric-label">Seeds Registered</span>
            <h3 className="metric-giant-number">{seeds?.length || 0} <span className="metric-subtext">varieties</span></h3>
            <span className="metric-footer-note">Stock Total: {totalSeedsStock} packages</span>
          </div>
          <div className="metric-card-icon"><GiSprout /></div>
        </div>

        <div className="metric-card-wrapper valuation-card interactive-hover-card">
          <div className="metric-card-content">
            <span className="metric-label">Total Vault Value</span>
            <h3 className="metric-giant-number" style={{ color: '#2e7d32' }}>₹{totalInventoryValue.toLocaleString('en-IN')}</h3>
            <span className="metric-footer-note">Calculated value of whole nursery assets</span>
          </div>
          <div className="metric-card-icon" style={{ opacity: 0.3 }}><MdInventory2 /></div>
        </div>
      </div>

      {/* MID-TIER EXECUTIVE FINANCIAL STATEMENT BANNER */}
      <div className="creative-financial-banner">
        <div className="financial-segment">
          <div className="f-icon bg-green-tint"><RiLineChartLine /></div>
          <div>
            <span className="f-label">Total Store Turnover</span>
            <h4 className="f-value">₹{totalGrossRevenue.toLocaleString('en-IN')}</h4>
          </div>
        </div>
        <div className="financial-divider"></div>
        <div className="financial-segment">
          <div className="f-icon bg-blue-tint"><MdOutlineLocalShipping /></div>
          <div>
            <span className="f-label">Gross Clearance Items</span>
            <h4 className="f-value">{totalItemUnitsSold} units sold</h4>
          </div>
        </div>
        <div className="financial-divider"></div>
        <div className="financial-segment">
          <div className="f-icon bg-amber-tint"><MdReceiptLong /></div>
          <div>
            <span className="f-label">Average Order Basket Value</span>
            <h4 className="f-value">₹{orders?.length ? Math.round(totalGrossRevenue / orders.length).toLocaleString('en-IN') : 0}</h4>
          </div>
        </div>
      </div>

      {/* LOWER PANEL: SPLIT VISUALIZATION AND LOG ENGINE */}
      <div className="analytics-layout-splitRow">
        
        {/* STOCK RATIO ANALYSIS PANEL */}
        <div className="analytics-card-frame custom-shadow-card">
          <h4 className="analytics-card-title"><RiSparklingLine style={{ color: '#2e7d32', marginRight: '6px' }} /> Dynamic Volume Weight Index</h4>
          <div className="bar-chart-container">
            
            <div className="bar-chart-row">
              <div className="bar-row-label"><RiLeafLine /> Plants</div>
              <div className="bar-track-bg">
                <div className="bar-fill-indicator plants-fill" style={{ width: `${(totalPlantsStock / maxStockVal) * 100}%` }}></div>
              </div>
              <div className="bar-row-value">{totalPlantsStock} <span className="percentage-share">({absoluteTotalStock ? Math.round((totalPlantsStock/absoluteTotalStock)*100) : 0}%)</span></div>
            </div>

            <div className="bar-chart-row">
              <div className="bar-row-label"><FiGrid /> Planters</div>
              <div className="bar-track-bg">
                <div className="bar-fill-indicator planters-fill" style={{ width: `${(totalPlantersStock / maxStockVal) * 100}%` }}></div>
              </div>
              <div className="bar-row-value">{totalPlantersStock} <span className="percentage-share">({absoluteTotalStock ? Math.round((totalPlantersStock/absoluteTotalStock)*100) : 0}%)</span></div>
            </div>

            <div className="bar-chart-row">
              <div className="bar-row-label"><GiSprout /> Seeds</div>
              <div className="bar-track-bg">
                <div className="bar-fill-indicator seeds-fill" style={{ width: `${(totalSeedsStock / maxStockVal) * 100}%` }}></div>
              </div>
              <div className="bar-row-value">{totalSeedsStock} <span className="percentage-share">({absoluteTotalStock ? Math.round((totalSeedsStock/absoluteTotalStock)*100) : 0}%)</span></div>
            </div>

          </div>
          <div className="chart-legend-footer">
            <span>* Proportional scales track active inventory saturation indexes in real-time.</span>
          </div>
        </div>

        {/* INTEGRATED LIVE ACTION RISK & LOG MONITOR FEED */}
        <div className="analytics-card-frame custom-shadow-card">
          <h4 className="analytics-card-title"><RiAlertLine style={{ color: '#d32f2f', marginRight: '6px' }} /> Operations Exception Log</h4>
          <div className="system-monitors-list operational-feed-container">
            
            {/* Conditional Warning Logs Generation */}
            {totalCriticalAlerts > 0 ? (
              <>
                {lowStockPlants.map(p => (
                  <div key={p.id} className="feed-log-item log-danger">
                    <span className="log-dot"></span>
                    <p>Plant Alert: <strong>{p.common_name}</strong> quantity is critically exhausted! Only <strong>{p.stock}</strong> units left in stock.</p>
                  </div>
                ))}
                {lowStockPlanters.map(p => (
                  <div key={p.id} className="feed-log-item log-danger">
                    <span className="log-dot"></span>
                    <p>Planter Warning: <strong>{p.name}</strong> has dropped below stock threshhold limits (<strong>{p.stock}</strong> available).</p>
                  </div>
                ))}
              </>
            ) : (
              <div className="feed-log-item log-success">
                <span className="log-dot"></span>
                <p>Warehouse Health check complete: All inventory models maintain healthy restock quantities.</p>
              </div>
            )}

            {/* Standard Metrics Node Updates */}
            <div className="feed-log-item log-info">
              <span className="log-dot"></span>
              <p>Platform Sync: Unified account records match exactly <strong>{customers?.length || 0} customer files</strong>.</p>
            </div>

            <div className="feed-log-item log-info">
              <span className="log-dot"></span>
              <p>Accounting Update: Active ledger tracks <strong>{orders?.length || 0} successfully settled order bills</strong>.</p>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardOverview;