<template>
  <div class="app-shell">
    <aside class="app-side">
      <h1 class="app-title">制度文件编审台</h1>
      <nav class="nav-list">
        <RouterLink v-for="item in navItems" :key="item.path" :to="item.path" class="nav-item">
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>
    <main class="app-main">
      <header class="app-head">
        <span class="head-desc">起草和审读管理制度文件，对照前后版本并记录部门分工。</span>
      </header>
      <RouterView :key="$route.path" />
    </main>
  </div>
</template>

<script setup lang="ts">
const navItems = [
  { label: '运营概览', path: '/' },
  { label: '条文编订', path: '/clause-edition' },
  { label: '会签案卷', path: '/legal-docket' },
  { label: '施行复审', path: '/effective-register' }, { label: "制度文件", path: "/policy" }, { label: "条款索引", path: "/clause" }, { label: "草稿版本", path: "/draft_ver" }, { label: "合规审查", path: "/legal_rev" }, { label: "意见征集", path: "/stkh_input" }, { label: "新旧对照", path: "/comparison" }, { label: "施行通知", path: "/enact_notice" }, { label: "培训计划", path: "/training_plan" }, { label: "案例汇编", path: "/case_study" }, { label: "修订台账", path: "/amend_log" }, { label: "部门分工", path: "/dept_assign" }, { label: "效力核查", path: "/valid_check" }, { label: "条文解释", path: "/interpret" }, { label: "关联文件", path: "/cross_ref" }, { label: "发布审签", path: "/publish_rev" }, { label: "归档版本", path: "/archive_ver" }, { label: "格式模板", path: "/template_doc" }, { label: "审读周期", path: "/review_cycle" }]
</script>
