import { createRouter, createWebHistory } from 'vue-router';
import CurrentExam from '../views/CurrentExam.vue';
import AppTop from '../views/AppTop.vue';

const routerSettings: RouterRecordRaw[] = [
  {
    path: '/',
    name: 'AppTop',
    component: AppTop,
  },
  {
    path: '/member/memberList',
    name: 'MemberList',
    component: () => import('../views/member/MemberList.vue'),
  },
  // {
  //   path: '/',
  //   name: 'CurrentExam',
  //   component: CurrentExam,
  // },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routerSettings,
});
export default router;
