import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from 'vue-router';
import CurrentExam from '../views/CurrentExam.vue';
import DoitCurrentExam from '../views/DoitCurrentExam.vue';
import AppTop from '../views/AppTop.vue';
/** 페이지 컴포넌트 import */
import HomeView from '../views/Home.vue';
const routerSettings: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'AppTop',
    component: AppTop,
  },
  {
    path: '/home',
    name: 'HomeView',
    component: HomeView,
  },
  {
    path: '/member/memberList',
    name: 'MemberList',
    component: () => import('../views/member/MemberList.vue'),
    children: [
      {
        path: 'detail/:id',
        name: 'MemberDetail',
        component: () => import('@/views/member/MemberDetailView.vue'),
        props: (route) => {
          const idNum = Number(route.params.id);
          return { id: idNum };
        },
      },
      {
        path: 'add',
        name: 'MemberAdd',
        component: () => import('../views/member/MemberAdd.vue'),
      },
    ],
  },
  {
    path: '/member/detail/:id',
    name: 'MemberDetailStandalone',
    component: () => import('@/views/member/MemberDetailView.vue'),
    props: (route) => {
      const idNum = Number(route.params.id);
      return { id: idNum };
    },
  },
  {
    path: '/member/add',
    name: 'MemberAddStandalone',
    component: () => import('../views/member/MemberAdd.vue'),
  },
  {
    path: '/allExam',
    name: 'CurrentExam',
    component: CurrentExam,
  },
  {
    path: '/doit',
    name: 'DoitCurrentExam',
    component: DoitCurrentExam,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routerSettings,
});
export default router;
