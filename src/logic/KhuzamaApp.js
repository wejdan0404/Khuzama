import { KhuzamaLogic, registerCatalogProduct } from './KhuzamaLogic.js'
import * as CAT from '../backend/catalog.js'
import * as A from '../backend/auth.js'

// الحفظ على الجهاز (localStorage) دائمًا. إن سجّلت المستخدمة دخولها ووافقت، تُنسخ البيانات نفسها إلى حسابها.
const STORE_KEY = 'khuzama:v1'
// نسخة محلية من سجلات الكتالوج التي ظهرت للمستخدمة، حتى تبقى منتجاتها المضافة بعد التحديث
const CAT_KEY = 'khuzama:catalog'
const CAT_MAX = 400
function loadCat() {
  try { const a = JSON.parse(window.localStorage.getItem(CAT_KEY) || '[]'); return Array.isArray(a) ? a : [] } catch (e) { return [] }
}
function saveCat(list) {
  try { window.localStorage.setItem(CAT_KEY, JSON.stringify(list.slice(-CAT_MAX))) } catch (e) { /* ignore */ }
}
const PENDING_KEY = 'khuzama:pending-oauth'
// بيانات المستخدمة التي تُنسخ إلى الحساب
const DATA_KEYS = [
  'ob', 'secs', 'answers', 'routine', 'logs', 'lib', 'ph', 'v', 'jn', 'jp',
  'ack', 'fqm', 'av', 'shr', 'age', 'rx', 'rxs', 'wd', 'nr', 'nso', 'trg',
  'hd', 'sx', 'msd', 'cp', 'hv', 'addedN', 'stkoff', 'sk', 'skl',
]
// حالة الحساب: تُحفظ على الجهاز فقط ولا تُنسخ
const ACCT_KEYS = ['acct', 'aemail', 'asyAt']
// إعدادات العرض في «حسابي»: حجم الخط، التباين العالي، تقليل الحركة، الاهتزاز
const PREF_KEYS = ['tsz', 'hc', 'rm', 'hap']

const pick = (state, keys) => {
  const out = {}
  for (const k of keys) if (state && state[k] !== undefined) out[k] = state[k]
  return out
}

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
    const xp = pick((state && state.x) || {}, PREF_KEYS)
    window.localStorage.setItem(STORE_KEY, JSON.stringify({ ...pick(state, DATA_KEYS), ...pick(state, ACCT_KEYS), xp }))
  } catch (e) {
    /* التخزين ممتلئ أو معطّل: التطبيق يكمل بدون حفظ */
  }
}

// دمج «الاثنين معًا»: المصفوفات تُجمع بلا تكرار، والقيم المفردة من الجهاز.
function mergeData(dev, cloud) {
  const out = { ...cloud, ...dev }
  for (const k of DATA_KEYS) {
    const a = dev[k], b = cloud[k]
    if (Array.isArray(a) && Array.isArray(b)) {
      const seen = new Set(), m = []
      for (const x of [...b, ...a]) {
        const key = x && typeof x === 'object' && x.id !== undefined ? 'id:' + x.id : JSON.stringify(x)
        if (!seen.has(key)) { seen.add(key); m.push(x) }
      }
      out[k] = m
    } else if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) {
      out[k] = { ...b, ...a }
    }
  }
  return out
}

const hasData = (d) => !!d && Object.keys(d).length > 0

function catalogRequest(state, props) {
  state = state ?? {}
  if ((state.screen ?? props.start) !== 'products' || ((state.ptab ?? props.ptab) === 'mine' && !state.pick)) return null
  return {
    query: String(state.qs ?? props.searched ?? '').trim(),
    section: state.pf ?? props.pf ?? 'all',
    offline: state.off ?? (props.off === '1'),
    sequence: state.catRequest || 0,
    // فلتر «يحتوي على» يروح للكتالوج نفسه؛ فلتر «خالٍ من» يبقى على النتائج المحمّلة
    ingredients: (state.ifm ?? 'with') === 'free' ? [] : [...(state.ifk ?? [])].sort(),
  }
}

export class KhuzamaApp extends KhuzamaLogic {
  constructor(props) {
    super(props)
    this._cat = loadCat()
    this._cat.forEach(registerCatalogProduct)
    const saved = load()
    if (saved) {
      const { xp, ...rest } = saved
      this.state = { ...this.state, ...rest }
      if (xp && typeof xp === 'object') this.state.x = { ...(this.state.x || {}), ...pick(xp, PREF_KEYS) }
    }
  }

  componentDidMount() {
    if (super.componentDidMount) super.componentDidMount()
    const catalog = catalogRequest(this.state, this.props)
    if (catalog) this.kzSearch(catalog)
    this._authSub = A.sb.auth.onAuthStateChange((ev, session) => {
      if (ev === 'SIGNED_IN' && session) setTimeout(() => this.kzAfterOAuth(session.user), 0)
      if (ev === 'SIGNED_OUT' && this.state.acct === 'in' && !this._signingOut) this.setState({ acct: 'guest', asy: 'exp' })
    })
  }

  componentWillUnmount() {
    if (super.componentWillUnmount) super.componentWillUnmount()
    this._catalogController?.abort()
    try { this._authSub.data.subscription.unsubscribe() } catch (e) { /* ignore */ }
  }

  componentDidUpdate(prevProps, prevState) {
    if (!this.state) return // تغيّر الخصائص (مقاس الشاشة) قبل أول setState
    save(this.state)
    const catalog = catalogRequest(this.state, this.props)
    if (JSON.stringify(catalog) !== JSON.stringify(catalogRequest(prevState, prevProps))) {
      if (catalog) this.kzSearch(catalog)
      else this._catalogController?.abort()
    }
    if (this.state.acct === 'in' && !this._pulling) {
      const a = JSON.stringify(pick(this.state, DATA_KEYS))
      if (this._lastPushed !== undefined && a !== this._lastPushed) {
        clearTimeout(this._push)
        this._push = setTimeout(() => this.kzPush(false), 1500)
      }
    }
  }

  // ---- الكتالوج الحي ----

  kzKeep(recs) {
    const ids = new Set(recs.map((r) => r.p.id))
    this._cat = [...this._cat.filter((r) => !ids.has(r.p.id)), ...recs]
    saveCat(this._cat)
  }

  async kzSearch({ query, section, offline, ingredients = [] }) {
    this._catalogController?.abort()
    if (offline) {
      this.setState({ ss: 'error', catIds: [] })
      return
    }
    const controller = new AbortController()
    this._catalogController = controller
    this.setState({ ss: 'loading', catIds: [] })
    try {
      const { rows, total, hasMore } = await CAT.searchCatalog(query, { section, signal: controller.signal, ingredients })
      if (controller.signal.aborted) return
      const recs = rows.map(CAT.toProduct)
      recs.forEach(registerCatalogProduct)
      this.kzKeep(recs)
      this._catQuery = { query, section, ingredients }
      this.setState({ ss: 'done', catIds: recs.map(rec => rec.p.id), catTotal: total, catMore: hasMore, catBusyMore: false })
    } catch {
      if (!controller.signal.aborted) this.setState({ ss: 'fallback', catIds: [] })
    }
  }

  // «عرض المزيد»: الصفحة التالية من نفس البحث، تُضاف للنتائج الحالية
  async kzMore() {
    const q = this._catQuery
    if (!q || this.state.catBusyMore) return
    this.setState({ catBusyMore: true })
    try {
      const { rows, total, hasMore } = await CAT.searchCatalog(q.query, { section: q.section, ingredients: q.ingredients, offset: (this.state.catIds || []).length })
      if (this._catQuery !== q) return
      const recs = rows.map(CAT.toProduct)
      recs.forEach(registerCatalogProduct)
      this.kzKeep(recs)
      const ids = [...new Set([...(this.state.catIds || []), ...recs.map(rec => rec.p.id)])]
      this.setState({ catIds: ids, catTotal: total ?? this.state.catTotal, catMore: hasMore && recs.length > 0, catBusyMore: false })
    } catch {
      this.setState({ catBusyMore: false })
      this.toast('تعذّر تحميل المزيد. حاولي مرة أخرى')
    }
  }

  kzBarcode(code) {
    const done = () => this.setState({ sn: 'res' })
    CAT.barcodeCatalog(code)
      .then((rows) => {
        const recs = rows.map(CAT.toProduct)
        recs.forEach(registerCatalogProduct)
        this.kzKeep(recs)
        done()
      })
      .catch(done)
  }

  // ---- عمليات الحساب (تُستدعى من KhuzamaLogic) ----

  kzSend(flow, email, ok) {
    if (this._busy) return
    this._busy = true
    A.sendCode(email, flow === 'up')
      .then(() => { this.setState({ aemail: email }); ok() })
      .catch((e) => this.setState({ aerr: A.errKey(e) }))
      .finally(() => { this._busy = false })
  }

  kzVerify(code, flow, hasDev, ok) {
    if (this._busy) return
    this._busy = true
    const email = this.state.aemail
    const run = async () => {
      if (flow === 'del') {
        await A.verifyCode(email, code)
        this._signingOut = true
        await A.deleteAccount()
        this._signingOut = false
        this._lastPushed = undefined
        this.setState({ aemail: null, asyAt: null })
        return ok()
      }
      const session = await A.verifyCode(email, code)
      if (flow === 'up') {
        await A.recordConsents(session.user.id)
        await this.kzPushNow()
        return ok()
      }
      await this.kzEnterExisting(hasDev)
    }
    run()
      .catch((e) => this.setState({ aerr: A.errKey(e) }))
      .finally(() => { this._busy = false })
  }

  // دخول لحساب قائم: إن كان على الجهاز بيانات نعرض شاشة الدمج، وإلا نسترجع نسخة الحساب.
  async kzEnterExisting(hasDev) {
    const remote = await A.pullData()
    this._remote = remote
    if (hasDev && remote && hasData(remote.data)) {
      const d = remote.data
      this._lastPushed = JSON.stringify(pick(this.state, DATA_KEYS))
      this.setState({ acct: 'in', screen: 'merge', amo: 'both', acode: '', aerr: null,
        mgc: { r: (d.routine || []).length, l: (d.lib || []).length, at: remote.at } })
      return
    }
    if (remote && hasData(remote.data)) {
      this._pulling = true
      this._lastPushed = JSON.stringify(pick(remote.data, DATA_KEYS))
      this.setState({ ...remote.data, asyAt: remote.at, acct: 'in', screen: 'account', asy: 'ok', rs: false, acode: '', aerr: null }, () => { this._pulling = false })
      this.toast('سجّلنا دخولك ورجّعنا بياناتك')
      return
    }
    // حساب بلا نسخة بعد: ننسخ بيانات الجهاز
    this.setState({ acct: 'in' })
    await this.kzPushNow()
    this.setState({ screen: 'account', rs: false, acode: '', aerr: null })
    this.toast('سجّلنا دخولك')
  }

  kzGoogle(flow) {
    if (flow === 'up' && !this.state.acons) return
    try { window.localStorage.setItem(PENDING_KEY, JSON.stringify({ flow, at: Date.now() })) } catch (e) { /* ignore */ }
    A.googleSignIn().catch((e) => this.setState({ aerr: A.errKey(e) }))
  }

  // بعد العودة من Google
  async kzAfterOAuth(user) {
    let pend = null
    try { pend = JSON.parse(window.localStorage.getItem(PENDING_KEY) || 'null'); window.localStorage.removeItem(PENDING_KEY) } catch (e) { /* ignore */ }
    if (!pend || Date.now() - pend.at > 30 * 60 * 1000) return
    try {
      this.setState({ aemail: user.email || null })
      const st = this.state
      const hasDev = (st.routine || []).length + (st.lib || []).length + (st.logs || []).length > 0 || hasData(st.answers)
      if (pend.flow === 'up' && !(await A.hasConsent().catch(() => false))) await A.recordConsents(user.id)
      if (!(await A.hasConsent())) {
        // دخول بحساب Google لم يُنشأ عبر «أنشئي حسابك»: لا نحفظ شيئًا دون موافقة
        await A.signOut()
        this.setState({ screen: 'signup', aerr: 'none' })
        return
      }
      await this.kzEnterExisting(hasDev)
    } catch (e) {
      this.setState({ screen: pend.flow === 'up' ? 'signup' : 'signin', aerr: A.errKey(e) })
    }
  }

  kzMerge(mode, ok) {
    const dev = pick(this.state, DATA_KEYS)
    const cloud = (this._remote && this._remote.data) || {}
    let next = dev
    if (mode === 'cloud') next = cloud
    else if (mode === 'both') next = mergeData(dev, cloud)
    this._pulling = true
    this.setState({ ...next, screen: 'account', asy: 'busy' }, () => {
      this._pulling = false
      this.kzPushNow().then(() => ok()).catch(() => { this.setState({ asy: 'fail' }); ok() })
    })
  }

  async kzPushNow() {
    const blob = pick(this.state, DATA_KEYS)
    const at = await A.pushData(blob)
    this._lastPushed = JSON.stringify(blob)
    this.setState({ asy: 'ok', asyAt: at })
  }

  kzPush(manual) {
    if (this.state.acct !== 'in') return
    this.setState({ asy: 'busy' })
    this.kzPushNow()
      .then(() => { if (manual) this.toast('تم النسخ إلى حسابك') })
      .catch(async () => {
        const u = await A.currentUser().catch(() => null)
        this.setState({ asy: u ? 'fail' : 'exp' })
      })
  }

  kzOut() {
    this._signingOut = true
    this._lastPushed = undefined
    A.signOut().finally(() => { this._signingOut = false })
    this.setState({ aemail: null, asyAt: null })
  }
}

export function clearSavedData() {
  try { window.localStorage.removeItem(STORE_KEY) } catch (e) { /* ignore */ }
}
