import { findEdition } from './clause-edition'
import { readDockets } from './legal-docket'

interface EffectiveRecord {
  number: string
  date: string
  check: '未复审' | '继续施行' | '启动修订'
}

const registerKey = 'policydoc-desk:effective-register'

export function readRegister(): EffectiveRecord[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(registerKey) ?? '[]') as EffectiveRecord[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function listDecisions() {
  return readDockets().filter(docket => docket.decision === '通过')
}

export function registerEffective(number: string, date: string) {
  const entries = readRegister()
  if (!listDecisions().some(docket => docket.number === number) || entries.some(entry => entry.number === number)) return entries
  return saveRegister([...entries, { number, date, check: '未复审' }])
}

function saveRegister(entries: EffectiveRecord[]) {
  localStorage.setItem(registerKey, JSON.stringify(entries))
  return entries
}

export function registerCheck(number: string, check: EffectiveRecord['check']) {
  return saveRegister(readRegister().map(entry => entry.number === number ? { ...entry, check } : entry))
}

export function buildRegisterFile(number: string) {
  const docket = listDecisions().find(item => item.number === number)
  const effective = readRegister().find(item => item.number === number)
  if (!docket || !effective) return null
  const edition = findEdition(docket.edition)
  return { ...effective, title: edition.title, revision: edition.revision, sections: docket.sections }
}
