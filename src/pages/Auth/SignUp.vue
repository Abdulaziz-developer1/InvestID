<script setup>
import { ref, computed } from "vue";
import mainLogo from "../../assets/main-logo.png";
import logInImg from "../../assets/log-in-img.png";
import "@fortawesome/fontawesome-free/css/all.css";

// form states
const email = ref("");
const username = ref("");
const role = ref("User");
const password = ref("");
const confirmPassword = ref("");

// toggle states
const passwordVisible = ref(false);
const confirmVisible = ref(false);

const togglePassword = () => (passwordVisible.value = !passwordVisible.value);
const toggleConfirm = () => (confirmVisible.value = !confirmVisible.value);

// validation computed property
const isFormValid = computed(
    () =>
        email.value.trim() &&
        username.value.trim() &&
        role.value.trim() &&
        password.value.trim() &&
        confirmPassword.value.trim() &&
        password.value === confirmPassword.value
);

const handleSignUp = () => {
    if (isFormValid.value) {
        alert(`Sign up successful for ${username.value} 🚀`);
        // 👉 call your API here
        email.value = "";
        username.value = "";
        role.value = "User";
        password.value = "";
        confirmPassword.value = "";
    } else {
        alert("Please fill all fields correctly!");
    }
};

const handleBackToSignIn = () => {
    alert("Redirect to Sign In page");
};
</script>

<template>
    <div class="sign-up">
        <div class="sign-up-container">
            <!-- Left -->
            <div class="sign-up-left">
                <div class="left-top">
                    <h2>Sign Up to InvestID</h2>
                </div>
                <ul class="left-bottom">
                    <li>
                        <label for="email-inp"><i class="fas fa-envelope"></i> Email</label>
                        <input v-model="email" type="email" id="email-inp" placeholder="Enter your email" />
                    </li>
                    <li>
                        <label for="user-inp"><i class="fas fa-user"></i> UserName</label>
                        <input v-model="username" type="text" id="user-inp" placeholder="Enter your UserName" />
                    </li>
                    <li>
                        <label for="role-inp"><i class="fas fa-user-tag"></i> Role</label>
                        <div class="select-wrap">
                            <select v-model="role" id="role-inp">
                                <option>User</option>
                                <option>Admin</option>
                            </select>
                        </div>
                    </li>

                    <!-- Password -->
                    <li id="pass1">
                        <label for="pass-inp"><i class="fas fa-lock"></i> Password</label>
                        <div>
                            <input v-model="password" :type="passwordVisible ? 'text' : 'password'" id="pass-inp"
                                placeholder="Create a password" />
                            <i class="fa-solid" :class="passwordVisible ? 'fa-eye' : 'fa-eye-slash'"
                                @click="togglePassword"></i>
                        </div>
                    </li>

                    <!-- Confirm -->
                    <li id="pass2">
                        <label for="confirm-inp"><i class="fas fa-lock"></i> Confirm</label>
                        <div>
                            <input v-model="confirmPassword" :type="confirmVisible ? 'text' : 'password'"
                                id="confirm-inp" placeholder="Confirm your password" />
                            <i class="fa-solid" :class="confirmVisible ? 'fa-eye' : 'fa-eye-slash'"
                                @click="toggleConfirm"></i>
                        </div>
                    </li>

                    <!-- Buttons -->
                    <li id="ul-last">
                        <button class="sign-up-btn" :disabled="!isFormValid" @click="handleSignUp">
                            Sign Up
                        </button>
                        <button class="back-to-sign-in" @click="handleBackToSignIn">
                            Back to Sign-in
                        </button>
                    </li>
                </ul>
            </div>

            <!-- Right -->
            <div class="left">
                <div class="logo__img">
                    <div class="logo-wrapper">
                        <img :src="mainLogo" alt="logo" width="100" height="70" />
                    </div>
                    <p>InvestID</p>
                </div>
                <h2>
                    An invitation to invest in tomorrow — and live a better life today
                </h2>
                <img :src="logInImg" alt="login" width="505" height="340" class="main-image" />
            </div>
        </div>
    </div>
</template>

<style >
.sidebar, .header{
    display: none !important;
}

/* keep your previous styles but make sure buttons & toggles work */
.sign-up-btn:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.sign-up-btn {
    width: 150px;
    height: 40px;
    border-radius: 15px;
    border: none;
    font-size: 18px;
    background: #38bdf8;
    color: white;
    cursor: pointer;
}

.sign-up-btn:hover {
    background: #0ea5e9;
}

.back-to-sign-in {
    height: 25px;
    border: none;
    background: transparent;
    font-size: 18px;
    color: #1e293b;
    cursor: pointer;
}

i {
    color: #7d8592;
    cursor: pointer;
}

.sign-up-btn:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.sign-up {
    /* background-color: #f4f9fd; */
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f4f9fd;
}

.sign-up-container {
    width: 1450px;
    height: 770px;
    display: flex;
    border-radius: 30px;
    overflow: hidden;
    background: white;
}

.sign-up-container>div {
    width: 50%;
}

.sign-up-left {
    padding: 60px 60px;
    display: flex;
    flex-direction: column;
    gap: 40px;
}

.left-top {
    width: 100%;
    text-align: center;
    font-size: 20px;
}

.left-bottom {
    display: flex;
    flex-direction: column;
    gap: 25px;
}

.left-bottom>li {
    display: flex;
    flex-direction: column;
    gap: 7px;
}

.left-bottom>li>label {
    font-size: 16px;
    color: #7d8592;
}

.left-bottom>li>input {
    width: 100%;
    height: 45px;
    border: solid 1px #7d8592;
    padding-left: 30px;
    outline: none;
    border-radius: 10px;
}

.left-bottom>li select {
    width: 100%;
    height: 45px;
    border: none;
    outline: none;
    padding-left: 30px;
}

.select-wrap {
    width: 100%;
    height: 45px;
    border: solid 1px #7d8592;
    display: flex;
    flex-direction: column;
    gap: 7px;
    border-radius: 10px;
    overflow: hidden;
    padding-right: 20px;
}

#ul-last {
    display: flex;
    flex-direction: row;
    padding-top: 40px;
    align-items: center;
    justify-content: space-between;
}

.sign-up-btn {
    width: 150px;
    height: 40px;
    border-radius: 15px;
    border: none;
    font-size: 18px;
    background: #a4d872e7;
    color: white;
}

.sign-up-btn:hover:active {
    transform: scale(0.98);
}

.sign-up-btn:hover {
    transform: scale(1.03);
    transition: transform 0.2s;
}

.back-to-sign-in {
    height: 25px;
    border: none;
    background: transparent;
    font-size: 18px;
    color: #1e293b;
}

.sign-up-right {
    background: #1e293b;
}

.login__wrapper {
    padding: 25px 40px;
    background-color: #f4f9fd;
    height: 825px;
}

.Login {
    display: flex;
}

.left {
    background-color: #1e293b;
    width: 50%;
    padding: 60px 94px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 50px;
}

.logo__img {
    display: flex;
    align-items: center;
    padding-right: 150px;
    gap: 30px;
}

.logo-wrapper {
    padding: 0px;
    background: white;
    width: 90px;
    height: 70px;
    border-radius: 15px;
}

.logo__img p {
    font-weight: 700;
    font-style: Bold;
    font-size: 30px;
    line-height: 100%;
    color: white;
}

.left h2 {
    font-weight: 700;
    font-size: 40px;
    line-height: 56px;
    color: white;
    text-align: center;
}

.main-image {
    border-radius: 30px;
}

#pass1>div {
    width: 100%;
    height: 45px;
    border: solid 1px #7d8592;
    border-radius: 10px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-right: 20px;
}

#pass1>div>input {
    border: none;
    outline: none;
    height: 45px;
    padding-left: 30px;
    width: 550px
}

#pass2>div {
    width: 100%;
    height: 45px;
    border: solid 1px #7d8592;
    border-radius: 10px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-right: 20px;
}

#pass2>div>input {
    border: none;
    outline: none;
    height: 45px;
    padding-left: 30px;
    width: 550px
}

i {
    color: #7d8592;
    cursor: pointer;
}
</style>
