// Converts Main.dc.html (design template + logic class) into React files.
// usage: node port.mjs <Main.dc.html> <outDir>
import fs from 'node:fs'
import path from 'node:path'
import { parseFragment } from 'parse5'

const [, , SRC, OUT] = process.argv
const s = fs.readFileSync(SRC, 'utf8')
const helmetEnd = s.indexOf('</helmet>') + '</helmet>'.length
const scriptStart = s.indexOf('<script type="text/x-dc"')
const tpl = s.slice(helmetEnd, scriptStart)
const scriptTag = s.slice(scriptStart)
const code = scriptTag.slice(scriptTag.indexOf('>') + 1, scriptTag.indexOf('</script>'))

const BLOB_MAP = JSON.parse(fs.readFileSync(path.join(path.dirname(SRC), 'blobmap.json'), 'utf8').toString() || '{}')

// ---------- helpers ----------
const J = (x) => JSON.stringify(x)
const MUST = /\{\{\s*([^}]*?)\s*\}\}/g

function resolve(expr, scope) {
  expr = expr.trim()
  if (expr === 'true' || expr === 'false' || expr === 'null') return expr
  if (!/^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/.test(expr)) throw new Error('complex mustache: ' + expr)
  const parts = expr.split('.')
  const head = parts[0]
  const base = scope.has(head) ? head : 'v.' + head
  return base + parts.slice(1).map((p) => '?.' + p).join('')
}

// split text into static and mustache parts
function parts(str) {
  const out = []
  let last = 0
  let m
  MUST.lastIndex = 0
  while ((m = MUST.exec(str))) {
    if (m.index > last) out.push({ t: 's', v: str.slice(last, m.index) })
    out.push({ t: 'e', v: m[1] })
    last = m.index + m[0].length
  }
  if (last < str.length) out.push({ t: 's', v: str.slice(last) })
  return out
}

function fixBlob(str) {
  return str.replace(/\/_blob\/([0-9a-f]{32})/g, (m, id) => (BLOB_MAP[id] ? `__BASE__img/${BLOB_MAP[id]}` : m))
}

// attribute value -> JS expression string
function valueExpr(raw, scope, { asString = true } = {}) {
  raw = fixBlob(raw)
  const ps = parts(raw)
  if (ps.length === 1 && ps[0].t === 'e') return resolve(ps[0].v, scope)
  const segs = ps.map((p) => {
    if (p.t === 'e') return `(${resolve(p.v, scope)}??"")`
    // handle BASE placeholder
    if (p.v.includes('__BASE__')) {
      const bits = p.v.split('__BASE__')
      return bits.map((b) => J(b)).join('+import.meta.env.BASE_URL+')
    }
    return J(p.v)
  })
  return segs.length ? '(' + segs.join('+') + ')' : '""'
}

function splitDecls(css) {
  const out = []
  let cur = ''
  let depth = 0
  let q = null
  for (const ch of css) {
    if (q) {
      cur += ch
      if (ch === q) q = null
      continue
    }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue }
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ';' && depth === 0) { out.push(cur); cur = ''; continue }
    cur += ch
  }
  if (cur.trim()) out.push(cur)
  return out
}

function camel(p) {
  if (p.startsWith('--')) return p
  if (p.startsWith('-ms-')) return 'ms' + p.slice(4).replace(/-([a-z])/g, (_, c) => c.toUpperCase()).replace(/^./, (c) => c.toUpperCase())
  if (p.startsWith('-')) return p.slice(1).replace(/-([a-z])/g, (_, c) => c.toUpperCase()).replace(/^./, (c) => c.toUpperCase())
  return p.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
}

function styleObj(raw, scope) {
  const decls = splitDecls(fixBlob(raw))
  const props = []
  for (const d of decls) {
    const i = d.indexOf(':')
    if (i < 0) continue
    const k = d.slice(0, i).trim()
    let val = d.slice(i + 1).trim()
    if (!k) continue
    const important = /\s*!important\s*$/.test(val)
    if (important) throw new Error('!important in inline style: ' + d)
    const ps = parts(val)
    let expr
    if (ps.length === 1 && ps[0].t === 'e') expr = '(' + resolve(ps[0].v, scope) + ')'
    else
      expr =
        '(' +
        ps
          .map((p) => (p.t === 'e' ? `(${resolve(p.v, scope)}??"")` : p.v.includes('__BASE__') ? p.v.split('__BASE__').map((b) => J(b)).join('+import.meta.env.BASE_URL+') : J(p.v)))
          .join('+') +
        ')'
    props.push(`${J(camel(k))}:${expr}`)
  }
  return '{' + props.join(',') + '}'
}

const RENAME = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength',
  autocomplete: 'autoComplete', autofocus: 'autoFocus', inputmode: 'inputMode', enterkeyhint: 'enterKeyHint', autocapitalize: 'autoCapitalize',
  spellcheck: 'spellCheck', colspan: 'colSpan', rowspan: 'rowSpan', contenteditable: 'contentEditable', crossorigin: 'crossOrigin',
  'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', 'xmlns:xlink': 'xmlnsXlink', novalidate: 'noValidate', accesskey: 'accessKey',
  datetime: 'dateTime', srcset: 'srcSet', 'accept-charset': 'acceptCharset', playsinline: 'playsInline', usemap: 'useMap', cellpadding: 'cellPadding', cellspacing: 'cellSpacing',
}
const BOOL = new Set(['disabled', 'checked', 'hidden', 'required', 'selected', 'multiple', 'readOnly', 'autoFocus', 'open', 'noValidate', 'draggable'])
const EVMAP = { onclick:'onClick', onchange:'onChange', onsubmit:'onSubmit', onkeydown:'onKeyDown', oninput:'onInput', onfocus:'onFocus', onblur:'onBlur', onkeyup:'onKeyUp' }
const EVENTS = /^on[A-Za-z]/
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'])

function attrName(n) {
  if (EVMAP[n]) return EVMAP[n]
  if (RENAME[n]) return RENAME[n]
  if (n.startsWith('data-') || n.startsWith('aria-')) return n
  if (EVENTS.test(n)) return n
  if (n.includes('-')) return n.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
  return n
}

const stats = { events: 0, ifs: 0, fors: 0 }

function emitAttrs(node, scope, tag) {
  const out = []
  const names = node.attrs.map((a) => a.name)
  const hasOnChange = names.includes('onchange')
  for (const a of node.attrs) {
    if (a.name.startsWith('hint-')) continue
    let name = attrName(a.name)
    const raw = a.value
    if (name === 'style') { out.push(`style={${styleObj(raw, scope)}}`); continue }
    if (EVENTS.test(name)) {
      const ps = parts(raw)
      if (ps.length !== 1 || ps[0].t !== 'e') throw new Error('event without binding: ' + raw)
      stats.events++
      out.push(`${name}={${resolve(ps[0].v, scope)}}`)
      continue
    }
    if (tag === 'input' || tag === 'textarea' || tag === 'select') {
      if (name === 'value' && !hasOnChange) name = 'defaultValue'
      if (name === 'checked' && !hasOnChange) name = 'defaultChecked'
    }
    const ps = parts(raw)
    const hasM = ps.some((p) => p.t === 'e')
    if (BOOL.has(name) || name === 'defaultChecked') {
      if (!hasM) { out.push(`${name}`); continue }
      out.push(`${name}={!!(${valueExpr(raw, scope)})}`)
      continue
    }
    if (!hasM && !raw.includes('/_blob/')) { out.push(`${name}=${J(raw)}`); continue }
    out.push(`${name}={${valueExpr(raw, scope)}}`)
  }
  return out.join(' ')
}

function textExpr(str, scope) {
  // collapse whitespace
  const ps = parts(str)
  const pieces = []
  for (const p of ps) {
    if (p.t === 'e') pieces.push(`{${resolve(p.v, scope)}}`)
    else {
      const t = p.v.replace(/\s+/g, ' ')
      if (t === '' ) continue
      pieces.push(`{${J(t)}}`)
    }
  }
  return pieces.join('')
}

function emit(node, scope, depth = 0) {
  const nn = node.nodeName
  if (nn === '#comment') return ''
  if (nn === '#text') {
    const v = node.value
    if (!v.trim()) return v.includes('\n') ? '' : '{" "}'
    // trim whitespace that came from newlines at both ends
    let t = v
    if (/^\s*\n/.test(t)) t = t.replace(/^\s+/, '')
    if (/\n\s*$/.test(t)) t = t.replace(/\s+$/, '')
    return textExpr(t, scope)
  }
  const tag = node.tagName
  const kids = (node.childNodes || []).map((c) => emit(c, scope, depth + 1)).join('')
  if (tag === 'sc-if') {
    stats.ifs++
    const val = node.attrs.find((a) => a.name === 'value')
    const c = resolve(parts(val.value)[0].v, scope)
    return `{(${c})?(<>${kids}</>):null}`
  }
  if (tag === 'sc-for') {
    stats.fors++
    const list = node.attrs.find((a) => a.name === 'list')
    const as = node.attrs.find((a) => a.name === 'as').value
    const l = resolve(parts(list.value)[0].v, scope)
    const inner = new Set([...scope, as])
    const k2 = (node.childNodes || []).map((c) => emit(c, inner, depth + 1)).join('')
    return `{((${l})||[]).map((${as},__i${depth})=>(<React.Fragment key={__i${depth}}>${k2}</React.Fragment>))}`
  }
  const attrs = emitAttrs(node, scope, tag)
  if (VOID.has(tag)) return `<${tag} ${attrs} />`
  if (tag === 'textarea') {
    const txt = (node.childNodes || []).map((c) => (c.value ? textExpr(c.value, scope) : '')).join('')
    return `<textarea ${attrs} />`
  }
  return `<${tag}${attrs ? ' ' + attrs : ''}>${kids}</${tag}>`
}

// ---------- template ----------
const frag = parseFragment(tpl)
const roots = frag.childNodes.filter((n) => n.nodeName !== '#text' || n.value.trim())
const body = roots.map((n) => emit(n, new Set())).join('\n')
const jsx = `/* eslint-disable */\n// GENERATED from the Claude Design file by port.mjs — do not edit by hand.\nimport React from 'react'\n\nexport function KhuzamaTemplate(v) {\n  return (\n    <>\n${body}\n    </>\n  )\n}\n`
fs.mkdirSync(path.join(OUT, 'screens'), { recursive: true })
fs.writeFileSync(path.join(OUT, 'screens', 'Template.jsx'), jsx)

// ---------- logic ----------
let logic = code
if (!logic.includes('class Component extends DCLogic')) throw new Error('class head not found')
logic = logic.replace('class Component extends DCLogic', 'export class KhuzamaLogic extends React.Component')
// add render()
logic = logic.replace(/\nrenderVals\(\)\{/, '\nrender(){return KhuzamaTemplate(this.renderVals())}\nrenderVals(){')
if (!logic.includes('render(){return KhuzamaTemplate')) throw new Error('renderVals not found')
const logicFile = `/* eslint-disable */\n// GENERATED from the Claude Design file by port.mjs — do not edit by hand.\nimport React from 'react'\nimport { KhuzamaTemplate } from '../screens/Template.jsx'\n${logic}\n`
fs.mkdirSync(path.join(OUT, 'logic'), { recursive: true })
fs.writeFileSync(path.join(OUT, 'logic', 'KhuzamaLogic.js'), logicFile)
console.log('ok', stats, 'template bytes', jsx.length, 'logic bytes', logicFile.length)
