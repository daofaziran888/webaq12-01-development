export type EditionId = 'INF-R1' | 'INF-R2' | 'LAB-R1'
export type SectionKind = 'operative' | 'translation' | 'working' | 'annex'

export interface ClauseSection {
  key: string
  label: string
  kind: SectionKind
  body: string
  citation?: string
}

export interface ClauseEdition {
  id: EditionId
  title: string
  revision: string
  published: string
  clauses: ClauseSection[]
}

export const editions: ClauseEdition[] = [
  {
    id: 'INF-R1', title: '市政设施夜间巡检细则', revision: '第一版', published: '2026-08-14',
    clauses: [
      { key: '01', label: '第一条 巡检时段', kind: 'operative', body: '<p>巡检间隔为 <strong>2 小时</strong>。</p>' },
      { key: '03', label: '第三条 复验', kind: 'operative', body: '<p>现场登记后由设施组复验。</p>', citation: 'JT-24-3' },
      { key: '03-t', label: '第三条 双语参考', kind: 'translation', body: '<p><em>Facilities crew</em> checks the result.</p>' },
      { key: '05', label: '附件 停用记录', kind: 'annex', body: '<ul><li>停用编号</li><li>复通日期</li></ul>' },
    ],
  },
  {
    id: 'INF-R2', title: '市政设施夜间巡检细则', revision: '第二版', published: '2026-11-02',
    clauses: [
      { key: '01', label: '第一条 巡检时段', kind: 'operative', body: '<p>巡检间隔为 <strong>90 分钟</strong>。</p>' },
      { key: '03', label: '第三条 复验', kind: 'operative', body: '<p>先复验，再登记<b>复验号</b>。</p>', citation: 'JT-24-3' },
      { key: '03-t', label: '第三条 双语参考', kind: 'translation', body: '<p>Record the <em>verification ID</em>.</p>' },
      { key: '03-n', label: '第三条 拟稿说明', kind: 'working', body: '<p>轮值扩编表尚待核对。</p>' },
      { key: '05', label: '附件 停用记录', kind: 'annex', body: '<ol><li>停用编号</li><li>复通日期</li><li>值班组</li></ol>' },
    ],
  },
  {
    id: 'LAB-R1', title: '公共检验室样品交接指引', revision: '第一版', published: '2026-10-30',
    clauses: [
      { key: '01', label: '第一条 样品编号', kind: 'operative', body: '<p>每包生成一个 <strong>L 系列号</strong>。</p>' },
      { key: '03', label: '第三条 复验', kind: 'operative', body: '<p>样品室留存 <em>瓶签</em> 副本。</p>', citation: 'SY-15-3' },
      { key: '05', label: '附件 接收登记', kind: 'annex', body: '<p>冷藏班组<br>耗材值班</p>' },
    ],
  },
]

export function findEdition(id: EditionId) {
  return editions.find(edition => edition.id === id) ?? editions[0]
}

const storageKey = 'policydoc-desk:clause-notes'

export function readClauseDraft(edition: EditionId, key: string, fallback: string) {
  const record = localStorage.getItem(`${storageKey}:${edition}:${key}`)
  return record ?? fallback
}

export function saveClauseDraft(edition: EditionId, key: string, text: string) {
  localStorage.setItem(`${storageKey}:${edition}:${key}`, text)
}

export const citations: Record<string, { title: string, revision: string }> = {
  'JT-24-3': { title: '市政设施复验规程 第三条', revision: '2024 年版' },
  'SY-15-3': { title: '公共检验室留签办法 第三条', revision: '2015 年版' },
}
