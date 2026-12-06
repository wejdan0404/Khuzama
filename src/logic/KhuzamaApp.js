import { KhuzamaLogic } from './KhuzamaLogic.js'

// الحفظ على الجهاز فقط (localStorage). النصوص في التطبيق تقول «تُحفظ على هذا الجهاز فقط»،
// فلازم الحفظ يصير فعلًا. نحفظ بيانات المستخدمة فقط، لا حالة الواجهة المؤقتة (الشاشة، التنبيه، البحث الجاري).
const STORE_KEY = 'khuzama:v1'
const DATA_KEYS = [
  'ob', 'secs', 'answers', 'routine', 'logs', 'lib', 'ph', 'v', 'jn', 'jp',
  'ack', 'fqm', 'av', 'shr', 'age', 'rx', 'rxs', 'wd', 'nr', 'nso', 'trg',
  'hd', 'sx', 'msd', 'cp', 'hv', 'addedN', 'stkoff', 'sk', 'skl',
]

function load() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    return data && typeof data === 'object' ? data : null
  } catch (e) {
    return null
  }
}

function save(state) {
  try {
    const out = {}
    for (const k of DATA_KEYS) if (state && state[k] !== undefined) out[k] = state[k]
    window.localStorage.setItem(STORE_KEY, JSON.stringify(out))
  } catch (e) {
    /* التخزين ممتلئ أو معطّل: التطبيق يكمل بدون حفظ */
  }
}

export class KhuzamaApp extends KhuzamaLogic {
  constructor(props) {
    super(props)
    const saved = load()
    if (saved) this.state = saved
  }
  componentDidUpdate() {
    save(this.state)
  }
}

export function clearSavedData() {
  try { window.localStorage.removeItem(STORE_KEY) } catch (e) { /* ignore */ }
}
