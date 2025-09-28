<template>
  <div class="users-container" style="margin-left: 150px;">
    <h1 class="page-title">Most Famous Investors</h1>

    <div class="users-grid">
      <div v-for="user in famousUsers" :key="user.id" class="user-card">
        <img :src="user.avatar" alt="Avatar" class="user-avatar" />
        <h2>{{ user.name }}</h2>
        <p class="username">@{{ user.username }}</p>
        <span class="role" :class="user.role.toLowerCase()">{{ user.role }}</span>

        <!-- Portfolio Types with FA icons -->
        <div class="portfolio-icons">
          <span
            v-for="(p, i) in user.portfolio"
            :key="i"
            class="portfolio-type"
            v-html="portfolioIcon(p.type) + ' ' + p.type"
          ></span>
        </div>

        <p class="portfolio-value">
          Total Portfolio: ${{ totalPortfolio(user.portfolio).toLocaleString() }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FamousUsers",
data() {
  return {
    famousUsers: [
      {
        id: 1,
        name: "Elon Musk",
        username: "elonm",
        role: "Admin",
        avatar: "https://i.pravatar.cc/150?u=elonm",
        portfolio: [
          { type: "Tesla", value: 2000000 },
          { type: "SpaceX", value: 5000000 },
          { type: "Crypto", value: 300000 },
        ],
      },
      {
        id: 2,
        name: "Warren Buffett",
        username: "wbuffett",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=wbuffett",
        portfolio: [
          { type: "Berkshire Hathaway", value: 3000000 },
          { type: "Stocks", value: 1000000 },
        ],
      },
      {
        id: 3,
        name: "Cathie Wood",
        username: "cwood",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=cwood",
        portfolio: [
          { type: "ARK Invest", value: 1200000 },
          { type: "Tech Stocks", value: 800000 },
        ],
      },
      {
        id: 4,
        name: "Mark Cuban",
        username: "mcuban",
        role: "Admin",
        avatar: "https://i.pravatar.cc/150?u=mcuban",
        portfolio: [
          { type: "Shark Tank Investments", value: 1500000 },
          { type: "Startups", value: 600000 },
        ],
      },
      {
        id: 5,
        name: "Suze Orman",
        username: "sor",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=sor",
        portfolio: [
          { type: "Financial Advisory", value: 900000 },
          { type: "Real Estate", value: 400000 },
        ],
      },
      {
        id: 6,
        name: "Ray Dalio",
        username: "rdalio",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=rdalio",
        portfolio: [
          { type: "Hedge Funds", value: 2000000 },
          { type: "Bonds", value: 500000 },
        ],
      },
      {
        id: 7,
        name: "Oprah Winfrey",
        username: "oprah",
        role: "Admin",
        avatar: "https://i.pravatar.cc/150?u=oprah",
        portfolio: [
          { type: "Media", value: 1500000 },
          { type: "Real Estate", value: 700000 },
        ],
      },
      {
        id: 8,
        name: "Peter Thiel",
        username: "pthiel",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=pthiel",
        portfolio: [
          { type: "Tech Startups", value: 2200000 },
          { type: "Crypto", value: 300000 },
        ],
      },
      {
        id: 9,
        name: "Jack Dorsey",
        username: "jackd",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=jackd",
        portfolio: [
          { type: "Bitcoin", value: 900000 },
          { type: "Tech Stocks", value: 700000 },
        ],
      },
      {
        id: 10,
        name: "Richard Branson",
        username: "rbranson",
        role: "Admin",
        avatar: "https://i.pravatar.cc/150?u=rbranson",
        portfolio: [
          { type: "Virgin Group", value: 1800000 },
          { type: "Space Tourism", value: 1200000 },
        ],
      },
      {
        id: 11,
        name: "Larry Page",
        username: "lpage",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=lpage",
        portfolio: [
          { type: "Google", value: 2500000 },
          { type: "Tech Stocks", value: 800000 },
        ],
      },
      {
        id: 12,
        name: "Sergey Brin",
        username: "sbrin",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=sbrin",
        portfolio: [
          { type: "Google", value: 2400000 },
          { type: "Tech Stocks", value: 900000 },
        ],
      },
      {
        id: 13,
        name: "Jeff Bezos",
        username: "jbezos",
        role: "Admin",
        avatar: "https://i.pravatar.cc/150?u=jbezos",
        portfolio: [
          { type: "Amazon", value: 4000000 },
          { type: "Blue Origin", value: 2000000 },
        ],
      },
      {
        id: 14,
        name: "Bill Gates",
        username: "bgates",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=bgates",
        portfolio: [
          { type: "Microsoft", value: 3500000 },
          { type: "Philanthropy", value: 1000000 },
        ],
      },
      {
        id: 15,
        name: "Sheryl Sandberg",
        username: "ssandberg",
        role: "User",
        avatar: "https://i.pravatar.cc/150?u=ssandberg",
        portfolio: [
          { type: "Meta", value: 1200000 },
          { type: "Investments", value: 600000 },
        ],
      },
    ],
  };
},

  methods: {
    totalPortfolio(portfolio) {
      return portfolio.reduce((acc, p) => acc + p.value, 0);
    },
    portfolioIcon(type) {
      // map portfolio types to FA icons
      const map = {
        "Tesla": "<i class='fas fa-car'></i>",
        "SpaceX": "<i class='fas fa-rocket'></i>",
        "Crypto": "<i class='fas fa-coins'></i>",
        "Stocks": "<i class='fas fa-chart-line'></i>",
        "Berkshire Hathaway": "<i class='fas fa-building'></i>",
        "ARK Invest": "<i class='fas fa-lightbulb'></i>",
        "Tech Stocks": "<i class='fas fa-microchip'></i>",
        "Startups": "<i class='fas fa-briefcase'></i>",
        "Real Estate": "<i class='fas fa-house'></i>",
        "Media": "<i class='fas fa-tv'></i>",
        "Hedge Funds": "<i class='fas fa-piggy-bank'></i>",
        "Bonds": "<i class='fas fa-file-invoice-dollar'></i>",
      };
      return map[type] || "<i class='fas fa-money-bill'></i>";
    },
  },
};
</script>

<style scoped>
.users-container {
  max-width: 1100px;
  margin: 40px auto;
  padding: 20px;
  font-family: "Inter", sans-serif;
}

.page-title {
  font-size: 28px;
  margin-bottom: 25px;
  color: #0077ff;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.user-card {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #ddd;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
}

.user-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.user-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #0077ff;
  margin-bottom: 12px;
}

.user-card h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.username {
  color: #555;
  margin: 4px 0;
  font-size: 14px;
}

.role {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: bold;
  color: white;
  margin-bottom: 8px;
}

.role.user {
  background: #0077ff;
}

.role.admin {
  background: #ff4444;
}

.portfolio-icons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 8px 0;
  font-size: 14px;
  color: #555;
}

.portfolio-type i {
  margin-right: 4px;
  color: #22c55e;
}

.portfolio-value {
  font-weight: 600;
  color: #22c55e;
  font-size: 14px;
  margin-top: 8px;
}
</style>
