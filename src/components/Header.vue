<template>
  <header class="header">
    <div class="left">
      <form class="search-form" @submit.prevent="onSearch">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search investments..."
          class="search-input"
        />
      </form>
    </div>

    <div class="right">
      <router-link to="/profile">
        <img src="https://picsum.photos/id/200/200" alt="Profile" class="profile-pic" />
      </router-link>
    </div>
  </header>
</template>

<script>
export default {
  name: "Header",
  data() {
    return {
      searchQuery: "",
    };
  },
  methods: {
    onSearch() {
      if (this.searchQuery.trim()) {
        // this.$router.push("/search");
        this.searchQuery = "";
      }
    },
  },
};
</script>

<style>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  width: 80vw;
  background: #1e293b;
  color: white;
  padding: 0 20px;
  border-left: 1px solid;
}

.left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo {
  font-size: 20px;
  font-weight: bold;
}

.search-form {
  display: flex;
  align-items: center;
}

.search-input {
  padding: 5px 10px;
  border-radius: 4px;
  border: none;
  outline: none;
  font-size: 14px;
  width: 220px; /* smaller & shifted left */
}

.right {
  display: flex;
  align-items: center;
}

.profile-pic {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
}
</style>
