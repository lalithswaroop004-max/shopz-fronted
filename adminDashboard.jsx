



function AdminDashboard() {
  return (
    <section className="dashboard">
      <h1>ShopEZ Admin Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Users</h3>
          <p>Manage Customers and Sellers</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Products</h3>
          <p>Manage Products and Categories</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Orders</h3>
          <p>Monitor Customer Orders</p>
        </div>

        <div className="dashboard-card">
          <h3>Inventory</h3>
          <p>Monitor Stock and Low Stock Alerts</p>
        </div>
      </div>

      <div className="admin-options">
        <button>Manage Users</button>
        <button>Manage Sellers</button>
        <button>Manage Products</button>
        <button>Manage Orders</button>
        <button>Inventory Reports</button>
        <button>Manage Payouts</button>
      </div>
    </section>
  );
}

export default AdminDashboard;
