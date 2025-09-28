import { createRouter, createWebHistory } from "vue-router";

let routes = [
  {
    path: "/login",
    component: () => import("../pages/Auth/Login.vue"),
  },
  {
    path: "/signUp",
    component: () => import("../pages/Auth/SignUp.vue"),
  },
  {
    path: "/",
    component: () => import("../pages/Dashboard/Home.vue"),
  },
  {
    path: "/popularUsers",
    component: () => import("../pages/Dashboard/MostPopularUsers.vue"),
  },
  {
    path: "/profile",
    component: () => import("../pages/Profile/Profile.vue"),
  },
  {
    path: "/product",
    component: () => import("../pages/Products/SingleProduct.vue"),
  },
  {
    path: "/popularProducts",
    component: () => import("../pages/Products/PopularProducts.vue"),
  },
  {
    path: "/search",
    component: () => import("../pages/Search/Search.vue"),
  },
  {
    path: "/settings",
    component: () => import("../pages/Settings/Settings.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
