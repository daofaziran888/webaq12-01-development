<template>
  <article ref="target"></article>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'

const props = defineProps<{ body: string, plain?: boolean }>()
const target = ref<HTMLElement>()
const supported = new Set(['P', 'EM', 'STRONG', 'BR', 'UL', 'OL', 'LI'])
const discard = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'NOSCRIPT', 'IFRAME', 'OBJECT', 'EMBED'])

function copySafe(node: Node, plain?: boolean): Node {
  if (node instanceof Text) return document.createTextNode(node.data)
  const tag = node.nodeName
  if (!(node instanceof Element) || node.namespaceURI !== 'http://www.w3.org/1999/xhtml' || discard.has(tag)) {
    return document.createDocumentFragment()
  }
  const output = !plain && supported.has(tag) ? document.createElement(tag.toLowerCase()) : document.createDocumentFragment()
  for (const child of node.childNodes) output.appendChild(copySafe(child, plain))
  return output
}

watchEffect(() => {
  if (!target.value) return
  const template = document.createElement('template')
  template.innerHTML = props.body
  target.value.replaceChildren(...Array.from(template.content.childNodes, node => copySafe(node, props.plain)))
})
</script>
