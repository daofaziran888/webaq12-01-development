import { createRouter, createWebHistory } from 'vue-router'

import Overview from '@/views/Overview.vue'
import WorkbenchView from '@/views/WorkbenchView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'overview', component: Overview },
    { path: '/clause-edition', name: 'clause-edition', component: () => import('@/views/ClauseEdition.vue') },
    { path: '/legal-docket', name: 'legal-docket', component: () => import('@/views/LegalDocket.vue') },
    { path: '/effective-register', name: 'effective-register', component: () => import('@/views/EffectiveRegister.vue') },
    { path: '/:moduleKey', name: 'module', component: WorkbenchView, props: true },
  ],
})

export default router
