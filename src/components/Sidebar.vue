<template>
  <aside class="sidebar">
    <div class="logo">
      <i class="fas fa-coins"></i>
      <span>InvestID</span>
    </div>
    <nav class="menu">
      <router-link to="/" class="menu-item">
        <i class="fas fa-home"></i> <span>Dashboard</span>
      </router-link>
      <router-link to="/popularUsers" class="menu-item">
        <i class="fas fa-users"></i> <span>Popular Users</span>
      </router-link>
      <router-link to="/popularProducts" class="menu-item">
        <i class="fas fa-box-open"></i> <span>Products</span>
      </router-link>
      <router-link to="/profile" class="menu-item">
        <i class="fas fa-user-circle"></i> <span>Profile</span>
      </router-link>
      <router-link to="/settings" class="menu-item">
        <i class="fas fa-cog"></i> <span>Settings</span>
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 240px;
  background: #1e293b;
  /* slate-800 */
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 20px 0;
}

.logo {
  display: flex;
  align-items: center;
  font-size: 20px;
  font-weight: bold;
  padding: 0 20px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo i {
  margin-right: 10px;
  color: #38bdf8;
  /* cyan-400 */
}

.menu {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  color: #cbd5e1;
  /* slate-300 */
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}

.menu-item i {
  margin-right: 12px;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.router-link-active {
  background: rgba(56, 189, 248, 0.2);
  /* cyan */
  color: #38bdf8;
}

.sidebar {
  width: 240px;
  background: #1e293b;
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 20px 0;
  height: 100%;
  /* take parent height instead of 100vh */
}

.sidebar {
  width: 20vw;
  height: 100vh;
  /* full viewport height */
  background: #1e293b;
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 20px 0;
}
</style>

