import type { EntryRow } from '@/data/types'

export const MODULE = 'cross_ref'
export const ENTITY = '关联文件'
export const NAME = '关联文件'
export const OPERATION_TERM = "确认关联文件"
export const FIELDS = ["文件编号", "关联类型", "版本号", "刊号", "稿件标识", "经手编辑", "登记日期", "备注"]
export const REQUIRED_FIELDS = ["文件编号", "关联类型", "版本号"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认关联文件": "已核准", "送交审读": "待审读", "申请撤回": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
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
