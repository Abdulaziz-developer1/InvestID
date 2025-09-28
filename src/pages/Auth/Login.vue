<template>
    <div class="login__wrapper">
        <div class="Login">
            <!-- Left side -->
            <div class="left-xyz">
                <div class="logo__img">
                    <div class="logo-wrapper">
                        <img :src="mainLogo" alt="img" loading="lazy" width="100" height="70" />
                    </div>
                    <p>InvestID</p>
                </div>
                <h2>
                    An invitation to invest in tomorrow — and live a better life today
                </h2>
                <img :src="logInImg" alt="img" loading="lazy" width="505" height="340" class="main-image" />
            </div>

            <!-- Right side -->
            <div class="right">
                <h2 class="right_title">Sign In to InvestID</h2>

                <form @submit.prevent="handleSignIn">
                    <!-- Email -->
                    <div class="Email_Address">
                        <small>Email Address</small>
                        <input v-model="email" type="email" placeholder="youremail@gmail.com" />
                    </div>

                    <!-- Password -->
                    <div class="Password">
                        <small>Password</small>
                        <div>
                            <input v-model="password" :type="passwordVisible ? 'text' : 'password'" id="password"
                                placeholder="Enter your password" />
                            <i class="fa-solid" :class="passwordVisible ? 'fa-eye' : 'fa-eye-slash'"
                                @click="togglePassword"></i>
                        </div>
                    </div>

                    <!-- Checkbox + Forgot password -->
                    <div class="check__wrapper">
                        <div class="check">
                            <input id="remember" type="checkbox" />
                            <label for="remember">Remember me</label>
                        </div>
                        <p class="forgot-password">Forgot Password?</p>
                    </div>

                    <!-- Buttons -->
                    <button class="right__button" :disabled="!isFormValid">
                        Sign In
                    </button>
                    <p @click="Move" class="forget_password">
                        Don’t have an account?
                    </p>
                </form>
            </div>
        </div>
    </div>
</template>

<script>
import { mapState } from "vuex"; // optional if you use Vuex
import { useRouter } from "vue-router"; // still need router
import mainLogo from "../../assets/main-logo.png";
import logInImg from "../../assets/log-in-img.png";
import "@fortawesome/fontawesome-free/css/all.css";

export default {
    name: "Login",
    data() {
        return {
            email: "",
            password: "",
            passwordVisible: false,
            mainLogo,
            logInImg,
            router: null
        };
    },
    computed: {
        isFormValid() {
            return this.email.trim() !== "" && this.password.trim() !== "";
        }
    },
    methods: {
        togglePassword() {
            this.passwordVisible = !this.passwordVisible;
        },
        Move() {
            console.log("Move to Sign Up page");
            // this.$router.push("/signup") // uncomment if you have a signup page
        },
        handleSignIn() {
            if (this.isFormValid) {
                alert("Signed in successfully! 🚀");
                localStorage.setItem("token", "bw82b2b344b2b2");
                localStorage.setItem("verified", true);
                this.router.push("/"); // navigate home
            } else {
                alert("Please fill in both fields!");
            }
        }
    },
    mounted() {
        // initialize router here
        localStorage.setItem("verified", false)
        this.router = this.$router;
    }
};
</script>

<style>
.sidebar, .header{
    display: none !important;
}

/* your existing styles */
.right__button:disabled {
    background: #ccc;
    cursor: not-allowed;
}

* {
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    font-family: sans-serif;
}

i {
    color: #7d8592;
    cursor: pointer;
}

a {
    text-decoration: none;
}

/* input {
    outline: none;
    background: transparent;
} */

li {
    list-style: none;
}

/* atribute end */
.login__wrapper {
    padding: 25px 40px;
    background-color: #f4f9fd;
    height: 825px;
}

.Login {
    display: flex;
}

.left-xyz {
    background-color: #1e293b;
    width: 50%;
    padding: 60px 94px;
    border-top-left-radius: 30px;
    border-bottom-left-radius: 30px;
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
    font-size: 30px;
    line-height: 100%;
    color: white;
}

.left-xyz h2 {
    font-weight: 700;
    font-size: 40px;
    line-height: 56px;
    color: white;
    text-align: center;
}

.main-image {
    border-radius: 30px;
}

/* left end */
.right {
    background-color: #ffffff;
    width: 50%;
    padding: 115px 140px 204px;
    border-top-right-radius: 30px;
    border-bottom-right-radius: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 33px;
}

.right_title {
    font-weight: 700;
    font-size: 22px;
    line-height: 100%;
    text-align: center;
}

form {
    display: flex;
    flex-direction: column;
    gap: 32px;
}

.Email_Address {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.Email_Address small {
    font-weight: 700;
    font-size: 14px;
    line-height: 24px;
    color: #7d8592;
}

.Email_Address input {
    border: 1px solid #d8e0f0;
    background: white;
    border-radius: 14px;
    padding: 13px 18px;
    width: 403px;
    box-shadow: 0px 1px 2px 0px #b8c8e039;
}

.Password {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.Password small {
    font-weight: 700;
    font-size: 14px;
    line-height: 24px;
    color: #7d8592;
}

.Password input {
    border: none;
    border-radius: 14px;
    padding: 13px 18px;
    width: 403px;
    outline: none;
}

.Password div {
    border: 1px solid #d8e0f0;
    border-radius: 14px;
    padding: 0px 10px;
    width: 403px;
    display: flex;
    align-items: center;
    box-shadow: 0px 1px 2px 0px #b8c8e039;
}

.check__wrapper {
    display: flex;
    justify-content: space-between;
    width: 403px;
}

.check {
    display: flex;
    gap: 15px;
    cursor: pointer;
}

#remember {
    cursor: pointer;
}

.forgot-password {
    cursor: pointer;
    user-select: none;
}

.check label {
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    color: #7d8592;
    user-select: none;
    cursor: pointer;
}

.check__wrapper p {
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    color: #7d8592;
}

/* form end */
.right__button {
    background: #1e293b;
    color: white;
    box-shadow: 0px 6px 12px 0px #3f8cff43;
    padding: 13px;
    width: 170px;
    font-weight: 500;
    font-size: 16px;
    line-height: 100%;
    border: none;
    border-radius: 15px;
    cursor: pointer;
}

.right__button:hover:active {
    transform: scale(0.98);
}

.right__button:hover {
    transform: scale(1.03);
    transition: transform 0.2s;
}

.forget_password {
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    text-align: center;
    color: #1e293b;
    cursor: pointer;
    user-select: none;
}
</style>
