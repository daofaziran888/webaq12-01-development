import { findEdition, readClauseDraft, type EditionId } from './clause-edition'

export interface Docket {
  number: string
  edition: EditionId
  sections: { key: string, label: string, kind: string, body: string }[]
  department: string
  decision?: '通过' | '退回'
  comments?: string
}

const docketKey = 'policydoc-desk:dockets'

export function readDockets(): Docket[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(docketKey) ?? '[]') as Docket[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeDockets(dockets: Docket[]) {
  localStorage.setItem(docketKey, JSON.stringify(dockets))
}

export function assembleDocket(id: EditionId, keys: string[], department: string) {
  const edition = findEdition(id)
  const dockets = readDockets()
  const number = `HS-${String(dockets.length + 1).padStart(3, '0')}`
  const docket: Docket = {
    number, edition: id, department,
    sections: edition.clauses.filter(section => keys.includes(section.key)).map(section => ({
      key: section.key, label: section.label, kind: section.kind,
      body: readClauseDraft(id, section.key, section.body),
    })),
  }
  writeDockets([...dockets, docket])
  return docket
}

export function fileDecision(number: string, decision: NonNullable<Docket['decision']>, comments: string) {
  const revised = readDockets().map(docket => docket.number === number ? { ...docket, decision, comments } : docket)
  writeDockets(revised)
  return revised
}
