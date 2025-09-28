<template>
  <div class="products" style="margin-left: 100px;">
    <h2 class="section-title">Most Popular Investment Products</h2>
    <div class="product-grid">
      <div v-for="product in popularProducts" :key="product.id" class="product-card">
        <img :src="product.image" alt="product image" class="product-img" />
        <div class="product-content">
          <h3>{{ product.name }}</h3>
          <p>{{ product.description }}</p>
          <div class="product-details">
            <span>
              <i class="fas fa-chart-line"></i> ROI: <strong>{{ product.roi }}%</strong>
            </span>
            <span>
              <i class="fas fa-dollar-sign"></i> Min: ${{ product.minInvestment }}
            </span>
            <span>
              <i class="fas fa-fire"></i> Popularity: {{ product.popularity }}
            </span>
          </div>
          <button class="invest-btn">Invest Now</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Products",
  data() {
    return {
      popularProducts: [
        {
          id: 1,
          name: "Green Energy Fund",
          description: "Invest in renewable energy companies and future tech.",
          roi: 12,
          minInvestment: 500,
          popularity: "High",
          image: "https://picsum.photos/400/250?random=11",
        },
        {
          id: 2,
          name: "Real Estate Growth",
          description: "Diversified real estate investments with stable returns.",
          roi: 8,
          minInvestment: 1000,
          popularity: "Medium",
          image: "https://picsum.photos/400/250?random=12",
        },
        {
          id: 3,
          name: "Tech Startup Portfolio",
          description: "Back promising startups in AI, fintech, and SaaS.",
          roi: 20,
          minInvestment: 750,
          popularity: "Very High",
          image: "https://picsum.photos/400/250?random=13",
        },
        {
          id: 4,
          name: "Healthcare Innovations",
          description: "Invest in breakthrough healthcare and biotech products.",
          roi: 15,
          minInvestment: 600,
          popularity: "High",
          image: "https://picsum.photos/400/250?random=14",
        },
        {
          id: 5,
          name: "Global Infrastructure Fund",
          description: "Funding smart cities, bridges, and transport projects worldwide.",
          roi: 10,
          minInvestment: 1200,
          popularity: "Medium",
          image: "https://picsum.photos/400/250?random=15",
        },
        {
          id: 6,
          name: "Crypto Diversification",
          description: "Balanced crypto portfolio with expert risk management.",
          roi: 25,
          minInvestment: 300,
          popularity: "Very High",
          image: "https://picsum.photos/400/250?random=16",
        },
        {
          id: 7,
          name: "Agriculture & Food Security",
          description: "Invest in sustainable farming and food tech solutions.",
          roi: 11,
          minInvestment: 400,
          popularity: "High",
          image: "https://picsum.photos/400/250?random=17",
        },
        {
          id: 8,
          name: "Luxury Real Estate",
          description: "Exclusive properties in prime global locations.",
          roi: 9,
          minInvestment: 2000,
          popularity: "Medium",
          image: "https://picsum.photos/400/250?random=18",
        },
        {
          id: 9,
          name: "Space Exploration Ventures",
          description: "Be part of the next space race and satellite technologies.",
          roi: 18,
          minInvestment: 800,
          popularity: "Very High",
          image: "https://picsum.photos/400/250?random=19",
        },
        {
          id: 10,
          name: "AI & Robotics Fund",
          description: "Support AI research and robotics-driven automation.",
          roi: 22,
          minInvestment: 650,
          popularity: "High",
          image: "https://picsum.photos/400/250?random=20",
        },
        {
          id: 11,
          name: "Water & Sustainability",
          description: "Invest in clean water projects and sustainable resources.",
          roi: 13,
          minInvestment: 550,
          popularity: "Medium",
          image: "https://picsum.photos/400/250?random=21",
        },
        {
          id: 12,
          name: "Emerging Markets Index",
          description: "Broad exposure to fast-growing economies in Asia & Africa.",
          roi: 14,
          minInvestment: 900,
          popularity: "High",
          image: "https://picsum.photos/400/250?random=22",
        },
        {
          id: 13,
          name: "Renewable Transport",
          description: "Electric vehicles and next-gen battery technologies.",
          roi: 19,
          minInvestment: 700,
          popularity: "Very High",
          image: "https://picsum.photos/400/250?random=23",
        },
        {
          id: 14,
          name: "Digital Media & Gaming",
          description: "Invest in fast-growing streaming and gaming platforms.",
          roi: 16,
          minInvestment: 600,
          popularity: "High",
          image: "https://picsum.photos/400/250?random=24",
        },
      ],
    };
  },
};
</script>

<style scoped>
.products {
  padding: 20px;
  font-family: Arial, sans-serif;
  color: #222;
  display: flex;
  flex-direction: column;
}

.section-title {
  font-size: 22px;
  margin-bottom: 20px;
  font-weight: 600;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-img {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.product-content {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-content h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.product-content p {
  font-size: 14px;
  margin: 8px 0;
  color: #555;
}

.product-details {
  font-size: 13px;
  color: #333;
  margin: 10px 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.product-details i {
  margin-right: 4px;
  color: #38bdf8;
}

.invest-btn {
  background: #38bdf8;
  border: none;
  padding: 10px;
  border-radius: 8px;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}

.invest-btn:hover {
  background: #0ea5e9;
}
</style>
