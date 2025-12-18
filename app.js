const DB_KEY = "ism_db_v1";
const LANG_KEY = "ism_lang_v1";

const I18N = {
  ar: {
    lang_code: "ar",
    dir: "rtl",
    btn_lang: "FR",

    nav_home: "الرئيسية",
    nav_home_small: "لوحة",
    nav_new: "تسجيل مشترك",
    nav_new_small: "إضافة",
    nav_subs: "إدارة المشتركين",
    nav_subs_small: "بحث",
    nav_expiry: "انتهاء الخدمة",
    nav_expiry_small: "متابعة",
    nav_reports: "التقارير",
    nav_reports_small: "إحصاءات",
    nav_settings: "الإعدادات",
    nav_settings_small: "تخصيص",

    btn_export: "تصدير بيانات",
    btn_import: "استيراد",
    storage_hint: "يتم الحفظ تلقائيًا في المتصفح (LocalStorage)",

    app_title: "نظام إدارة المشتركين",

    modal_close: "إغلاق",
    renew_title: "تجديد الاشتراك",
    renew_subtitle: "عند التجديد يتم تحديث حالة المشترك تلقائيًا إلى نشط",

    btn_refresh: "تحديث",
    btn_save: "حفظ",
    btn_cancel: "إلغاء",
    confirm_ok: "موافق",
    confirm_cancel: "إلغاء",

    common_error: "خطأ",
    common_info: "معلومة",
    common_done: "تم",
    common_warning: "تنبيه",

    toast_added: "تمت إضافة المشترك بنجاح",
    toast_updated: "تم تحديث بيانات المشترك",
    toast_deleted: "تم حذف المشترك",
    toast_suspended: "تم إيقاف المشترك",
    toast_activated: "تم تفعيل المشترك",
    toast_exported: "تم تصدير النسخة الاحتياطية",
    toast_imported: "تم استيراد البيانات بنجاح",
    toast_import_cancelled: "تم إلغاء الاستيراد",
    toast_import_invalid: "ملف الاستيراد غير صالح",

    confirm_delete_prefix: "هل تريد حذف المشترك: ",
    confirm_delete_suffix: " ؟",
    confirm_import_replace: "هل تريد استبدال البيانات الحالية بالملف المستورد؟\nاضغط موافق للاستبدال، أو إلغاء للرجوع.",

    page_home_title: "الصفحة الرئيسية",
    page_home_subtitle: "مرحبًا بك في نظام إدارة المشتركين. هذا النظام يساعد موظفي الشركة على إدارة اشتراكات العملاء بكل سهولة، من تسجيل مشترك جديد إلى متابعة حالة الخدمة وتاريخ الانتهاء.",
    page_new_title: "تسجيل مشترك جديد",
    page_new_subtitle: "تتيح هذه الصفحة إضافة مشترك جديد إلى النظام مع حفظ جميع بياناته الأساسية لضمان سهولة المتابعة.",
    page_subs_title: "إدارة المشتركين",
    page_subs_subtitle: "تحتوي هذه الصفحة على قائمة بجميع المشتركين المسجلين في النظام، مع إمكانية البحث عن أي مشترك بسهولة.",
    page_expiry_title: "متابعة انتهاء الخدمة",
    page_expiry_subtitle: "يقوم النظام بعرض المشتركين الذين اقترب موعد انتهاء اشتراكهم أو انتهت خدمتهم، مما يساعد الموظف على التواصل معهم لتجديد الاشتراك.",
    page_reports_title: "التقارير",
    page_reports_subtitle: "تعرض هذه الصفحة تقارير عامة تساعد الإدارة على معرفة عدد المشتركين حسب الحالة والفترات.",
    page_settings_title: "الإعدادات",
    page_settings_subtitle: "تسمح هذه الصفحة بتعديل إعدادات النظام مثل أنواع الاشتراكات، مدد الاشتراك، وبيانات الشركة.",

    home_kpi_total: "إجمالي المشتركين",
    home_kpi_total_hint: "عدد كل السجلات",
    home_kpi_active: "نشطون",
    home_kpi_active_hint: "الخدمة فعالة",
    home_kpi_soon: "تنتهي قريبًا",
    home_kpi_soon_hint_prefix: "خلال ",
    home_kpi_soon_hint_suffix: " أيام",
    home_kpi_expired: "منتهية",
    home_kpi_expired_hint: "بحاجة لتجديد",

    home_quick_title: "اختصارات سريعة",
    home_quick_hint: "ابدأ بإضافة مشترك جديد أو تابع المشتركين الذين انتهت خدمتهم.",
    home_quick_add: "إضافة مشترك",
    home_quick_manage: "إدارة المشتركين",
    home_quick_expiry: "انتهاء الخدمة",

    home_footer_text: "نظام إدارة المشتركين يهدف إلى تنظيم العمل، تقليل الأخطاء، وتحسين تجربة العملاء من خلال متابعة دقيقة وسهلة للاشتراكات والخدمات.",

    home_notes_title: "ملاحظات مهمة",
    home_notes_text1: "هذا التطبيق يعمل محليًا داخل المتصفح. لعمل نسخة احتياطية استخدم زر التصدير، ولإرجاعها استخدم الاستيراد.",
    home_notes_text2: "التاريخ والمدة يحددان تاريخ الانتهاء تلقائيًا، ويمكنك التجديد في أي وقت.",

    form_full_name: "اسم المشترك الكامل",
    form_phone: "رقم الهاتف",
    form_address: "العنوان",
    form_subscription_type: "نوع الاشتراك",
    form_speed: "سرعة الإنترنت",
    form_status: "الحالة",
    form_start_date: "تاريخ بدء الخدمة",
    form_duration: "مدة الاشتراك",
    form_end_date: "تاريخ انتهاء الاشتراك (تلقائي)",
    form_notes: "ملاحظات إضافية",

    ph_full_name: "مثال: أحمد محمد",
    ph_phone: "مثال: 05xxxxxxxx",
    ph_address: "الحي / الشارع",
    ph_speed: "مثال: 20 Mbps",
    ph_notes: "أي ملاحظات إضافية",

    unit_month: "شهر",
    duration_add_prefix: "إضافة ",

    form_save_subscriber: "حفظ المشترك",
    form_save_changes: "حفظ التعديلات",
    form_edit_title: "تعديل بيانات المشترك",
    form_edit_subtitle: "قم بتحديث البيانات ثم حفظ",
    form_hint_create: "بعد إدخال البيانات يتم حفظها في النظام وإعطاؤه حالة نشط.",
    form_hint_edit: "سيتم تحديث بيانات المشترك في النظام.",

    val_full_name_required: "اسم المشترك مطلوب",
    val_phone_required: "رقم الهاتف مطلوب",
    val_start_required: "تاريخ بدء الخدمة مطلوب",
    val_end_calc_failed: "تعذر حساب تاريخ الانتهاء",

    subs_search: "بحث",
    subs_search_placeholder: "بحث بالاسم أو الهاتف",
    subs_status_filter: "الحالة",
    subs_type_filter: "نوع الاشتراك",
    subs_all_statuses: "كل الحالات",
    subs_all_types: "كل الأنواع",
    subs_status_active: "نشطة",
    subs_status_expired: "منتهية",
    subs_status_suspended: "موقوفة",
    subs_table_hint: "معلومات تظهر لكل مشترك: الاسم، الهاتف، نوع الاشتراك، الحالة، تاريخ الانتهاء.",

    expiry_soon_title: "تنتهي قريبًا",
    expiry_soon_hint_prefix: "خلال ",
    expiry_soon_hint_suffix: " أيام",
    expiry_expired_title: "منتهية",
    expiry_expired_hint: "تحتاج إلى تجديد",
    expiry_none_soon: "لا يوجد مشتركين تنتهي خدمتهم قريبًا",
    expiry_none_expired: "لا يوجد اشتراكات منتهية",
    expiry_edit_info: "قم بالتعديل من صفحة إدارة المشتركين",

    reports_total: "عدد المشتركين الكلي",
    reports_active: "عدد المشتركين النشطين",
    reports_expired: "عدد الاشتراكات المنتهية",
    reports_suspended: "الموقوفة",
    reports_total_hint: "إجمالي السجلات",
    reports_active_hint: "الخدمة فعالة",
    reports_expired_hint: "بحاجة لتجديد",
    reports_suspended_hint: "إيقاف يدوي",
    reports_new_in_period: "المشتركين الجدد خلال فترة",
    reports_from: "من",
    reports_to: "إلى",
    reports_new_count: "عدد المشتركين الجدد",
    reports_new_count_hint: "حسب تاريخ إنشاء السجل",

    settings_company_name: "اسم الشركة",
    settings_company_desc: "وصف مختصر",
    settings_alert_days: "تنبيه قبل الانتهاء (بالأيام)",
    settings_alert_days_hint: "تستخدم في صفحة انتهاء الخدمة وتحديد تنتهي قريبًا",
    settings_types: "أنواع الاشتراك (كل سطر نوع)",
    settings_durations: "مدد الاشتراك بالأشهر (كل سطر رقم)",
    settings_save: "حفظ الإعدادات",
    settings_reset: "إعادة ضبط",
    settings_reset_confirm: "هل تريد إعادة ضبط الإعدادات إلى القيم الافتراضية؟",
    settings_type_required: "يجب إدخال نوع اشتراك واحد على الأقل",
    settings_duration_required: "يجب إدخال مدة واحدة على الأقل (بالشهور)",
    settings_saved: "تم حفظ الإعدادات",
    settings_reset_done: "تمت إعادة الضبط",

    th_name: "الاسم",
    th_phone: "الهاتف",
    th_type: "نوع الاشتراك",
    th_status: "الحالة",
    th_end: "الانتهاء",
    th_actions: "إجراءات",

    btn_edit: "تعديل",
    btn_renew: "تجديد",
    btn_suspend: "إيقاف",
    btn_activate: "تفعيل",
    btn_delete: "حذف",

    status_active: "نشط",
    status_expired: "منتهية",
    status_suspended: "موقوفة",
    status_unknown: "غير معروف"
  },
  fr: {
    lang_code: "fr",
    dir: "ltr",
    btn_lang: "AR",

    nav_home: "Accueil",
    nav_home_small: "Tableau",
    nav_new: "Nouvel abonné",
    nav_new_small: "Ajouter",
    nav_subs: "Abonnés",
    nav_subs_small: "Recherche",
    nav_expiry: "Expiration",
    nav_expiry_small: "Suivi",
    nav_reports: "Rapports",
    nav_reports_small: "Statistiques",
    nav_settings: "Paramètres",
    nav_settings_small: "Config",

    btn_export: "Exporter",
    btn_import: "Importer",
    storage_hint: "Sauvegarde automatique dans le navigateur (LocalStorage)",

    app_title: "Gestion des abonnés",

    modal_close: "Fermer",
    renew_title: "Renouvellement",
    renew_subtitle: "Lors du renouvellement, le statut est remis à Actif automatiquement",

    btn_refresh: "Actualiser",
    btn_save: "Enregistrer",
    btn_cancel: "Annuler",
    confirm_ok: "OK",
    confirm_cancel: "Annuler",

    common_error: "Erreur",
    common_info: "Info",
    common_done: "OK",
    common_warning: "Alerte",

    toast_added: "Abonné ajouté avec succès",
    toast_updated: "Abonné mis à jour",
    toast_deleted: "Abonné supprimé",
    toast_suspended: "Abonné suspendu",
    toast_activated: "Abonné activé",
    toast_exported: "Sauvegarde exportée",
    toast_imported: "Données importées avec succès",
    toast_import_cancelled: "Import annulé",
    toast_import_invalid: "Fichier d'import invalide",

    confirm_delete_prefix: "Supprimer l'abonné : ",
    confirm_delete_suffix: " ?",
    confirm_import_replace: "Remplacer les données actuelles par le fichier importé ?\nOK pour remplacer, Annuler pour revenir.",

    page_home_title: "Accueil",
    page_home_subtitle: "Bienvenue dans le système de gestion des abonnés. Il permet d'enregistrer les abonnés, suivre l'état du service et la date d'expiration.",
    page_new_title: "Enregistrer un abonné",
    page_new_subtitle: "Ajoutez un nouvel abonné et conservez ses informations pour un suivi facile.",
    page_subs_title: "Gestion des abonnés",
    page_subs_subtitle: "Liste de tous les abonnés avec recherche et actions.",
    page_expiry_title: "Suivi des expirations",
    page_expiry_subtitle: "Affiche les abonnés proches de l'expiration ou déjà expirés pour faciliter le renouvellement.",
    page_reports_title: "Rapports",
    page_reports_subtitle: "Statistiques générales sur les abonnés.",
    page_settings_title: "Paramètres",
    page_settings_subtitle: "Configurer les types d'abonnement, durées et informations de l'entreprise.",

    home_kpi_total: "Total abonnés",
    home_kpi_total_hint: "Nombre d'enregistrements",
    home_kpi_active: "Actifs",
    home_kpi_active_hint: "Service actif",
    home_kpi_soon: "Bientôt expirés",
    home_kpi_soon_hint_prefix: "Dans ",
    home_kpi_soon_hint_suffix: " jours",
    home_kpi_expired: "Expirés",
    home_kpi_expired_hint: "À renouveler",

    home_quick_title: "Raccourcis",
    home_quick_hint: "Ajoutez un nouvel abonné ou suivez les abonnements expirés.",
    home_quick_add: "Ajouter un abonné",
    home_quick_manage: "Gérer les abonnés",
    home_quick_expiry: "Expirations",

    home_footer_text: "Le système de gestion des abonnés aide à organiser le travail, réduire les erreurs et améliorer la qualité du service grâce à un suivi simple et précis.",

    home_notes_title: "Notes",
    home_notes_text1: "Cette application fonctionne localement dans le navigateur. Utilisez Exporter pour une sauvegarde, et Importer pour la restaurer.",
    home_notes_text2: "La date et la durée calculent automatiquement l'expiration, et vous pouvez renouveler à tout moment.",

    form_full_name: "Nom complet",
    form_phone: "Téléphone",
    form_address: "Adresse",
    form_subscription_type: "Type d'abonnement",
    form_speed: "Débit Internet",
    form_status: "Statut",
    form_start_date: "Début du service",
    form_duration: "Durée",
    form_end_date: "Expiration (auto)",
    form_notes: "Notes",

    ph_full_name: "Ex: Ahmed Mohamed",
    ph_phone: "Ex: 05xxxxxxxx",
    ph_address: "Quartier / Rue",
    ph_speed: "Ex: 20 Mbps",
    ph_notes: "Notes supplémentaires",

    unit_month: "mois",
    duration_add_prefix: "Ajouter ",

    form_save_subscriber: "Enregistrer",
    form_save_changes: "Enregistrer",
    form_edit_title: "Modifier l'abonné",
    form_edit_subtitle: "Mettez à jour puis enregistrez",
    form_hint_create: "Après saisie, l'abonné est enregistré avec le statut Actif.",
    form_hint_edit: "Les informations de l'abonné seront mises à jour.",

    val_full_name_required: "Le nom est obligatoire",
    val_phone_required: "Le téléphone est obligatoire",
    val_start_required: "La date de début est obligatoire",
    val_end_calc_failed: "Impossible de calculer l'expiration",

    subs_search: "Recherche",
    subs_search_placeholder: "Rechercher par nom ou téléphone",
    subs_status_filter: "Statut",
    subs_type_filter: "Type",
    subs_all_statuses: "Tous",
    subs_all_types: "Tous",
    subs_status_active: "Actifs",
    subs_status_expired: "Expirés",
    subs_status_suspended: "Suspendus",
    subs_table_hint: "Infos affichées: nom, téléphone, type, statut, expiration.",

    expiry_soon_title: "Bientôt expirés",
    expiry_soon_hint_prefix: "Dans ",
    expiry_soon_hint_suffix: " jours",
    expiry_expired_title: "Expirés",
    expiry_expired_hint: "À renouveler",
    expiry_none_soon: "Aucun abonnement proche de l'expiration",
    expiry_none_expired: "Aucun abonnement expiré",
    expiry_edit_info: "Modifiez depuis la page Abonnés",

    reports_total: "Total abonnés",
    reports_active: "Abonnés actifs",
    reports_expired: "Abonnements expirés",
    reports_suspended: "Suspendus",
    reports_total_hint: "Total des enregistrements",
    reports_active_hint: "Service actif",
    reports_expired_hint: "À renouveler",
    reports_suspended_hint: "Suspension manuelle",
    reports_new_in_period: "Nouveaux abonnés (période)",
    reports_from: "Du",
    reports_to: "Au",
    reports_new_count: "Nouveaux abonnés",
    reports_new_count_hint: "Basé sur la date de création",

    settings_company_name: "Nom de l'entreprise",
    settings_company_desc: "Description",
    settings_alert_days: "Alerte avant expiration (jours)",
    settings_alert_days_hint: "Utilisé pour 'bientôt expirés'",
    settings_types: "Types d'abonnement (1 par ligne)",
    settings_durations: "Durées en mois (1 par ligne)",
    settings_save: "Enregistrer",
    settings_reset: "Réinitialiser",
    settings_reset_confirm: "Réinitialiser les paramètres par défaut ?",
    settings_type_required: "Entrez au moins un type d'abonnement",
    settings_duration_required: "Entrez au moins une durée (mois)",
    settings_saved: "Paramètres enregistrés",
    settings_reset_done: "Réinitialisation effectuée",

    th_name: "Nom",
    th_phone: "Téléphone",
    th_type: "Type",
    th_status: "Statut",
    th_end: "Expiration",
    th_actions: "Actions",

    btn_edit: "Modifier",
    btn_renew: "Renouveler",
    btn_suspend: "Suspendre",
    btn_activate: "Activer",
    btn_delete: "Supprimer",

    status_active: "Actif",
    status_expired: "Expiré",
    status_suspended: "Suspendu",
    status_unknown: "Inconnu"
  }
};

const getLang = () => {
  const raw = localStorage.getItem(LANG_KEY);
  const v = (raw || "fr").toLowerCase();
  return v === "ar" ? "ar" : "fr";
};

let currentLang = getLang();
const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) ? I18N[currentLang][key] : (I18N.ar[key] || key);

const defaultState = () => ({
  settings: {
    companyName: "شركة الإنترنت",
    companySubtitle: "إدارة المشتركين",
    alertDays: 7,
    subscriptionTypes: ["منزلي", "تجاري", "غيره"],
    durationsMonths: [1, 3, 6, 12]
  },
  subscribers: [],
  renewals: []
});

const uid = () => "id_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16);

const todayISO = () => {
  const d = new Date();
  const tz = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return tz.toISOString().slice(0,10);
};

const parseISO = (iso) => {
  if (!iso) return null;
  const [y,m,dd] = iso.split("-").map(Number);
  if (!y || !m || !dd) return null;
  const dt = new Date(Date.UTC(y, m-1, dd, 0, 0, 0));
  return dt;
};

const formatISO = (dt) => {
  const z = new Date(dt.getTime());
  const iso = new Date(z.getTime() - z.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  return iso;
};

const addMonths = (isoStart, months) => {
  const dt = parseISO(isoStart);
  if (!dt) return "";
  const y = dt.getUTCFullYear();
  const m = dt.getUTCMonth();
  const d = dt.getUTCDate();
  const target = new Date(Date.UTC(y, m + Number(months || 0), 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(d, lastDay));
  return formatISO(target);
};

const daysBetween = (aIso, bIso) => {
  const a = parseISO(aIso);
  const b = parseISO(bIso);
  if (!a || !b) return null;
  const ms = b.getTime() - a.getTime();
  return Math.floor(ms / 86400000);
};

const clampInt = (v, def = 0) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return def;
  return Math.trunc(n);
};

const load = () => {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) return defaultState();
  try {
    const parsed = JSON.parse(raw);
    const base = defaultState();
    const merged = {
      settings: { ...base.settings, ...(parsed.settings || {}) },
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      renewals: Array.isArray(parsed.renewals) ? parsed.renewals : []
    };
    if (!Array.isArray(merged.settings.subscriptionTypes) || merged.settings.subscriptionTypes.length === 0) {
      merged.settings.subscriptionTypes = base.settings.subscriptionTypes;
    }
    if (!Array.isArray(merged.settings.durationsMonths) || merged.settings.durationsMonths.length === 0) {
      merged.settings.durationsMonths = base.settings.durationsMonths;
    }
    merged.settings.alertDays = clampInt(merged.settings.alertDays, base.settings.alertDays);
    return merged;
  } catch {
    return defaultState();
  }
};

const save = () => {
  localStorage.setItem(DB_KEY, JSON.stringify(state));
};

const toastEl = document.getElementById("toast");
const showToast = (title, msg, kind = "info") => {
  const item = document.createElement("div");
  item.className = "item";
  const badge = document.createElement("div");
  badge.className = "pill";
  badge.style.borderColor = "rgba(255,255,255,.18)";
  badge.style.background = "rgba(255,255,255,.06)";
  if (kind === "good") badge.style.background = "rgba(34,197,94,.16)";
  if (kind === "bad") badge.style.background = "rgba(239,68,68,.14)";
  if (kind === "warn") badge.style.background = "rgba(245,158,11,.12)";
  badge.textContent = title;

  const t = document.createElement("div");
  t.className = "t";
  const b = document.createElement("div");
  b.style.fontWeight = "700";
  b.style.fontSize = "13px";
  b.textContent = title;
  const p = document.createElement("div");
  p.style.color = "var(--muted)";
  p.style.fontSize = "12px";
  p.textContent = msg;
  t.appendChild(b);
  t.appendChild(p);

  const x = document.createElement("div");
  x.className = "x";
  x.textContent = "✕";
  x.onclick = () => item.remove();

  item.appendChild(t);
  item.appendChild(x);

  toastEl.appendChild(item);
  setTimeout(() => { if (item.isConnected) item.remove(); }, 4500);
};

const getDerivedStatus = (sub) => {
  if (!sub) return "unknown";
  if (sub.status === "suspended") return "suspended";
  const end = sub.endDate || "";
  if (!end) return "active";
  const diff = daysBetween(todayISO(), end);
  if (diff !== null && diff < 0) return "expired";
  return "active";
};

const normalizeSubscriber = (sub) => {
  const s = { ...sub };
  if (!s.id) s.id = uid();
  if (!s.createdAt) s.createdAt = new Date().toISOString();
  s.updatedAt = new Date().toISOString();
  s.durationMonths = clampInt(s.durationMonths, 1);
  if (!s.startDate) s.startDate = todayISO();
  if (!s.endDate) s.endDate = addMonths(s.startDate, s.durationMonths);
  if (!s.status) s.status = "active";
  return s;
};

const state = load();

const companyTitle = document.getElementById("companyTitle");
const companySubtitle = document.getElementById("companySubtitle");
const btnLang = document.getElementById("btnLang");
const btnExport = document.getElementById("btnExport");
const btnImport = document.getElementById("btnImport");
const storageHint = document.getElementById("storageHint");

const applyBrand = () => {
  companyTitle.textContent = t("app_title");
  companySubtitle.textContent = state.settings.companyName || "شركة الإنترنت";
};

const applyLanguageToStaticUI = () => {
  const meta = I18N[currentLang] || I18N.ar;
  document.documentElement.lang = meta.lang_code;
  document.documentElement.dir = meta.dir;
  if (btnLang) btnLang.textContent = meta.btn_lang;
  if (btnExport) btnExport.textContent = t("btn_export");
  if (btnImport) btnImport.textContent = t("btn_import");
  if (storageHint) storageHint.textContent = t("storage_hint");

  // Sidebar nav
  const setNav = (route, labelKey, smallKey) => {
    const a = nav.querySelector(`a[data-route="${route}"]`);
    if (!a) return;
    const navLabel = a.querySelector(".nav-label");
    const s = navLabel ? navLabel.querySelector("span") : a.querySelector("span");
    const sm = a.querySelector("small");
    if (s) s.textContent = t(labelKey);
    if (sm) sm.textContent = t(smallKey);
  };
  setNav("/", "nav_home", "nav_home_small");
  setNav("/new", "nav_new", "nav_new_small");
  setNav("/subs", "nav_subs", "nav_subs_small");
  setNav("/expiry", "nav_expiry", "nav_expiry_small");
  setNav("/reports", "nav_reports", "nav_reports_small");
  setNav("/settings", "nav_settings", "nav_settings_small");

  // Modal close
  if (modalClose) modalClose.textContent = t("modal_close");
};

const toggleLanguage = (e) => {
  if (e && typeof e.preventDefault === "function") e.preventDefault();
  if (e && typeof e.stopPropagation === "function") e.stopPropagation();
  currentLang = currentLang === "ar" ? "fr" : "ar";
  localStorage.setItem(LANG_KEY, currentLang);
  applyLanguageToStaticUI();
  render();
};

const nav = document.getElementById("nav");
const view = document.getElementById("view");

const setActiveNav = (route) => {
  [...nav.querySelectorAll("a[data-route]")].forEach(a => {
    a.classList.toggle("active", a.getAttribute("data-route") === route);
  });
};

const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalBody = document.getElementById("modalBody");

const openModal = ({ title, subtitle, body }) => {
  modalTitle.textContent = title || "";
  modalSubtitle.textContent = subtitle || "";
  modalBody.innerHTML = "";
  modalBody.appendChild(body);
  modalBackdrop.style.display = "flex";
};

const closeModal = () => {
  modalBackdrop.style.display = "none";
  modalBody.innerHTML = "";
};

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v]) => {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v);
  });
  for (const ch of children) {
    if (typeof ch === "string") node.appendChild(document.createTextNode(ch));
    else if (ch) node.appendChild(ch);
  }
  return node;
};

const sectionTopbar = (title, subtitle, right = []) => {
  const left = el("div", {}, [
    el("h2", {}, [title]),
    el("p", {}, [subtitle || ""]) 
  ]);
  const actions = el("div", { class: "actions" }, right);
  return el("div", { class: "topbar" }, [left, actions]);
};

const statusPill = (sub) => {
  const s = getDerivedStatus(sub);
  const map = {
    active: { text: t("status_active"), cls: "active" },
    expired: { text: t("status_expired"), cls: "expired" },
    suspended: { text: t("status_suspended"), cls: "suspended" }
  };
  const m = map[s] || { text: t("status_unknown"), cls: "" };
  return el("span", { class: "pill " + m.cls }, [m.text]);
};

const computeKpis = () => {
  const all = state.subscribers.map(s => ({...s, derived: getDerivedStatus(s)}));
  const total = all.length;
  const active = all.filter(s => s.derived === "active").length;
  const expired = all.filter(s => s.derived === "expired").length;
  const suspended = all.filter(s => s.derived === "suspended").length;
  const soon = all.filter(s => {
    if (s.derived !== "active") return false;
    const d = daysBetween(todayISO(), s.endDate);
    return d !== null && d >= 0 && d <= clampInt(state.settings.alertDays, 7);
  }).length;
  return { total, active, expired, suspended, soon };
};

const renderHome = () => {
  const k = computeKpis();
  const root = el("div", {}, [
    sectionTopbar(
      t("page_home_title"),
      t("page_home_subtitle")
    ),
    el("div", { class: "grid" }, [
      el("div", { class: "card kpi span-3" }, [
        el("div", { class: "label" }, [t("home_kpi_total")]),
        el("div", { class: "value" }, [String(k.total)]),
        el("div", { class: "hint" }, [t("home_kpi_total_hint")])
      ]),
      el("div", { class: "card kpi span-3" }, [
        el("div", { class: "label" }, [t("home_kpi_active")]),
        el("div", { class: "value" }, [String(k.active)]),
        el("div", { class: "hint" }, [t("home_kpi_active_hint")])
      ]),
      el("div", { class: "card kpi span-3" }, [
        el("div", { class: "label" }, [t("home_kpi_soon")]),
        el("div", { class: "value" }, [String(k.soon)]),
        el("div", { class: "hint" }, [t("home_kpi_soon_hint_prefix") + clampInt(state.settings.alertDays, 7) + t("home_kpi_soon_hint_suffix")])
      ]),
      el("div", { class: "card kpi span-3" }, [
        el("div", { class: "label" }, [t("home_kpi_expired")]),
        el("div", { class: "value" }, [String(k.expired)]),
        el("div", { class: "hint" }, [t("home_kpi_expired_hint")])
      ]),
      el("div", { class: "card span-8" }, [
        el("div", { class: "row" }, [
          el("div", {}, [
            el("h3", { style: "margin:0 0 6px;font-size:15px" }, [t("home_quick_title")]),
            el("div", { class: "hint" }, [t("home_quick_hint")])
          ]),
          el("div", { class: "actions", style: "justify-content:flex-start" }, [
            el("a", { href: "#/new", class: "btn primary" }, [t("home_quick_add")]),
            el("a", { href: "#/subs", class: "btn" }, [t("home_quick_manage")]),
            el("a", { href: "#/expiry", class: "btn" }, [t("home_quick_expiry")])
          ])
        ]),
        el("div", { class: "divider" }),
        el("div", { class: "hint" }, [t("home_footer_text")])
      ]),
      el("div", { class: "card span-4" }, [
        el("h3", { style: "margin:0 0 6px;font-size:15px" }, [t("home_notes_title")]),
        el("div", { class: "hint" }, [
          t("home_notes_text1")
        ]),
        el("div", { class: "divider" }),
        el("div", { class: "hint" }, [
          t("home_notes_text2")
        ])
      ])
    ])
  ]);
  return root;
};

const subscriberForm = ({ mode, initial, onSubmit, submitLabel }) => {
  const sub = initial || {};
  const form = el("form", {}, []);

  const fullName = el("input", { type: "text", value: sub.fullName || "", placeholder: t("ph_full_name") });
  const phone = el("input", { type: "tel", value: sub.phone || "", placeholder: t("ph_phone") });
  const address = el("input", { type: "text", value: sub.address || "", placeholder: t("ph_address") });

  const subscriptionType = el("select", {}, []);
  state.settings.subscriptionTypes.forEach(t => {
    const opt = el("option", { value: t }, [t]);
    if ((sub.subscriptionType || "") === t) opt.selected = true;
    subscriptionType.appendChild(opt);
  });

  const internetSpeed = el("input", { type: "text", value: sub.internetSpeed || "", placeholder: t("ph_speed") });
  const startDate = el("input", { type: "date", value: sub.startDate || todayISO() });

  const durationMonths = el("select", {}, []);
  state.settings.durationsMonths.forEach(m => {
    const opt = el("option", { value: String(m) }, [String(m) + " " + t("unit_month")]);
    if (String(sub.durationMonths || "") === String(m)) opt.selected = true;
    durationMonths.appendChild(opt);
  });

  const notes = el("textarea", { placeholder: t("ph_notes") }, [sub.notes || ""]);

  const computedEnd = el("input", { type: "date", value: sub.endDate || addMonths(startDate.value, durationMonths.value), readonly: "true" });

  const recomputeEnd = () => {
    computedEnd.value = addMonths(startDate.value, durationMonths.value);
  };
  startDate.addEventListener("change", recomputeEnd);
  durationMonths.addEventListener("change", recomputeEnd);

  const statusSelect = el("select", {}, [
    el("option", { value: "active" }, [t("status_active")]),
    el("option", { value: "suspended" }, [t("status_suspended")])
  ]);
  if (sub.status === "suspended") statusSelect.value = "suspended";
  else statusSelect.value = "active";

  form.appendChild(el("div", { class: "grid" }, [
    el("div", { class: "card span-12" }, [
      el("div", { class: "row" }, [
        el("div", { class: "field" }, [el("label", {}, [t("form_full_name")]) , fullName]),
        el("div", { class: "field" }, [el("label", {}, [t("form_phone")]) , phone])
      ]),
      el("div", { class: "row" }, [
        el("div", { class: "field" }, [el("label", {}, [t("form_address")]) , address]),
        el("div", { class: "field" }, [el("label", {}, [t("form_subscription_type")]) , subscriptionType])
      ]),
      el("div", { class: "row" }, [
        el("div", { class: "field" }, [el("label", {}, [t("form_speed")]) , internetSpeed]),
        el("div", { class: "field" }, [el("label", {}, [t("form_status")]) , statusSelect])
      ]),
      el("div", { class: "row" }, [
        el("div", { class: "field" }, [el("label", {}, [t("form_start_date")]) , startDate]),
        el("div", { class: "field" }, [el("label", {}, [t("form_duration")]) , durationMonths])
      ]),
      el("div", { class: "row" }, [
        el("div", { class: "field" }, [el("label", {}, [t("form_end_date")]) , computedEnd]),
        el("div", { class: "field" }, [el("label", {}, [t("form_notes")]) , notes])
      ]),
      el("div", { class: "actions" }, [
        el("button", { class: "btn primary", type: "submit" }, [submitLabel || t("btn_save")]),
        el("span", { class: "hint" }, [mode === "create" ? t("form_hint_create") : t("form_hint_edit")])
      ])
    ])
  ]));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const payload = {
      ...sub,
      fullName: (fullName.value || "").trim(),
      phone: (phone.value || "").trim(),
      address: (address.value || "").trim(),
      subscriptionType: subscriptionType.value,
      internetSpeed: (internetSpeed.value || "").trim(),
      startDate: startDate.value,
      durationMonths: clampInt(durationMonths.value, 1),
      endDate: computedEnd.value,
      notes: (notes.value || "").trim(),
      status: statusSelect.value
    };

    if (!payload.fullName) {
      showToast(t("common_warning"), t("val_full_name_required"), "warn");
      return;
    }
    if (!payload.phone) {
      showToast(t("common_warning"), t("val_phone_required"), "warn");
      return;
    }
    if (!payload.startDate) {
      showToast(t("common_warning"), t("val_start_required"), "warn");
      return;
    }
    if (!payload.endDate) {
      showToast(t("common_warning"), t("val_end_calc_failed"), "warn");
      return;
    }

    onSubmit(payload);
  });

  return form;
};

const renderNewSubscriber = () => {
  const root = el("div", {}, [
    sectionTopbar(t("page_new_title"), t("page_new_subtitle")),
    subscriberForm({
      mode: "create",
      initial: {
        subscriptionType: state.settings.subscriptionTypes[0] || "منزلي",
        durationMonths: state.settings.durationsMonths[0] || 1,
        startDate: todayISO(),
        status: "active"
      },
      submitLabel: t("form_save_subscriber"),
      onSubmit: (payload) => {
        const s = normalizeSubscriber(payload);
        state.subscribers.unshift(s);
        save();
        showToast(t("common_done"), t("toast_added"), "good");
        location.hash = "#/subs";
      }
    })
  ]);
  return root;
};

const createSubscribersTable = ({ list, onEdit, onRenew, onToggleSuspend, onDelete }) => {
  const table = el("table", {}, []);
  const thead = el("thead", {}, [
    el("tr", {}, [
      el("th", {}, [t("th_name")]),
      el("th", {}, [t("th_phone")]),
      el("th", {}, [t("th_type")]),
      el("th", {}, [t("th_status")]),
      el("th", {}, [t("th_end")]),
      el("th", {}, [t("th_actions")])
    ])
  ]);

  const tbody = el("tbody", {}, []);
  list.forEach(s => {
    const tr = el("tr", {}, [
      el("td", {}, [s.fullName || ""]),
      el("td", {}, [s.phone || ""]),
      el("td", {}, [s.subscriptionType || ""]),
      el("td", {}, [statusPill(s)]),
      el("td", {}, [s.endDate || ""]),
      el("td", {}, [
        el("div", { class: "actions" }, [
          el("button", { class: "btn", type: "button", onclick: () => onEdit(s.id) }, [t("btn_edit")]),
          el("button", { class: "btn good", type: "button", onclick: () => onRenew(s.id) }, [t("btn_renew")]),
          el("button", { class: "btn", type: "button", onclick: () => onToggleSuspend(s.id) }, [getDerivedStatus(s) === "suspended" ? t("btn_activate") : t("btn_suspend")]),
          el("button", { class: "btn danger", type: "button", onclick: () => onDelete(s.id) }, [t("btn_delete")])
        ])
      ])
    ]);
    tbody.appendChild(tr);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  return el("div", { class: "table-wrap" }, [table]);
};

const findSubscriber = (id) => state.subscribers.find(s => s.id === id);

const openRenewModal = (subscriberId) => {
  const s = findSubscriber(subscriberId);
  if (!s) {
    showToast(t("common_error"), "", "bad");
    return;
  }

  const body = el("div", {}, []);
  const addMonthsInput = el("select", {}, []);
  state.settings.durationsMonths.forEach(m => {
    addMonthsInput.appendChild(el("option", { value: String(m) }, [t("duration_add_prefix") + m + " " + t("unit_month")]));
  });

  const baseDateMode = el("select", {}, [
    el("option", { value: "fromEnd" }, ["اعتمادًا على تاريخ الانتهاء الحالي"]),
    el("option", { value: "fromToday" }, ["اعتمادًا على تاريخ اليوم"])
  ]);

  const newEndPreview = el("input", { type: "date", value: s.endDate || todayISO(), readonly: "true" });

  const recompute = () => {
    const m = clampInt(addMonthsInput.value, 1);
    const base = baseDateMode.value === "fromToday" ? todayISO() : (s.endDate || todayISO());
    newEndPreview.value = addMonths(base, m);
  };

  addMonthsInput.addEventListener("change", recompute);
  baseDateMode.addEventListener("change", recompute);
  recompute();

  const note = el("textarea", { placeholder: "ملاحظة عن التجديد (اختياري)" }, [""]);

  const submit = el("button", { class: "btn good", type: "button" }, ["تنفيذ التجديد"]);
  submit.addEventListener("click", () => {
    const m = clampInt(addMonthsInput.value, 1);
    const base = baseDateMode.value === "fromToday" ? todayISO() : (s.endDate || todayISO());
    const newEnd = addMonths(base, m);

    s.endDate = newEnd;
    s.status = "active";
    s.updatedAt = new Date().toISOString();

    state.renewals.unshift({
      id: uid(),
      subscriberId: s.id,
      renewalDate: todayISO(),
      addedMonths: m,
      newEndDate: newEnd,
      note: (note.value || "").trim()
    });

    save();
    showToast(t("common_done"), t("renew_subtitle"), "good");
    closeModal();
    render();
  });

  body.appendChild(el("div", { class: "card" }, [
    el("div", { class: "row" }, [
      el("div", {}, [
        el("div", { class: "hint" }, ["المشترك"]),
        el("div", { style: "font-weight:700" }, [s.fullName || ""]),
        el("div", { class: "muted", style: "font-size:12px" }, [s.phone || ""]) 
      ]),
      el("div", {}, [
        el("div", { class: "hint" }, ["تاريخ الانتهاء الحالي"]),
        el("div", { style: "font-weight:700" }, [s.endDate || "-"])
      ])
    ]),
    el("div", { class: "divider" }),
    el("div", { class: "row" }, [
      el("div", { class: "field" }, [el("label", {}, ["المدة"]) , addMonthsInput]),
      el("div", { class: "field" }, [el("label", {}, ["طريقة الحساب"]) , baseDateMode])
    ]),
    el("div", { class: "row" }, [
      el("div", { class: "field" }, [el("label", {}, ["تاريخ الانتهاء الجديد (معاينة)"]) , newEndPreview]),
      el("div", { class: "field" }, [el("label", {}, ["ملاحظة"]) , note])
    ]),
    el("div", { class: "actions" }, [submit])
  ]));

  openModal({
    title: t("renew_title"),
    subtitle: t("renew_subtitle"),
    body
  });
};

const renderSubscribers = () => {
  const filtersCard = el("div", { class: "card" }, []);

  const q = el("input", { type: "text", placeholder: t("subs_search_placeholder") });
  const statusFilter = el("select", {}, [
    el("option", { value: "all" }, [t("subs_all_statuses")]),
    el("option", { value: "active" }, [t("subs_status_active")]),
    el("option", { value: "expired" }, [t("subs_status_expired")]),
    el("option", { value: "suspended" }, [t("subs_status_suspended")])
  ]);

  const typeFilter = el("select", {}, [el("option", { value: "all" }, [t("subs_all_types")]) ]);
  state.settings.subscriptionTypes.forEach(t => typeFilter.appendChild(el("option", { value: t }, [t])));

  const refreshBtn = el("button", { class: "btn", type: "button" }, [t("btn_refresh")]);

  const tableSlot = el("div", {}, []);

  const apply = () => {
    const query = (q.value || "").trim().toLowerCase();
    const st = statusFilter.value;
    const tp = typeFilter.value;

    const list = state.subscribers
      .map(s => ({...s, derived: getDerivedStatus(s)}))
      .filter(s => {
        if (query) {
          const hay = (s.fullName || "") + " " + (s.phone || "");
          if (!hay.toLowerCase().includes(query)) return false;
        }
        if (tp !== "all" && (s.subscriptionType || "") !== tp) return false;
        if (st !== "all" && s.derived !== st) return false;
        return true;
      })
      .sort((a,b) => ((a.fullName||"").localeCompare(b.fullName||"")));

    tableSlot.innerHTML = "";
    tableSlot.appendChild(createSubscribersTable({
      list,
      onEdit: (id) => {
        const s = findSubscriber(id);
        if (!s) return;
        openModal({
          title: "تعديل بيانات المشترك",
          subtitle: "قم بتحديث البيانات ثم حفظ",
          body: subscriberForm({
            mode: "edit",
            initial: s,
            submitLabel: "حفظ التعديلات",
            onSubmit: (payload) => {
              const idx = state.subscribers.findIndex(x => x.id === id);
              if (idx === -1) return;
              const updated = normalizeSubscriber({ ...state.subscribers[idx], ...payload, id });
              state.subscribers[idx] = updated;
              save();
              showToast("تم", "تم تحديث بيانات المشترك", "good");
              closeModal();
              applyBrand();
              apply();
            }
          })
        });
      },
      onRenew: (id) => openRenewModal(id),
      onToggleSuspend: (id) => {
        const s = findSubscriber(id);
        if (!s) return;
        const derived = getDerivedStatus(s);
        if (derived === "suspended") s.status = "active";
        else s.status = "suspended";
        s.updatedAt = new Date().toISOString();
        save();
        showToast("تم", derived === "suspended" ? "تم تفعيل المشترك" : "تم إيقاف المشترك", "good");
        apply();
      },
      onDelete: (id) => {
        const s = findSubscriber(id);
        if (!s) return;
        const ok = confirm("هل تريد حذف المشترك: " + (s.fullName || "") + " ؟");
        if (!ok) return;
        state.subscribers = state.subscribers.filter(x => x.id !== id);
        save();
        showToast("تم", "تم حذف المشترك", "good");
        apply();
      }
    }));
  };

  refreshBtn.addEventListener("click", apply);
  q.addEventListener("input", () => apply());
  statusFilter.addEventListener("change", apply);
  typeFilter.addEventListener("change", apply);

  filtersCard.appendChild(el("div", { class: "row" }, [
    el("div", { class: "field" }, [el("label", {}, [t("subs_search")]) , q]),
    el("div", { class: "field" }, [el("label", {}, [t("subs_status_filter")]) , statusFilter])
  ]));
  filtersCard.appendChild(el("div", { class: "row" }, [
    el("div", { class: "field" }, [el("label", {}, [t("subs_type_filter")]) , typeFilter]),
    el("div", { class: "field" }, [el("label", {}, [" "]) , refreshBtn])
  ]));

  const root = el("div", {}, [
    sectionTopbar(
      t("page_subs_title"),
      t("page_subs_subtitle"),
      [
        el("a", { href: "#/new", class: "btn primary" }, [t("home_quick_add")])
      ]
    ),
    el("div", { class: "grid" }, [
      el("div", { class: "span-12" }, [filtersCard])
    ]),
    el("div", { style: "height:12px" }),
    el("div", { class: "card" }, [
      el("div", { class: "hint" }, [t("subs_table_hint")]),
      el("div", { style: "height:10px" }),
      el("div", { id: "subsTableSlot" }, [])
    ])
  ]);

  const slot = root.querySelector("#subsTableSlot");
  const applyIntoSlot = () => {
    const query = (q.value || "").trim().toLowerCase();
    const st = statusFilter.value;
    const tp = typeFilter.value;

    const list = state.subscribers
      .map(s => ({...s, derived: getDerivedStatus(s)}))
      .filter(s => {
        if (query) {
          const hay = (s.fullName || "") + " " + (s.phone || "");
          if (!hay.toLowerCase().includes(query)) return false;
        }
        if (tp !== "all" && (s.subscriptionType || "") !== tp) return false;
        if (st !== "all" && s.derived !== st) return false;
        return true;
      })
      .sort((a,b) => ((a.fullName||"").localeCompare(b.fullName||"")));

    slot.innerHTML = "";
    slot.appendChild(createSubscribersTable({
      list,
      onEdit: (id) => {
        const s = findSubscriber(id);
        if (!s) return;
        openModal({
          title: "تعديل بيانات المشترك",
          subtitle: "قم بتحديث البيانات ثم حفظ",
          body: subscriberForm({
            mode: "edit",
            initial: s,
            submitLabel: "حفظ التعديلات",
            onSubmit: (payload) => {
              const idx = state.subscribers.findIndex(x => x.id === id);
              if (idx === -1) return;
              const updated = normalizeSubscriber({ ...state.subscribers[idx], ...payload, id });
              state.subscribers[idx] = updated;
              save();
              showToast(t("common_done"), t("toast_updated"), "good");
              closeModal();
              applyBrand();
              applyIntoSlot();
            }
          })
        });
      },
      onRenew: (id) => openRenewModal(id),
      onToggleSuspend: (id) => {
        const s = findSubscriber(id);
        if (!s) return;
        const derived = getDerivedStatus(s);
        if (derived === "suspended") s.status = "active";
        else s.status = "suspended";
        s.updatedAt = new Date().toISOString();
        save();
        showToast(t("common_done"), derived === "suspended" ? t("toast_activated") : t("toast_suspended"), "good");
        applyIntoSlot();
      },
      onDelete: (id) => {
        const s = findSubscriber(id);
        if (!s) return;
        const ok = confirm(t("confirm_delete_prefix") + (s.fullName || "") + t("confirm_delete_suffix"));
        if (!ok) return;
        state.subscribers = state.subscribers.filter(x => x.id !== id);
        save();
        showToast(t("common_done"), t("toast_deleted"), "good");
        applyIntoSlot();
      }
    }));
  };

  refreshBtn.onclick = applyIntoSlot;
  q.oninput = applyIntoSlot;
  statusFilter.onchange = applyIntoSlot;
  typeFilter.onchange = applyIntoSlot;

  applyIntoSlot();
  return root;
};

const renderExpiry = () => {
  const alertDays = clampInt(state.settings.alertDays, 7);
  const list = state.subscribers
    .map(s => ({...s, derived: getDerivedStatus(s)}))
    .filter(s => s.derived !== "suspended")
    .map(s => ({
      ...s,
      daysLeft: daysBetween(todayISO(), s.endDate)
    }))
    .filter(s => s.daysLeft !== null)
    .sort((a,b) => a.daysLeft - b.daysLeft);

  const soon = list.filter(s => s.daysLeft >= 0 && s.daysLeft <= alertDays);
  const expired = list.filter(s => s.daysLeft < 0);

  const mkTable = (items) => {
    return createSubscribersTable({
      list: items,
      onEdit: () => {
        location.hash = "#/subs";
        showToast("معلومة", "قم بالتعديل من صفحة إدارة المشتركين", "info");
      },
      onRenew: (id) => openRenewModal(id),
      onToggleSuspend: (id) => {
        const s = findSubscriber(id);
        if (!s) return;
        const derived = getDerivedStatus(s);
        if (derived === "suspended") s.status = "active";
        else s.status = "suspended";
        save();
        showToast("تم", derived === "suspended" ? "تم تفعيل المشترك" : "تم إيقاف المشترك", "good");
        render();
      },
      onDelete: (id) => {
        const s = findSubscriber(id);
        if (!s) return;
        const ok = confirm("هل تريد حذف المشترك: " + (s.fullName || "") + " ؟");
        if (!ok) return;
        state.subscribers = state.subscribers.filter(x => x.id !== id);
        save();
        showToast("تم", "تم حذف المشترك", "good");
        render();
      }
    });
  };

  const root = el("div", {}, [
    sectionTopbar(
      t("page_expiry_title"),
      t("page_expiry_subtitle"),
      [el("button", { class: "btn", type: "button", onclick: () => render() }, [t("btn_refresh")])]
    ),
    el("div", { class: "grid" }, [
      el("div", { class: "card span-6" }, [
        el("h3", { style: "margin:0 0 6px;font-size:15px" }, [t("expiry_soon_title")]),
        el("div", { class: "hint" }, [t("expiry_soon_hint_prefix") + alertDays + t("expiry_soon_hint_suffix")]),
        el("div", { style: "height:10px" }),
        soon.length ? mkTable(soon) : el("div", { class: "hint" }, [t("expiry_none_soon")])
      ]),
      el("div", { class: "card span-6" }, [
        el("h3", { style: "margin:0 0 6px;font-size:15px" }, [t("expiry_expired_title")]),
        el("div", { class: "hint" }, [t("expiry_expired_hint")]),
        el("div", { style: "height:10px" }),
        expired.length ? mkTable(expired) : el("div", { class: "hint" }, [t("expiry_none_expired")])
      ])
    ])
  ]);
  return root;
};

const renderReports = () => {
  const k = computeKpis();
  const periodFrom = el("input", { type: "date", value: todayISO().slice(0,8) + "01" });
  const periodTo = el("input", { type: "date", value: todayISO() });
  const newCountEl = el("div", { class: "value" }, ["0"]);

  const recomputeNew = () => {
    const from = parseISO(periodFrom.value);
    const to = parseISO(periodTo.value);
    if (!from || !to) {
      newCountEl.textContent = "0";
      return;
    }
    const toEnd = new Date(to.getTime() + 86399999);
    const n = state.subscribers.filter(s => {
      const c = new Date(s.createdAt || 0);
      return c >= from && c <= toEnd;
    }).length;
    newCountEl.textContent = String(n);
  };

  periodFrom.addEventListener("change", recomputeNew);
  periodTo.addEventListener("change", recomputeNew);
  recomputeNew();

  const root = el("div", {}, [
    sectionTopbar(t("page_reports_title"), t("page_reports_subtitle")),
    el("div", { class: "grid" }, [
      el("div", { class: "card kpi span-3" }, [
        el("div", { class: "label" }, [t("reports_total")]),
        el("div", { class: "value" }, [String(k.total)]),
        el("div", { class: "hint" }, [t("reports_total_hint")])
      ]),
      el("div", { class: "card kpi span-3" }, [
        el("div", { class: "label" }, [t("reports_active")]),
        el("div", { class: "value" }, [String(k.active)]),
        el("div", { class: "hint" }, [t("reports_active_hint")])
      ]),
      el("div", { class: "card kpi span-3" }, [
        el("div", { class: "label" }, [t("reports_expired")]),
        el("div", { class: "value" }, [String(k.expired)]),
        el("div", { class: "hint" }, [t("reports_expired_hint")])
      ]),
      el("div", { class: "card kpi span-3" }, [
        el("div", { class: "label" }, [t("reports_suspended")]),
        el("div", { class: "value" }, [String(k.suspended)]),
        el("div", { class: "hint" }, [t("reports_suspended_hint")])
      ]),
      el("div", { class: "card span-12" }, [
        el("h3", { style: "margin:0 0 6px;font-size:15px" }, [t("reports_new_in_period")]),
        el("div", { class: "row" }, [
          el("div", { class: "field" }, [el("label", {}, [t("reports_from")]) , periodFrom]),
          el("div", { class: "field" }, [el("label", {}, [t("reports_to")]) , periodTo])
        ]),
        el("div", { class: "divider" }),
        el("div", { class: "kpi" }, [
          el("div", { class: "label" }, [t("reports_new_count")]),
          newCountEl,
          el("div", { class: "hint" }, [t("reports_new_count_hint")])
        ])
      ])
    ])
  ]);
  return root;
};

const renderSettings = () => {
  const companyName = el("input", { type: "text", value: state.settings.companyName || "" });
  const companySub = el("input", { type: "text", value: state.settings.companySubtitle || "" });
  const alertDays = el("input", { type: "number", min: "1", value: String(clampInt(state.settings.alertDays, 7)) });

  const typesText = el("textarea", {}, [ (state.settings.subscriptionTypes || []).join("\n") ]);
  const durationsText = el("textarea", {}, [ (state.settings.durationsMonths || []).join("\n") ]);

  const saveBtn = el("button", { class: "btn primary", type: "button" }, [t("settings_save")]);
  const resetBtn = el("button", { class: "btn danger", type: "button" }, [t("settings_reset")]);

  const parseLines = (t) => (t || "").split(/\r?\n/).map(x => x.trim()).filter(Boolean);

  saveBtn.addEventListener("click", () => {
    const types = parseLines(typesText.value);
    const durs = parseLines(durationsText.value).map(x => clampInt(x, 0)).filter(x => x > 0);
    if (types.length === 0) {
      showToast(t("common_warning"), t("settings_type_required"), "warn");
      return;
    }
    if (durs.length === 0) {
      showToast(t("common_warning"), t("settings_duration_required"), "warn");
      return;
    }

    state.settings.companyName = (companyName.value || "").trim() || "شركة الإنترنت";
    state.settings.companySubtitle = (companySub.value || "").trim() || "إدارة المشتركين";
    state.settings.alertDays = clampInt(alertDays.value, 7);
    state.settings.subscriptionTypes = types;
    state.settings.durationsMonths = durs;

    save();
    applyBrand();
    showToast(t("common_done"), t("settings_saved"), "good");
    render();
  });

  resetBtn.addEventListener("click", () => {
    const ok = confirm(t("settings_reset_confirm"));
    if (!ok) return;
    const base = defaultState();
    state.settings = base.settings;
    save();
    applyBrand();
    showToast(t("common_done"), t("settings_reset_done"), "good");
    render();
  });

  const root = el("div", {}, [
    sectionTopbar(t("page_settings_title"), t("page_settings_subtitle")),
    el("div", { class: "grid" }, [
      el("div", { class: "card span-12" }, [
        el("div", { class: "row" }, [
          el("div", { class: "field" }, [el("label", {}, [t("settings_company_name")]) , companyName]),
          el("div", { class: "field" }, [el("label", {}, [t("settings_company_desc")]) , companySub])
        ]),
        el("div", { class: "row" }, [
          el("div", { class: "field" }, [el("label", {}, [t("settings_alert_days")]) , alertDays]),
          el("div", { class: "field" }, [el("label", {}, [" "]) , el("div", { class: "hint" }, [t("settings_alert_days_hint")])])
        ]),
        el("div", { class: "row" }, [
          el("div", { class: "field" }, [el("label", {}, [t("settings_types")]) , typesText]),
          el("div", { class: "field" }, [el("label", {}, [t("settings_durations")]) , durationsText])
        ]),
        el("div", { class: "actions" }, [saveBtn, resetBtn])
      ])
    ])
  ]);
  return root;
};

const routes = {
  "/": renderHome,
  "/new": renderNewSubscriber,
  "/subs": renderSubscribers,
  "/expiry": renderExpiry,
  "/reports": renderReports,
  "/settings": renderSettings
};

const getRoute = () => {
  const h = location.hash || "#/";
  // supported:
  //  - #/path
  //  - #path
  //  - /path (rare)
  let raw = h;
  if (raw.startsWith("#")) raw = raw.slice(1);
  if (!raw.startsWith("/")) raw = "/" + raw;
  if (raw === "/") return "/";
  if (routes[raw]) return raw;
  return "/";
};

const render = () => {
  applyBrand();
  const route = getRoute();
  setActiveNav(route);
  view.innerHTML = "";
  const fn = routes[route] || routes["/"];
  view.appendChild(fn());
};

const exportData = () => {
  const data = {
    exportedAt: new Date().toISOString(),
    app: "InternetSubscribersManager",
    version: 1,
    payload: state
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "subscribers_backup_" + todayISO() + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(t("common_done"), t("toast_exported"), "good");
};

btnExport.addEventListener("click", exportData);

const importFile = document.getElementById("importFile");

btnImport.addEventListener("click", () => importFile.click());

importFile.addEventListener("change", () => {
  const file = importFile.files && importFile.files[0];
  importFile.value = "";
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const parsed = JSON.parse(String(r.result || ""));
      const payload = parsed && parsed.payload ? parsed.payload : parsed;
      const base = defaultState();
      const next = {
        settings: { ...base.settings, ...(payload.settings || {}) },
        subscribers: Array.isArray(payload.subscribers) ? payload.subscribers : [],
        renewals: Array.isArray(payload.renewals) ? payload.renewals : []
      };

      const ok = confirm(t("confirm_import_replace"));
      if (!ok) {
        showToast(t("common_done"), t("toast_import_cancelled"), "warn");
        return;
      }

      state.settings = next.settings;
      state.subscribers = next.subscribers.map(normalizeSubscriber);
      state.renewals = next.renewals;
      save();
      applyBrand();
      showToast(t("common_done"), t("toast_imported"), "good");
      render();
    } catch {
      showToast(t("common_error"), t("toast_import_invalid"), "bad");
    }
  };
  r.readAsText(file);
});

window.addEventListener("hashchange", render);

// Ensure a default route on first load
if (!location.hash) {
  location.hash = "#/";
}

// Robust client-side routing for local file usage
document.addEventListener("click", (e) => {
  const a = e.target && e.target.closest ? e.target.closest("a") : null;
  if (!a) return;
  const href = a.getAttribute("href") || "";
  if (!href.startsWith("#/")) return;
  e.preventDefault();
  if (location.hash !== href) {
    location.hash = href;
  }
  render();
});

// Fallback: handle nav clicks (useful in some file:// cases)
nav.addEventListener("click", (e) => {
  const a = e.target && e.target.closest ? e.target.closest("a[data-route]") : null;
  if (!a) return;
  const route = a.getAttribute("data-route") || "/";
  location.hash = "#" + route;
});

state.subscribers = state.subscribers.map(normalizeSubscriber);
save();
applyLanguageToStaticUI();
if (btnLang) btnLang.addEventListener("click", toggleLanguage);
render();

window.__ISM_READY = true;
