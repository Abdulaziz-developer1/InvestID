<template>
  <div class="profile-container">
    <div v-if="loading" class="loading">Loading profile...</div>

    <div v-else>
      <!-- Profile Header -->
      <div class="profile-header">
        <img :src="profile.avatar" alt="Profile Picture" class="profile-avatar" />
        <div class="profile-info">
          <h1>{{ profile.name }}</h1>
          <p class="username">@{{ profile.username }}</p>
          <p class="email">{{ profile.email }}</p>
          <span class="role" :class="profile.role.toLowerCase()">{{ profile.role }}</span>
        </div>
      </div>

      <!-- About -->
      <div class="profile-section about-section">
        <h2>About</h2>
        <p>{{ profile.bio }}</p>
      </div>

      <!-- Portfolio -->
      <div class="profile-section">
        <h2>Portfolio Overview</h2>
        <div class="portfolio-grid">
          <div v-for="(p, i) in profile.portfolio" :key="i" class="portfolio-card">
            <h3>{{ p.type }}</h3>
            <p><strong>Value:</strong> <span class="highlight">${{ p.value.toLocaleString() }}</span></p>
            <p><strong>Return:</strong> <span :class="{'positive': p.return >=0, 'negative': p.return <0}">{{ p.return }}%</span></p>
          </div>
        </div>
      </div>

      <!-- Recent Investments -->
      <div class="profile-section">
        <h2>Recent Investments</h2>
        <div class="investment-grid">
          <div v-for="(inv, i) in profile.investments" :key="i" class="investment-card">
            <h4>{{ inv.name }}</h4>
            <p class="amount">${{ inv.amount.toLocaleString() }}</p>
            <p class="date">{{ inv.date }}</p>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="profile-section">
        <h2>Recent Activity</h2>
        <ul class="activity-list">
          <li v-for="(act, i) in profile.activity" :key="i">
            <span class="act-date">{{ act.date }}</span> - {{ act.detail }}
          </li>
        </ul>
      </div>

      <!-- Contact -->
      <div class="profile-section contact-section">
        <h2>Contact</h2>
        <div class="contact-grid">
          <div><strong>Email:</strong> {{ profile.email }}</div>
          <div><strong>Location:</strong> {{ profile.location }}</div>
          <div><strong>Phone:</strong> {{ profile.phone }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from "../../utils/axios";

export default {
  name: "Profile",
  data() {
    return {
      profile: null,
      loading: false,
    };
  },
  async created() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        this.loadFallbackProfile();
        return;
      }

      const res = await api.get("/verify", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 200) this.profile = res.data;
      else this.loadFallbackProfile();
    } catch (err) {
      console.error("Profile fetch failed:", err);
      this.loadFallbackProfile();
    } finally {
      this.loading = false;
    }
  },
  methods: {
    loadFallbackProfile() {
      this.profile = {
        name: "Alexander Ivanov",
        username: "alex_invests",
        email: "alex.ivanov@investmail.com",
        role: "User",
        bio: "Long-term investor focused on technology, real estate, and sustainable growth. Building diversified portfolios and supporting innovative startups.",
        avatar: "https://i.pravatar.cc/200?u=alexivanov",
        location: "Berlin, Germany",
        phone: "+49 152 3456789",
        portfolio: [
          { type: "Stocks", value: 120000, return: 12.5 },
          { type: "Crypto", value: 45000, return: 8.3 },
          { type: "Real Estate", value: 230000, return: 15.1 },
          { type: "Startups", value: 60000, return: 25.4 },
        ],
        investments: [
          { name: "Tesla", amount: 15000, date: "2025-08-14" },
          { name: "Ethereum", amount: 8000, date: "2025-07-02" },
          { name: "Berlin Apartments", amount: 50000, date: "2025-06-21" },
          { name: "AI Startup Fund", amount: 12000, date: "2025-06-01" },
        ],
        activity: [
          { date: "2025-09-22", detail: "Invested $10,000 in renewable energy ETF." },
          { date: "2025-09-10", detail: "Withdrew $5,000 from crypto wallet." },
          { date: "2025-08-25", detail: "Bought shares in a logistics company." },
        ],
      };
    },
  },
};
</script>

<style scoped>
.profile-container {
  max-width: 1100px;
  margin: 40px auto;
  padding: 20px;
  font-family: "Inter", sans-serif;
}

.loading {
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  padding: 50px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 25px;
  border-bottom: 2px solid #eee;
  padding-bottom: 25px;
  margin-bottom: 35px;
}

.profile-avatar {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #0077ff;
}

.profile-info h1 {
  margin: 0;
  font-size: 30px;
}

.username {
  color: #555;
  margin: 6px 0;
}

.email {
  color: #777;
  font-size: 15px;
}

.role {
  display: inline-block;
  margin-top: 10px;
  padding: 5px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: bold;
  color: white;
}

.role.user {
  background: #0077ff;
}

.role.admin {
  background: #ff4444;
}

.profile-section {
  margin-bottom: 35px;
}

.profile-section h2 {
  font-size: 24px;
  margin-bottom: 18px;
  border-left: 4px solid #0077ff;
  padding-left: 8px;
}

.about-section p {
  font-size: 15px;
  line-height: 1.6;
  color: #333;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 18px;
}

.portfolio-card {
  background: #fff;
  padding: 18px;
  border-radius: 12px;
  border: 1px solid #ddd;
  box-shadow: 0 3px 8px rgba(0,0,0,0.08);
  transition: transform 0.2s;
}

.portfolio-card:hover {
  transform: translateY(-4px);
}

.portfolio-card h3 {
  margin-bottom: 10px;
  font-size: 18px;
  color: #0077ff;
}

.portfolio-card .highlight {
  font-weight: bold;
  color: #0077ff;
}

.portfolio-card .positive {
  color: #22c55e;
  font-weight: 600;
}

.portfolio-card .negative {
  color: #ef4444;
  font-weight: 600;
}

.investment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 15px;
}

.investment-card {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #ddd;
  box-shadow: 0 2px 6px rgba(0,0,0,0.06);
  transition: transform 0.2s;
}

.investment-card:hover {
  transform: translateY(-3px);
}

.investment-card .amount {
  color: #0077ff;
  font-weight: 600;
  margin: 5px 0;
}

.investment-card .date {
  font-size: 13px;
  color: #555;
}

.activity-list {
  list-style: none;
  padding: 0;
}

.activity-list li {
  padding: 12px 10px;
  margin-bottom: 8px;
  background: #f5f5f5;
  border-radius: 8px;
  display: flex;
  gap: 8px;
}

.activity-list .act-date {
  color: #0077ff;
  font-weight: 600;
}

.contact-section .contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.contact-section div {
  background: #f9f9f9;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
}
</style>
