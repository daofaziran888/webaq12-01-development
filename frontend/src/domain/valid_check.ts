import type { EntryRow } from '@/data/types'

export const MODULE = 'valid_check'
export const ENTITY = '效力核查'
export const NAME = '效力核查'
export const OPERATION_TERM = "确认效力核查"
export const FIELDS = ["核查编号", "核查结果", "失效日期", "刊号", "稿件标识", "经手编辑", "登记日期", "备注"]
export const REQUIRED_FIELDS = ["核查编号", "核查结果", "失效日期"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认效力核查": "已核准", "送交审读": "待审读", "申请撤回": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function crossReference(rows: EntryRow[], otherModuleRows: Record<string, EntryRow[]>) {
  const issues: string[] = []
  const policyRows = otherModuleRows['policy'] ?? []
  const policyPubNums = new Set(policyRows.map(r => r['刊号']))
  for (const row of rows) {
    if (row['刊号'] && !policyPubNums.has(row['刊号'] as string)) {
      issues.push(`效力核查刊号${row['刊号']}对应制度文件不存在`)
    }
  }
  return issues
}

export function validateBusiness(values: Record<string, string>, allRows: Record<string, EntryRow[]>): string[] {
  const errors: string[] = []
  const CHK_NO_PATTERN = /^XL-\d{4}-\d{3,}$/
  if (!CHK_NO_PATTERN.test(values['核查编号']?.trim() ?? '')) {
    errors.push('核查编号格式应为 XL-年份-至少3位序号（如 XL-2024-001）')
  }
  const KNOWN_RESULTS = ['有效', '已修订', '已废止', '部分失效', '待确认']
  if (values['核查结果']?.trim() && !KNOWN_RESULTS.includes(values['核查结果'].trim())) {
    errors.push(`核查结果必须为：${KNOWN_RESULTS.join('、')}`)
  }
  if (values['失效日期']?.trim() && !/^\d{4}-\d{2}-\d{2}$/.test(values['失效日期'].trim())) {
    errors.push('失效日期格式应为 YYYY-MM-DD')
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
