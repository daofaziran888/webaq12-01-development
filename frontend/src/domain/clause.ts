import type { EntryRow } from '@/data/types'

export const MODULE = 'clause'
export const ENTITY = '条款索引'
export const NAME = '条款索引'
export const OPERATION_TERM = "确认条款索引"
export const FIELDS = ["条款编号", "条款摘要", "所属章次", "刊号", "稿件标识", "经手编辑", "登记日期", "备注"]
export const REQUIRED_FIELDS = ["条款编号", "条款摘要", "所属章次"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认条款索引": "已核准", "送交审读": "待审读", "申请撤回": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function crossReference(rows: EntryRow[], otherModuleRows: Record<string, EntryRow[]>) {
  const issues: string[] = []
  const clauseNums = new Set(rows.map(r => r['条款编号']))
  const policyRows = otherModuleRows['policy'] ?? []
  const policyPubNums = new Set(policyRows.map(r => r['刊号']))
  for (const row of rows) {
    if (row['刊号'] && !policyPubNums.has(row['刊号'] as string)) {
      issues.push(`条款索引刊号${row['刊号']}对应制度文件不存在`)
    }
  }
  return issues
}

export function validateBusiness(values: Record<string, string>, allRows: Record<string, EntryRow[]>): string[] {
  const errors: string[] = []
  const CLAUSE_NO_PATTERN = /^TK-\d{2,}-\d{2,}$/
  if (!CLAUSE_NO_PATTERN.test(values['条款编号']?.trim() ?? '')) {
    errors.push('条款编号格式应为 TK-章节-条款（如 TK-01-03）')
  }
  if (values['条款摘要']?.trim() && values['条款摘要'].trim().length < 6) {
    errors.push('条款摘要不能少于6个字符')
  }
  if (values['所属章次']?.trim() && !/^第[一二三四五六七八九十百]+章$/.test(values['所属章次'].trim())) {
    errors.push('所属章次格式应为"第X章"')
  }
  return errors
}

export function domainSnapshot(rows: EntryRow[]) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}状态记录`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length]),
    ),
  }
}
