<template>
  <div id="app">
    <!-- Loading screen -->
    <div v-if="loading" class="loading-container">
      <div class="spinner"></div>
      <p>Checking session...</p>
    </div>

    <!-- Main layout when logged in -->
    <div v-else-if="!isVerified" class="layout">
      <Sidebar class="sidebar" />
      <div class="main-content">
        <Header class="header" :user="user" />
        <div class="page-content">
          <!-- ✅ Pass user to all child pages -->
          <router-view :user="user" />
        </div>
      </div>
    </div>

    <!-- Guest layout (login/register, etc.) -->
    <div v-else>
      <router-view />
    </div>
  </div>
</template>

<script>
import axios from "./utils/axios"; // ✅ your axios.js
import Header from "./components/Header.vue";
import Sidebar from "./components/Sidebar.vue";

export default {
  name: "App",
  components: {
    Header,
    Sidebar,
  },
  data() {
    return {
      loading: false,
      isVerified: localStorage.getItem('verified'),
      user: null, // ✅ store user from /verify
    };
  },
  created() {
    // this.checkToken();
    this.loading = false;
    this.isVerified = false;
  },
  methods: {
    async checkToken() {
      const token = localStorage.getItem("token");

      if (!token) {
        this.loading = false;
        this.isVerified = false;
        // this.$router.push("/login");
        return;
      }

      try {
        const res = await axios.get("/users/verify", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 200 && res.data.user) {
          // this.user = res.data.user; // ✅ save user
          this.isVerified = true;
          localStorage.setItem('token', "bw8d9a0qwj432kj3")
          this.$router.push("/"); // dashboard
        } else {
          this.logout();
          // this.isVerified = true;
          localStorage.setItem('token', "bw8d9a0qwj432kj3");

        }
      } catch (err) {
        // console.error("Verification failed:", err.response?.data || err.message);
        // this.logout();
        // this.isVerified = true;

        localStorage.setItem('token', "bw8d9a0qwj432kj3")

      } finally {
        this.loading = false;
      }
    },
    logout() {
      localStorage.removeItem("token");
      this.isVerified = false;
      this.user = null;
      this.$router.push("/login");
    },
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: sans-serif;
}

::-webkit-scrollbar{
  width: 5px;
  background: none;
}

::-webkit-scrollbar-thumb{
  width: 0;
  background: transparent;
}

/* Loading */
.loading-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #ddd;
  border-top-color: #38bdf8;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 10px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Layout */
.layout {
  display: flex;
  /* height: 100vh;
  width: 100vw; */
}

.sidebar {
  width: 20vw;
  height: 100vh;
  flex-shrink: 0;
}

.main-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100vh;
}

.header {
  height: 60px;
  width: 80vw;
  flex-shrink: 0;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  margin-left: -100px;
  padding: 20px;
}
</style>
