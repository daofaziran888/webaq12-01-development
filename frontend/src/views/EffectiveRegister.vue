<template>
  <section class="policy-workflow">
    <h2>施行复审</h2>
    <form v-if="passed.length" @submit.prevent="register">
      <label>通过会签的卷号
        <select v-model="selected"><option v-for="item in passed" :key="item.number" :value="item.number">{{ item.number }} · {{ findEdition(item.edition).title }}</option></select>
      </label>
      <label>施行日期<input v-model="date" type="date" required></label>
      <button class="btn" type="submit">登记施行</button>
    </form>
    <p v-else>暂无通过会签的案卷。</p>
    <article v-for="entry in entries" :key="entry.number" :aria-label="`${entry.number} 施行条目`">
      <h3>{{ entry.number }} · {{ entry.date }} · {{ entry.check }}</h3>
      <SafeClause v-for="section in lookup(entry.number)?.sections ?? []" :key="section.key" :body="section.body" />
      <button class="btn" type="button" @click="choose(entry.number, '继续施行')">确认继续施行</button>
      <button class="btn" type="button" @click="choose(entry.number, '启动修订')">标记启动修订</button>
      <button class="btn ghost" type="button" @click="download(entry.number)">下载施行登记</button>
    </article>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SafeClause from '@/components/SafeClause.vue'
import { findEdition } from '@/domain/clause-edition'
import { buildRegisterFile, listDecisions, readRegister, registerCheck, registerEffective } from '@/domain/effective-register'

const passed = listDecisions()
const selected = ref(passed[0]?.number ?? '')
const date = ref('2026-12-01')
const entries = ref(readRegister())
const lookup = buildRegisterFile
function register() {
  entries.value = registerEffective(selected.value, date.value)
}
function choose(number: string, check: '继续施行' | '启动修订') {
  entries.value = registerCheck(number, check)
}
function download(number: string) {
  const record = buildRegisterFile(number)
  if (!record) return
  const url = URL.createObjectURL(new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${number}-施行登记.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>
