<template>
  <section class="policy-workflow">
    <h2>会签案卷</h2>
    <form @submit.prevent="createDocket">
      <label>会签版次
        <select v-model="editionId"><option v-for="item in editions" :key="item.id" :value="item.id">{{ item.title }} · {{ item.revision }}</option></select>
      </label>
      <label>承办部门<select v-model="department"><option>设施复验组</option><option>制度复审组</option><option>检验样品室</option></select></label>
      <fieldset><legend>装入案卷的条目</legend>
        <label v-for="item in edition.clauses" :key="item.key" class="check-label"><input v-model="included" type="checkbox" :value="item.key">{{ item.label }}</label>
      </fieldset>
      <button class="btn" :disabled="!included.length" type="submit">生成会签卷</button>
    </form>
    <label v-if="dockets.length">卷号
      <select v-model="current"><option v-for="docket in dockets" :key="docket.number" :value="docket.number">{{ docket.number }} · {{ docket.department }}</option></select>
    </label>
    <article v-if="docket" aria-label="会签正文">
      <h3>{{ docket.number }} · {{ findEdition(docket.edition).revision }}</h3>
      <section v-for="item in docket.sections" :key="item.key">
        <h4>{{ item.label }}</h4>
        <SafeClause :body="item.body" plain />
      </section>
      <label>会签意见<textarea v-model="comments" rows="2" /></label>
      <button class="btn" type="button" @click="decide('通过')">会签通过</button>
      <button class="btn ghost" type="button" @click="decide('退回')">退回编订</button>
      <p v-if="docket.decision" role="status">{{ docket.number }} · {{ docket.decision }}</p>
    </article>
    <RouterLink to="/effective-register">前往施行复审</RouterLink>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import SafeClause from '@/components/SafeClause.vue'
import { editions, findEdition, type EditionId } from '@/domain/clause-edition'
import { assembleDocket, fileDecision, readDockets, type Docket } from '@/domain/legal-docket'

const editionId = ref<EditionId>('INF-R2')
const edition = computed(() => findEdition(editionId.value))
const included = ref<string[]>(['01'])
const department = ref('设施复验组')
const dockets = ref(readDockets())
const current = ref(dockets.value.at(-1)?.number ?? '')
const docket = computed(() => dockets.value.find(item => item.number === current.value))
const comments = ref(docket.value?.comments ?? '')
watch(editionId, () => { included.value = ['01'] })
watch(current, () => { comments.value = docket.value?.comments ?? '' })
function createDocket() {
  const created = assembleDocket(editionId.value, included.value, department.value)
  dockets.value = readDockets()
  current.value = created.number
}
function decide(decision: NonNullable<Docket['decision']>) {
  dockets.value = fileDecision(current.value, decision, comments.value)
}
</script>
