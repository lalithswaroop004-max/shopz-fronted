

function DeliveryDashboard() {
  return (
    <section className="dashboard">
      <h1>Delivery Partner Dashboard</h1>

      <h3>Assigned Deliveries</h3>

      <div className="delivery-card">
        <p>Order ID: #SH1001</p>
        <p>Customer: Sample Customer</p>
        <p>Status: Out for Delivery</p>

        <button>Mark as Delivered</button>
      </div>

      <div className="delivery-card">
        <p>Order ID: #SH1002</p>
        <p>Customer: Sample Customer</p>
        <p>Status: Pending</p>

        <button>Update Delivery Status</button>
      </div>
    </section>
  );
}

export default DeliveryDashboard;

