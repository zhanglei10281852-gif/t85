import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/HomeView.vue"),
    meta: { title: "首页 · 非遗数字展示平台" },
  },
  {
    path: "/detail/:id",
    name: "detail",
    component: () => import("@/views/DetailView.vue"),
    meta: { title: "项目详情" },
  },
  {
    path: "/quiz/:id",
    name: "quiz",
    component: () => import("@/views/QuizView.vue"),
    meta: { title: "知识测试" },
  },
  {
    path: "/profile",
    name: "profile",
    component: () => import("@/views/ProfileView.vue"),
    meta: { title: "个人中心" },
  },
  {
    path: "/favorites",
    name: "favorites",
    component: () => import("@/views/FavoritesView.vue"),
    meta: { title: "我的收藏" },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: "smooth" };
  },
});

router.afterEach((to) => {
  const baseTitle = "非遗数字展示平台";
  document.title = (to.meta?.title as string) || baseTitle;
});

export default router;
