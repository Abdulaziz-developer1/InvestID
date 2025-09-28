<template>
  <div class="layout">
    <Sidebar class="sidebar" />
    <div class="main-content">
      <div class="page-content">
        <div class="dashboard">
          <!-- Top welcome -->
          <div class="welcome">
            <h2>Welcome back, John Doe 👋</h2>
            <p>Manage your portfolio and discover new opportunities.</p>
          </div>

          <!-- Stats section -->
          <div class="stats">
            <div class="stat-card">
              <h3>$12,450</h3>
              <p>Total Balance</p>
            </div>
            <div class="stat-card">
              <h3>8</h3>
              <p>Active Investments</p>
            </div>
            <div class="stat-card">
              <h3>+12.4%</h3>
              <p>Return Rate</p>
            </div>
          </div>

          <!-- Recent activity -->
          <div class="section">
            <h3>Recent Activity</h3>
            <table class="activity-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Real Estate Fund A</td>
                  <td>Investment</td>
                  <td>$2,000</td>
                  <td>Sep 20, 2025</td>
                  <td class="status success">Completed</td>
                </tr>
                <tr>
                  <td>Crypto Index</td>
                  <td>Deposit</td>
                  <td>$500</td>
                  <td>Sep 15, 2025</td>
                  <td class="status pending">Pending</td>
                </tr>
                <tr>
                  <td>Startup Equity</td>
                  <td>Investment</td>
                  <td>$1,200</td>
                  <td>Sep 10, 2025</td>
                  <td class="status success">Completed</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Popular products -->
          <div class="section">
            <h3>Popular Products</h3>
            <div class="products">
              <div class="product-card">
                <h4>Tech Startup Fund</h4>
                <p>High-growth early stage companies.</p>
                <button>Invest Now</button>
              </div>
              <div class="product-card">
                <h4>Green Energy Bonds</h4>
                <p>Sustainable investment opportunities.</p>
                <button>Invest Now</button>
              </div>
              <div class="product-card">
                <h4>Global REIT</h4>
                <p>Diversified real estate investment trust.</p>
                <button>Invest Now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Dashboard",
};
</script>

<style>
.dashboard {
  padding: 20px;

  color: #111;
}

.welcome h2 {
  font-size: 24px;
  margin-bottom: 5px;
}

.welcome p {
  color: #555;
  margin-bottom: 20px;
}

/* Stats cards */
.stats {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  flex: 1;
  background: #1e293b;
  color: white;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
}

.stat-card h3 {
  font-size: 22px;
  margin-bottom: 5px;
}

/* Section */
.section {
  margin-bottom: 40px;
}

.section h3 {
  margin-bottom: 15px;
}

/* Table */
.activity-table {
  width: 100%;
  border-collapse: collapse;
}

.activity-table th,
.activity-table td {
  border-bottom: 1px solid #ddd;
  padding: 10px;
  text-align: left;
}

.status {
  font-weight: bold;
}

.status.success {
  color: green;
}

.status.pending {
  color: orange;
}

/* Products */
.products {
  display: flex;
  gap: 20px;
}

.product-card {
  flex: 1;
  background: #f9fafb;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 15px;
}

.product-card h4 {
  margin-bottom: 8px;
}

.product-card button {
  margin-top: 10px;
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  background: #1e293b;
  color: white;
  cursor: pointer;
}

.product-card button:hover {
  background: #0f172a;
}
</style>
