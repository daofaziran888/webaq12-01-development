import type { EntryRow } from '@/data/types'

export const MODULE = 'draft_ver'
export const ENTITY = '草稿版本'
export const NAME = '草稿版本'
export const OPERATION_TERM = "确认草稿版本"
export const FIELDS = ["版本编号", "修改范围", "拟稿人", "刊号", "稿件标识", "经手编辑", "登记日期", "备注"]
export const REQUIRED_FIELDS = ["版本编号", "修改范围", "拟稿人"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认草稿版本": "已核准", "送交审读": "待审读", "申请撤回": "已撤回"}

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
      issues.push(`草稿版本刊号${row['刊号']}对应制度文件不存在`)
    }
  }
  return issues
}

export function validateBusiness(values: Record<string, string>, allRows: Record<string, EntryRow[]>): string[] {
  const errors: string[] = []
  const VER_NO_PATTERN = /^V\d+\.\d+$/
  if (!VER_NO_PATTERN.test(values['版本编号']?.trim() ?? '')) {
    errors.push('版本编号格式应为 V主版本.次版本（如 V1.0）')
  }
  if (values['修改范围']?.trim() && values['修改范围'].trim().length < 6) {
    errors.push('修改范围描述不能少于6个字符')
  }
  if (values['拟稿人']?.trim() && values['拟稿人'].trim().length < 2) {
    errors.push('拟稿人名称不能少于2个字符')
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
