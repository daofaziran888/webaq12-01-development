import type { EntryRow } from '@/data/types'

export const MODULE = 'policy'
export const ENTITY = '制度文件'
export const NAME = '制度文件'
export const OPERATION_TERM = "确认制度文件"
export const FIELDS = ["文件编号", "适用范围", "生效日期", "刊号", "稿件标识", "经手编辑", "登记日期", "备注"]
export const REQUIRED_FIELDS = ["文件编号", "适用范围", "生效日期"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认制度文件": "已核准", "送交审读": "待审读", "申请撤回": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function crossReference(rows: EntryRow[], otherModuleRows: Record<string, EntryRow[]>) {
  const issues: string[] = []
  const policyNums = new Set(rows.map(r => r['刊号']))
  for (const [modKey, modRows] of Object.entries(otherModuleRows)) {
    for (const row of modRows) {
      if (row['刊号'] && !policyNums.has(row['刊号'] as string)) {
        issues.push(`${modKey}模块中刊号${row['刊号']}未找到对应制度文件`)
      }
    }
  }
  return issues
}

export function validateBusiness(values: Record<string, string>, allRows: Record<string, EntryRow[]>): string[] {
  const errors: string[] = []
  const FILE_NUM_PATTERN = /^ZD-\d{4}-\d{3,}$/
  if (!FILE_NUM_PATTERN.test(values['文件编号']?.trim() ?? '')) {
    errors.push('文件编号格式应为 ZD-年份-至少3位序号（如 ZD-2024-001）')
  }
  if (values['适用范围']?.trim() && values['适用范围'].trim().length < 4) {
    errors.push('适用范围描述不能少于4个字符')
  }
  if (values['生效日期']?.trim() && !/^\d{4}-\d{2}-\d{2}$/.test(values['生效日期'].trim())) {
    errors.push('生效日期格式应为 YYYY-MM-DD')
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
