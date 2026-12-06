import Vue from 'vue'
import VueRouter, { RouteConfig } from 'vue-router'
import Home from '../views/Home.vue'
import { hauth } from '../services/hauth'

Vue.use(VueRouter)

const routes: Array<RouteConfig> = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/callback',
    name: 'Callback',
    component: Home,
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    meta: {requiresAuth: true},
    component: () => import(/* webpackChunkName: 'Dashboard' */ '../views/Dashboard.vue'),
    children: [
      {
        name: 'CreateOrganization',
        path: 'organization',
        component: () => import(/* webpackChunkname: 'Organization' */ '../views/Dashboard/CreateOrganization.vue')
      },
      {
        name: 'Organization',
        path: 'organization/:orgId',
        component: () => import(/* webpackChunkName: 'Organization' */ '../views/Dashboard/Organization.vue'),
        children: [
          {
            name: 'Privileges',
            path: 'privileges',
            component: () => import(/* webpackChunkName: 'Privileges' */ '../views/Dashboard/Privileges.vue'),
          },
          {
            name: 'Roles',
            path: 'roles',
            component: () => import(/*webpackChunkName: 'Roles' */ '../views/Dashboard/Roles.vue'),
          },
          {
            name: 'Users',
            path: 'users',
            component: () => import(/*webpackChunkName: 'Users' */ '../views/Dashboard/Users.vue'),
            children: [
              {
                name: 'UserPrivileges',
                path: 'privileges',
              },
              {
                name: 'UserRoles',
                path: 'roles',
              },
              {
                name: 'UserApplications',
                path: 'applications',
              }
            ]
          },
          {
            name: 'Applications',
            path: 'applications',
            component: () => import(/*webpackChunkName: 'Applications' */ '../views/Dashboard/Applications.vue'),
          },
          {
            name: 'Application',
            path: 'applications/:appId',
            component: () => import(/* webpackChunkName: 'Application' */ '../views/Dashboard/Application.vue'),
          },
          {
            name: 'ApplicationPrivileges',
            path: 'applications/:appId/privileges',
            component: () => import(/* webpackChunkName: 'ApplicationPrivileges' */ '../views/Dashboard/ApplicationPrivileges.vue'),
          },
          {
            name: 'ApplicationRoles',
            path: 'applications/:appId/roles',
            component: () => import(/* webpackChunkName: 'ApplicationRoles' */ '../views/Dashboard/ApplicationRoles.vue'),
          }
        ]
      },
    ]
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

router.beforeEach(async (to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth) && !(await hauth.getSession())) {
    await hauth.login(to.fullPath);
    return next(false);
  }
  next();
})

export default router
