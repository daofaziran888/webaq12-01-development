import * as policy from './policy'
import * as clause from './clause'
import * as draft_ver from './draft_ver'
import * as legal_rev from './legal_rev'
import * as stkh_input from './stkh_input'
import * as comparison from './comparison'
import * as enact_notice from './enact_notice'
import * as training_plan from './training_plan'
import * as case_study from './case_study'
import * as amend_log from './amend_log'
import * as dept_assign from './dept_assign'
import * as valid_check from './valid_check'
import * as interpret from './interpret'
import * as cross_ref from './cross_ref'
import * as publish_rev from './publish_rev'
import * as archive_ver from './archive_ver'
import * as template_doc from './template_doc'
import * as review_cycle from './review_cycle'

const DOMAINS = {
  policy,
  clause,
  draft_ver,
  legal_rev,
  stkh_input,
  comparison,
  enact_notice,
  training_plan,
  case_study,
  amend_log,
  dept_assign,
  valid_check,
  interpret,
  cross_ref,
  publish_rev,
  archive_ver,
  template_doc,
  review_cycle,
}

export function domainFor(key: string) {
  const domain = DOMAINS[key as keyof typeof DOMAINS]
  if (!domain) throw new Error(`没有登记名为 ${key} 的本地领域模块`)
  return domain
}
