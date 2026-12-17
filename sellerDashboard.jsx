

function SellerDashboard() {
  return (
    <section className="dashboard">
      <h1>Seller Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>My Products</h3>
          <p>Manage product listings</p>
        </div>

        <div className="dashboard-card">
          <h3>Stock Management</h3>
          <p>Update product quantities</p>
        </div>

        <div className="dashboard-card">
          <h3>Orders</h3>
          <p>View and process orders</p>
        </div>

        <div className="dashboard-card">
          <h3>Returns</h3>
          <p>Manage return requests</p>
        </div>
      </div>

      <button>Add New Product</button>
      <button>Update Inventory</button>
      <button>View Orders</button>
    </section>
  );
}

export default SellerDashboard;

