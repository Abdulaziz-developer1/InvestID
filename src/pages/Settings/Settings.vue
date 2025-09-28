<template>
  <div class="settings-container">
    <h1 class="page-title"><i class="fas fa-cog"></i> Account Settings</h1>

    <div class="settings-card">
      <h2><i class="fas fa-user"></i> Profile</h2>
      <div class="settings-item">
        <label for="name"><i class="fas fa-id-badge"></i> Full Name</label>
        <input type="text" id="name" v-model="settings.name" />
      </div>
      <div class="settings-item">
        <label for="username"><i class="fas fa-user-tag"></i> Username</label>
        <input type="text" id="username" v-model="settings.username" />
      </div>
      <div class="settings-item">
        <label for="email"><i class="fas fa-envelope"></i> Email</label>
        <input type="email" id="email" v-model="settings.email" />
      </div>
      <div class="settings-item">
        <label for="bio"><i class="fas fa-pen"></i> Bio</label>
        <textarea id="bio" v-model="settings.bio"></textarea>
      </div>
    </div>

    <div class="settings-card">
      <h2><i class="fas fa-shield-alt"></i> Security</h2>
      <div class="settings-item">
        <label for="password"><i class="fas fa-lock"></i> New Password</label>
        <input type="password" id="password" v-model="settings.password" />
      </div>
      <div class="settings-item">
        <label for="confirmPassword"><i class="fas fa-lock"></i> Confirm Password</label>
        <input type="password" id="confirmPassword" v-model="settings.confirmPassword" />
      </div>
    </div>

    <div class="settings-card">
      <h2><i class="fas fa-sliders-h"></i> Preferences</h2>
      <div class="settings-item checkbox-item">
        <label>
          <input type="checkbox" v-model="settings.notifications" />
          <i class="fas fa-bell"></i> Enable Notifications
        </label>
      </div>
      <div class="settings-item checkbox-item">
        <label>
          <input type="checkbox" v-model="settings.darkMode" />
          <i class="fas fa-moon"></i> Dark Mode
        </label>
      </div>
    </div>

    <button class="save-btn" @click="saveSettings">
      <i class="fas fa-save"></i> Save Changes
    </button>
  </div>
</template>

<script>
export default {
  name: "Settings",
  data() {
    return {
      settings: {
        name: "Alexander Ivanov",
        username: "alex_invests",
        email: "alex.ivanov@investmail.com",
        bio: "Long-term investor passionate about tech, real estate, and startups.",
        password: "",
        confirmPassword: "",
        notifications: true,
        darkMode: false,
      },
    };
  },
  methods: {
    saveSettings() {
      console.log("Settings saved:", this.settings);
      alert("Settings saved successfully!");
    },
  },
};
</script>

<style scoped>
.settings-container {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
  font-family: "Inter", sans-serif;
}

.page-title {
  font-size: 28px;
  color: #0077ff;
  margin-bottom: 25px;
}

.page-title i {
  margin-right: 8px;
}

.settings-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
}

.settings-card h2 {
  margin-bottom: 15px;
  font-size: 20px;
  color: #333;
}

.settings-card h2 i {
  margin-right: 6px;
}

.settings-item {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

.settings-item label {
  margin-bottom: 6px;
  font-weight: 600;
  font-size: 14px;
  color: #555;
}

.settings-item label i {
  margin-right: 6px;
  color: #0077ff;
}

.settings-item input,
.settings-item textarea {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border 0.2s;
}

.settings-item input:focus,
.settings-item textarea:focus {
  border-color: #0077ff;
}

textarea {
  resize: vertical;
  min-height: 60px;
}

.checkbox-item label {
  display: flex;
  align-items: center;
  font-weight: 500;
  cursor: pointer;
}

.checkbox-item label i {
  margin-right: 6px;
}

.save-btn {
  background: #38bdf8;
  color: #fff;
  border: none;
  padding: 12px 25px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s;
}

.save-btn i {
  margin-right: 6px;
}

.save-btn:hover {
  background: #0ea5e9;
}
</style>
