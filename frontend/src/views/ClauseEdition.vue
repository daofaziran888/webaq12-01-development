<template>
  <section class="policy-workflow">
    <h2>条文编订</h2>
    <label>编订版次
      <select v-model="editionId"><option v-for="item in editions" :key="item.id" :value="item.id">{{ item.title }} · {{ item.revision }}</option></select>
    </label>
    <form @submit.prevent="saveDraft">
      <label>编辑条目
        <select v-model="sectionKey"><option v-for="item in edition.clauses" :key="item.key" :value="item.key">{{ item.label }}</option></select>
      </label>
      <label>条文稿件<textarea v-model="body" rows="4" /></label>
      <button class="btn" type="submit">保存条文稿</button>
    </form>
    <p v-if="saved" role="status">{{ saved }}</p>
    <h3>编订预览</h3>
    <SafeClause :body="body" aria-label="当前条文" />
    <p v-if="selected.citation">引用依据 {{ selected.citation }} · {{ citations[selected.citation]?.title }}</p>
    <RouterLink to="/legal-docket">前往会签案卷</RouterLink>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import SafeClause from '@/components/SafeClause.vue'
import { citations, editions, findEdition, readClauseDraft, saveClauseDraft, type EditionId } from '@/domain/clause-edition'

const editionId = ref<EditionId>('INF-R2')
const sectionKey = ref('01')
const body = ref('')
const saved = ref('')
const edition = computed(() => findEdition(editionId.value))
const selected = computed(() => edition.value.clauses.find(section => section.key === sectionKey.value) ?? edition.value.clauses[0])
watch(editionId, () => { sectionKey.value = edition.value.clauses[0].key })
watch(selected, section => {
  body.value = readClauseDraft(editionId.value, section.key, section.body)
  saved.value = ''
}, { immediate: true })
function saveDraft() {
  saveClauseDraft(editionId.value, selected.value.key, body.value)
  saved.value = `${edition.value.revision} · ${selected.value.label} 已保存`
}
</script>
