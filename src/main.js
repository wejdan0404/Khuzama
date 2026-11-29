import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://arqoyakjeadkaufhwzim.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_h2FlGYZU9Z4GxIQ-R9evTw_lf5iKakq";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const $ = (selector) => document.querySelector(selector);
const form = $("#search-form");
const searchInput = $("#search-input");
const domainFilter = $("#domain-filter");
const typeFilter = $("#type-filter");
const clearButton = $("#clear-filters");
const grid = $("#product-grid");
const statusMessage = $("#status-message");
const resultCount = $("#result-count");
const dialog = $("#product-dialog");
const dialogContent = $("#dialog-content");

let productTypes = [];
let searchTimer;
let activeRequest = 0;

const productFields = `
  id,
  name,
  name_ar,
  category,
  domain,
  market,
  country_code,
  image_url,
  source_url,
  image_license,
  image_attribution,
  verification_status,
  product_type_id,
  product_type_classification_status,
  product_type_classification_basis,
  brand:brands!products_brand_id_fkey(name,name_ar),
  data_source:data_sources!products_source_id_fkey(name,url,license,attribution),
  product_type:product_types!products_product_type_id_fkey(slug,name_ar,area_code)
`;

const domainNames = { face: "الوجه", hair: "الشعر", body: "الجسم", multi: "متعدد الأقسام" };
const timingNames = {
  daytime_sunscreen: "نهاري — واقي شمس",
  evening_preferred: "المساء مفضّل",
  anytime: "صباحًا أو مساءً",
  anytime_with_sun_protection: "أي وقت مع حماية من الشمس",
  unknown: "التوقيت غير محدد"
};
const periodNames = { morning: "صباحًا", evening: "مساءً", daytime: "نهارًا", night: "ليلًا" };
const sunNames = {
  none_specific: "لا يوجد تنبيه شمس محدد في البيانات.",
  unknown: "معلومة الشمس غير محددة."
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function safeHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function setStatus(message, kind = "") {
  statusMessage.textContent = message;
  statusMessage.className = kind ? `status-message ${kind}` : "status-message";
}

function classificationBadge(product) {
  if (product.product_type_classification_status === "reviewed") {
    return '<span class="badge">نوع مراجع</span>';
  }
  if (product.product_type_classification_status === "suggested") {
    return '<span class="badge suggested">تصنيف مقترح</span>';
  }
  return '<span class="badge unverified">نوع غير مصنف</span>';
}

function verificationBadge(product) {
  if (product.verification_status === "verified") return "";
  return '<span class="badge unverified">بيانات غير مراجعة</span>';
}

function renderProducts(products) {
  grid.replaceChildren();
  resultCount.textContent = products.length ? `${products.length} منتج` : "";

  if (!products.length) {
    setStatus("ما لقينا منتجات بهذه المواصفات. جرّبي اسمًا أو قسمًا ثانيًا.");
    return;
  }

  setStatus("اختاري منتجًا لعرض تفاصيله.");
  grid.innerHTML = products.map((product) => {
    const imageUrl = safeHttpUrl(product.image_url);
    const title = product.name_ar || product.name || "منتج بدون اسم";
    const brand = product.brand?.name_ar || product.brand?.name || "";
    const typeLabel = product.product_type?.name_ar || "نوع غير مصنف";
    const image = imageUrl
      ? `<img src="${escapeHtml(imageUrl)}" alt="" loading="lazy" referrerpolicy="no-referrer">`
      : '<span class="image-placeholder" aria-hidden="true">✿</span>';

    return `
      <button class="product-card" type="button" data-product-id="${escapeHtml(product.id)}">
        <span class="product-image">${image}</span>
        <span class="card-copy">
          ${brand ? `<span class="card-brand">${escapeHtml(brand)}</span>` : ""}
          <span class="card-title">${escapeHtml(title)}</span>
          <span class="card-category">${escapeHtml(typeLabel)} · ${escapeHtml(domainNames[product.domain] || "القسم غير محدد")}</span>
          <span class="badges">${classificationBadge(product)}${verificationBadge(product)}</span>
        </span>
      </button>
    `;
  }).join("");
}

async function loadTypes() {
  const { data, error } = await supabase
    .from("product_types")
    .select("id,slug,name_ar,domain,area_code,display_order")
    .eq("status", "published")
    .order("display_order", { ascending: true });

  if (error) throw error;
  productTypes = data ?? [];
  refreshTypeOptions();
}

function refreshTypeOptions() {
  const selectedDomain = domainFilter.value;
  const visibleTypes = productTypes.filter((type) => !selectedDomain || type.domain === selectedDomain);
  const previousValue = typeFilter.value;

  typeFilter.innerHTML = '<option value="">كل الأنواع</option>' +
    visibleTypes.map((type) => `<option value="${escapeHtml(type.id)}">${escapeHtml(type.name_ar)}</option>`).join("");

  if (visibleTypes.some((type) => type.id === previousValue)) {
    typeFilter.value = previousValue;
  } else {
    typeFilter.value = "";
  }
  typeFilter.disabled = false;
}

async function runProductSearch(column, term, domain, typeId) {
  let query = supabase
    .from("products")
    .select(productFields)
    .eq("visibility", "published")
    .order("name", { ascending: true })
    .limit(24);

  if (domain) query = query.eq("domain", domain);
  if (typeId) query = query.eq("product_type_id", typeId);
  if (column && term) query = query.ilike(column, `%${term}%`);

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

async function searchProducts() {
  const requestId = ++activeRequest;
  const term = searchInput.value.trim();
  const domain = domainFilter.value;
  const typeId = typeFilter.value;
  setStatus("جاري البحث…");
  resultCount.textContent = "";

  try {
    const columns = term ? ["name", "name_ar"] : [null];
    const results = await Promise.all(columns.map((column) =>
      runProductSearch(column, term, domain, typeId)
    ));
    if (requestId !== activeRequest) return;

    const unique = new Map(results.flat().map((product) => [product.id, product]));
    renderProducts([...unique.values()].slice(0, 24));
  } catch (error) {
    console.error("Product search failed:", error);
    if (requestId !== activeRequest) return;
    grid.replaceChildren();
    resultCount.textContent = "";
    setStatus("تعذر تحميل المنتجات. تأكدي من الاتصال ثم حاولي مرة ثانية.", "error");
  }
}

async function getProductDetails(productId) {
  const { data: product, error: productError } = await supabase
    .from("products")
    .select(productFields)
    .eq("id", productId)
    .eq("visibility", "published")
    .maybeSingle();

  if (productError) throw productError;
  if (!product) return null;

  const { data: formulas, error: formulaError } = await supabase
    .from("formulas")
    .select(`
      id,
      version_label,
      inci_raw,
      verification_status,
      captured_at,
      source_url,
      product_ingredients!product_ingredients_formula_id_fkey(
        position,
        raw_token,
        match_status,
        confidence,
        ingredient:ingredients!product_ingredients_ingredient_id_fkey(inci_name,name_ar,functions)
      )
    `)
    .eq("product_id", productId)
    .eq("is_current", true)
    .in("verification_status", ["reviewed", "verified"])
    .order("captured_at", { ascending: false })
    .limit(1);

  if (formulaError) throw formulaError;
  const formula = formulas?.[0] ?? null;
  let timing = null;

  if (formula) {
    const { data: guidance, error: timingError } = await supabase
      .from("product_timing_guidance")
      .select("timing_class,suggested_periods,sun_protection,timing_reason_ar,confidence,source_urls,status")
      .eq("product_id", productId)
      .eq("formula_id", formula.id)
      .eq("status", "published")
      .maybeSingle();

    if (timingError) throw timingError;
    timing = guidance;
  }

  return { product, formula, timing };
}

function renderDetails(details) {
  if (!details) {
    dialogContent.innerHTML = '<p class="status-message">هذا المنتج غير متاح في الدليل الآن.</p>';
    return;
  }

  const { product, formula, timing } = details;
  const title = product.name_ar || product.name || "منتج بدون اسم";
  const brand = product.brand?.name_ar || product.brand?.name || "";
  const imageUrl = safeHttpUrl(product.image_url);
  const sourceUrl = safeHttpUrl(product.source_url || product.data_source?.url);
  const timingLabel = timing ? (timingNames[timing.timing_class] || "راجعي تفاصيل التوقيت") : "";
  const periods = timing?.suggested_periods?.map((period) => periodNames[period] || period).map(escapeHtml).join("، ");
  const sunText = timing ? (sunNames[timing.sun_protection] || "راجعي تعليمات المنتج بشأن الشمس.") : "";
  const sourceLinks = (timing?.source_urls ?? []).map(safeHttpUrl).filter(Boolean);

  const image = imageUrl
    ? `<img src="${escapeHtml(imageUrl)}" alt="" referrerpolicy="no-referrer">`
    : '<span class="image-placeholder" aria-hidden="true">✿</span>';

  dialogContent.innerHTML = `
    <div class="dialog-top">
      <div class="dialog-image">${image}</div>
      <div>
        <p class="eyebrow">${escapeHtml(product.product_type?.name_ar || "نوع غير مصنف")}</p>
        <h2 id="dialog-title">${escapeHtml(title)}</h2>
        ${brand ? `<p>${escapeHtml(brand)}</p>` : ""}
        <div class="badges">${classificationBadge(product)}${verificationBadge(product)}</div>
      </div>
    </div>

    <section class="dialog-section">
      <h3>بيانات المنتج</h3>
      <ul class="detail-list">
        <li>القسم: ${escapeHtml(domainNames[product.domain] || "غير محدد")}</li>
        <li>الفئة الواردة من المصدر: ${escapeHtml(product.category || "غير متوفرة")}</li>
        <li>السوق: ${escapeHtml(product.market || product.country_code || "غير محدد")}</li>
        <li>حالة التصنيف: ${product.product_type_classification_status === "reviewed" ? "مراجع" : product.product_type_classification_status === "suggested" ? "مقترح من فئة المصدر" : "غير مصنف"}</li>
      </ul>
      <p>مصدر البيانات: ${escapeHtml(product.data_source?.name || "غير محدد")}</p>
      ${product.data_source?.attribution ? `<p>نسبة المصدر: ${escapeHtml(product.data_source.attribution)}</p>` : ""}
      ${product.data_source?.license ? `<p>ترخيص البيانات: ${escapeHtml(product.data_source.license)}</p>` : ""}
      ${product.image_license ? `<p>ترخيص الصورة: ${escapeHtml(product.image_license)}</p>` : ""}
      ${product.image_attribution ? `<p>نسبة الصورة: ${escapeHtml(product.image_attribution)}</p>` : ""}
      ${sourceUrl ? `<a class="source-link" href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer">عرض صفحة المصدر</a>` : ""}
    </section>

    <section class="dialog-section">
      <h3>المكونات</h3>
      ${formula
        ? `<p class="inci-text">${escapeHtml(formula.inci_raw || "قائمة المكونات غير متوفرة.")}</p>`
        : '<p>ما عندنا قائمة مكونات مراجعة ومنشورة لهذا المنتج حتى الآن.</p>'}
    </section>

    <section class="dialog-section">
      <h3>وقت الاستخدام والشمس</h3>
      ${timing
        ? `<ul class="detail-list">
            <li>التوقيت: ${escapeHtml(timingLabel)}${periods ? ` — ${periods}` : ""}</li>
            <li>الشمس: ${escapeHtml(sunText)}</li>
            <li>${escapeHtml(timing.timing_reason_ar || "لا يوجد سبب منشور لهذا التوجيه.")}</li>
          </ul>
          ${sourceLinks.map((url) => `<a class="source-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">مرجع التوجيه</a>`).join(" ")}`
        : '<p>إرشاد الاستخدام غير منشور لهذا المنتج حتى الآن؛ لذلك ما نعرض توقيتًا مستنتجًا.</p>'}
    </section>
  `;
}

async function openProduct(productId) {
  dialogContent.innerHTML = '<p class="status-message">جاري تحميل تفاصيل المنتج…</p>';
  dialog.showModal();

  try {
    const details = await getProductDetails(productId);
    renderDetails(details);
  } catch (error) {
    console.error("Product details failed:", error);
    dialogContent.innerHTML = '<p class="status-message error">تعذر تحميل التفاصيل. حاولي مرة ثانية.</p>';
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearTimeout(searchTimer);
  searchProducts();
});
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(searchProducts, 250);
});
domainFilter.addEventListener("change", () => {
  refreshTypeOptions();
  searchProducts();
});
typeFilter.addEventListener("change", searchProducts);
clearButton.addEventListener("click", () => {
  searchInput.value = "";
  domainFilter.value = "";
  typeFilter.value = "";
  refreshTypeOptions();
  searchProducts();
});
grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-product-id]");
  if (card) openProduct(card.dataset.productId);
});
$("#close-dialog").addEventListener("click", () => dialog.close());

async function start() {
  try {
    await loadTypes();
    await searchProducts();
  } catch (error) {
    console.error("Catalog startup failed:", error);
    setStatus("تعذر الاتصال بالدليل. راجعي إعدادات المشروع ثم أعيدي المحاولة.", "error");
  }
}

start();
