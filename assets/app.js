/* ==========================================================================
   商品展示站 · 前端逻辑（原生 JS，无任何依赖）
   数据来源：data/products.js 里的 window.SHOP_DATA
             （如果没找到，会尝试读取 data/products.json）

   双语说明：
   - 所有界面文案都有中英两套，见下面的 I18N。
   - 商品的英文字段（*En）留空时，会自动回退显示中文；反之亦然。
   - 语言优先级：用户上次的选择（本地存储）→ 店铺设置的默认语言 → 浏览器语言
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ============================== 界面文案 ============================== */
  var I18N = {
    zh: {
      'lang.switch': 'English',
      'nav.all': '全部商品',
      'search.title': '搜索',
      'search.ph': '搜索商品名称、颜色、尺码…',
      'search.clear': '清空',
      'fav.only': '只看收藏',
      'contact.btn': '联系店主',
      'contact.title': '联系店主',
      'contact.sub': '扫码或复制联系方式，欢迎咨询',
      'contact.copy': '复制',
      'contact.open': '打开',
      'contact.copyPre': '复制商品信息发给店主',
      'contact.qrPh': '在管理工具里上传你的<br>微信二维码图片',
      'contact.hours': '营业时间',
      'hero.eyebrow': '在线店铺',
      'hero.contact': '直接联系',
      'hero.browse': '浏览全部商品',
      'stats.onsale': '在售商品',
      'stats.cats': '商品分类',
      'stats.featured': '本周推荐',
      'section.all': '全部商品',
      'section.count': '共 {n} 件商品',
      'load.hint': '正在加载商品…',
      'load.fail': '商品没加载出来',
      'load.fail.hint': '可能是网络有点慢。点下面按钮重新加载一次。',
      'load.retry': '重新加载',
      'sort.default': '最新上架',
      'sort.old': '最早上架',
      'sort.asc': '价格从低到高',
      'sort.desc': '价格从高到低',
      'updated.at': '更新于 {d}',
      'card.listed': '{d} 上架',
      'detail.listed': '上架时间：{d}',
      'more': '加载更多',
      'more.n': '加载更多（还有 {n} 件）',
      'pager.prev': '上一页',
      'pager.next': '下一页',
      'pager.info': '共 {total} 件商品',
      'gallery.of': '{a} / {b}',
      'empty.nomatch': '没有找到符合条件的商品',
      'empty.usereset': '换个关键词或分类试试',
      'empty.reset': '清除筛选条件',
      'empty.nofav': '还没有收藏任何商品',
      'empty.nofav.hint': '看到喜欢的点右上角小心心',
      'empty.none': '还没有上架商品',
      'empty.none.hint': '用管理工具添加第一件吧',
      'loading.cat': '正在加载「{name}」的商品…',
      'loading.all': '正在加载商品…',
      'loading.hint': '已加载 {n} / {total} 件，马上就好',
      'price.inquire': '面议',
      'price.per': '/{u}',
      'save.off': '省{amount}',
      'badge.out': '已售罄',
      'badge.last': '仅剩 {n} 件',
      'card.sizes': '{n} 个尺码',
      'detail.sizes': '尺码',
      'detail.colors': '颜色',
      'detail.specs': '商品参数',
      'detail.zoom': '点击图片放大',
      'detail.soldout': '该商品暂时缺货，可以联系店主问问什么时候补货',
      'detail.stock': '库存 <b>{n}</b> 件',
      'detail.stock.low': '（快没了）',
      'detail.ask': '联系店主下单',
      'detail.ask.out': '问问什么时候到货',
      'detail.copyinfo': '复制商品信息',
      'footer.contact': '联系方式',
      'footer.cats': '商品分类',
      'footer.qr': '查看二维码 / 复制',
      'footer.empty': '在「店铺设置」里填写你的联系方式',
      'toast.favAdd': '已加入收藏',
      'toast.favDel': '已取消收藏',
      'toast.copied': '已复制',
      'toast.copyFail': '复制失败，请手动选择文本',
      'toast.langZh': '已切换为中文',
      'toast.langEn': 'Switched to English',
      'toast.preview': '预览模式 · 显示的是管理工具里的草稿，未上传到网站',
      'foot.copyDefault': '© {y} {name} 保留所有权利',
      'ask.tpl': '你好，我想咨询这件商品：{name}{opt}，价格 {price}',
      'opt.size': '（尺码：{v}）',
      'opt.color': '（颜色：{v}）',
      'img.none': '暂无图片',
      'hero.imgPh': '在这里放一张主视觉图<br>（店铺设置里可换）'
    },
    en: {
      'lang.switch': '中文',
      'nav.all': 'All Products',
      'search.title': 'Search',
      'search.ph': 'Search by name, color, size…',
      'search.clear': 'Clear',
      'fav.only': 'Favorites',
      'contact.btn': 'Contact',
      'contact.title': 'Contact Us',
      'contact.sub': 'Scan the QR code or copy our contact details',
      'contact.copy': 'Copy',
      'contact.open': 'Open',
      'contact.copyPre': 'Copy details and send to us',
      'contact.qrPh': 'Upload your<br>WeChat QR code in the admin tool',
      'contact.hours': 'Hours',
      'hero.eyebrow': 'Online Store',
      'hero.contact': 'Contact Directly',
      'hero.browse': 'Browse Products',
      'stats.onsale': 'Products',
      'stats.cats': 'Categories',
      'stats.featured': 'Featured',
      'section.all': 'All Products',
      'section.count': '{n} products',
      'load.hint': 'Loading products…',
      'load.fail': 'Couldn\'t load products',
      'load.fail.hint': 'The network may be slow. Tap the button to try again.',
      'load.retry': 'Reload',
      'sort.default': 'Newest First',
      'sort.old': 'Oldest First',
      'sort.asc': 'Price: Low to High',
      'sort.desc': 'Price: High to Low',
      'updated.at': 'Updated {d}',
      'card.listed': 'Listed {d}',
      'detail.listed': 'Listed on {d}',
      'more': 'Load More',
      'more.n': 'Load More ({n} left)',
      'pager.prev': 'Prev',
      'pager.next': 'Next',
      'pager.info': '{total} items',
      'gallery.of': '{a} / {b}',
      'empty.nomatch': 'No products found',
      'empty.usereset': 'Try a different keyword or category',
      'empty.reset': 'Clear filters',
      'empty.nofav': 'No favorites yet',
      'empty.nofav.hint': 'Tap the heart on any product you like',
      'empty.none': 'No products yet',
      'empty.none.hint': 'Add your first item with the admin tool',
      'loading.cat': 'Loading “{name}” items…',
      'loading.all': 'Loading products…',
      'loading.hint': '{n} of {total} loaded — almost there',
      'price.inquire': 'Ask for price',
      'price.per': '/{u}',
      'save.off': 'Save {amount}',
      'badge.out': 'Sold Out',
      'badge.last': 'Only {n} left',
      'card.sizes': '{n} sizes',
      'detail.sizes': 'Size',
      'detail.colors': 'Color',
      'detail.specs': 'Specifications',
      'detail.zoom': 'Click to zoom',
      'detail.soldout': 'This item is out of stock. Contact us to ask about restock.',
      'detail.stock': 'In stock: <b>{n}</b>',
      'detail.stock.low': ' (almost gone)',
      'detail.ask': 'Contact to Order',
      'detail.ask.out': 'Ask About Restock',
      'detail.copyinfo': 'Copy product info',
      'footer.contact': 'Contact',
      'footer.cats': 'Categories',
      'footer.qr': 'QR code / Copy',
      'footer.empty': 'Add your contact details in Shop Settings',
      'toast.favAdd': 'Added to favorites',
      'toast.favDel': 'Removed from favorites',
      'toast.copied': 'Copied',
      'toast.copyFail': 'Copy failed, please select the text manually',
      'toast.langZh': '已切换为中文',
      'toast.langEn': 'Switched to English',
      'toast.preview': 'Preview mode · showing the draft from the admin tool, not uploaded yet',
      'foot.copyDefault': '© {y} {name}. All rights reserved.',
      'ask.tpl': 'Hello, I would like to ask about: {name}{opt} - price {price}',
      'opt.size': ' (Size: {v})',
      'opt.color': ' (Color: {v})',
      'img.none': 'No image',
      'hero.imgPh': 'Put your main visual here<br>(change it in Shop Settings)'
    }
  };

  /* 常见中文尺码词的英文对照（英文界面下的兜底翻译） */
  var SIZE_MAP = {
    '均码': 'One Size',
    '加长': 'Long',
    '常规': 'Regular',
    '小码': 'Small',
    '大码': 'Large',
    '定制': 'Custom',
    '单件': 'Single',
    '套装': 'Set'
  };

  function t(key, vars) {
    var s = (I18N[STATE.lang] && I18N[STATE.lang][key]);
    if (s == null) s = I18N.zh[key];
    if (s == null) s = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    }
    return s;
  }

  /* 中英成对取值：英文界面优先英文，空了回退中文；中文界面反之 */
  function pair(zh, en) {
    var a = zh == null ? '' : String(zh);
    var b = en == null ? '' : String(en);
    if (STATE.lang === 'en') return b.trim() ? b : a;
    return a.trim() ? a : b;
  }
  function pick(obj, base) {
    return obj ? pair(obj[base], obj[base + 'En']) : '';
  }

  /* ============================== 基础工具 ============================== */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  var escA = esc;

  function safeSrc(v) {
    var s = String(v == null ? '' : v).trim();
    if (!s) return '';
    if (/^(https?:|data:image\/|\.\.?\/|[a-zA-Z0-9_\-.]+\/)/i.test(s)) return s;
    return '';
  }

  function money(n) {
    var v = Number(n);
    if (!isFinite(v)) return '--';
    var s = v.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function fallbackImg() {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
      '<rect width="400" height="500" fill="#f4f2ef"/>' +
      '<circle cx="200" cy="220" r="86" fill="none" stroke="#d6d1c9" stroke-width="3"/>' +
      '<path d="M148 268 L200 200 L252 268" fill="none" stroke="#d6d1c9" stroke-width="3" stroke-linejoin="round"/>' +
      '<text x="200" y="360" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#b6b9be">' +
      (STATE.lang === 'en' ? 'No image' : '暂无图片') + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /* ============================== 状态 ================================== */
  var STATE = {
    data: null,
    raw: null,             /* 原始数据（分片模式下用来增量合并） */
    rawProducts: [],       /* 原始商品数组（未 normalize） */
    chunkAllDone: false,   /* 分片是否已全部加载完 */
    mergedChunks: {},      /* 已经并入的商品片（防止重复合并） */
    catChunks: null,       /* 每个分类落在哪几片（索引里给的，用来点了分类就优先加载） */
    catLoading: {},        /* 正在优先加载的分类 */
    bgPaused: false,       /* 点分类优先加载时，后台顺序补片暂停让路 */
    resumeBg: null,        /* 恢复后台补片的函数 */
    priorityActive: 0,     /* 正在进行的「点分类优先加载」任务数 */
    total: 0,              /* 全店可见商品总数（索引里给的，未加载完也准确） */
    catCounts: null,       /* 每个分类的件数（索引里给的） */
    pendingDetail: '',     /* 详情页要打开但商品还没加载到 */
    lang: 'zh',
    cat: 'all',
    kw: '',
    sort: 'default',
    favOnly: false,
    favs: [],
    page: 1,
    perPage: 24
  };

  var LANG_KEY = 'shop_lang';

  function readLang() {
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    var sc = window.SHOP_DATA && window.SHOP_DATA.shop && window.SHOP_DATA.shop.i18n;
    if (saved === 'zh' || saved === 'en') return saved;
    if (sc && (sc.default === 'en' || sc.default === 'zh')) return sc.default;
    var nav = (navigator.language || navigator.userLanguage || 'zh').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }
  function saveLang() { try { localStorage.setItem(LANG_KEY, STATE.lang); } catch (e) {} }

  function langEnabled() {
    return !STATE.data || STATE.data.shop.i18n.enabled !== false;
  }

  function readFavs() {
    try { return JSON.parse(localStorage.getItem('shop_favs') || '[]'); } catch (e) { return []; }
  }
  function writeFavs() {
    try { localStorage.setItem('shop_favs', JSON.stringify(STATE.favs)); } catch (e) {}
    var c = $('#favCount');
    if (c) { c.textContent = STATE.favs.length; c.hidden = !STATE.favs.length; }
  }

  var DEFAULT_DATA = {
    shop: {
      name: '我的小店', logoText: '小店', slogan: '精选好物',
      announcement: { enabled: false, text: '' },
      hero: { enabled: true, title: '精选好物，慢慢挑', subtitle: '', buttonText: '' },
      contact: {}, footer: {}, theme: {}, i18n: {}
    },
    categories: [], products: []
  };

  /* ============================== 数据整理 ============================== */
  function normalize(raw) {
    var d = raw && typeof raw === 'object' ? raw : {};
    var shop = Object.assign({}, DEFAULT_DATA.shop, d.shop || {});
    ['announcement', 'hero', 'contact', 'footer', 'theme', 'i18n'].forEach(function (k) {
      shop[k] = Object.assign({}, DEFAULT_DATA.shop[k] || {}, shop[k] || {});
    });
    shop.i18n.enabled = shop.i18n.enabled !== false;
    if (shop.i18n.default !== 'en') shop.i18n.default = 'zh';
    shop.i18n.currency = Object.assign({ zh: '¥', en: '¥' }, shop.i18n.currency || {});
    shop.i18n.rate = Number(shop.i18n.rate) > 0 ? Number(shop.i18n.rate) : 1;
    shop.i18n.priceLimit = Number(shop.i18n.priceLimit) > 0 ? Number(shop.i18n.priceLimit) : 100;

    var cats = (Array.isArray(d.categories) ? d.categories : [])
      .filter(function (c) { return c && c.id; })
      .map(function (c, i) {
        return {
          id: String(c.id),
          name: String(c.name || c.id),
          nameEn: String(c.nameEn || ''),
          order: Number(c.order) || i + 1
        };
      })
      .sort(function (a, b) { return a.order - b.order; });
    var catById = {};
    cats.forEach(function (c) { catById[c.id] = c; });

    var list = (Array.isArray(d.products) ? d.products : [])
      .filter(function (p) { return p && (p.name || p.nameEn || p.title); })
      .map(function (p, i) {
        return {
          id: String(p.id || ('p' + (i + 1))),
          name: String(p.name || p.title || ''),
          nameEn: String(p.nameEn || ''),
          category: p.category ? String(p.category) : '',
          categoryObj: catById[p.category] || null,
          price: p.price === '' || p.price == null ? null : Number(p.price),
          originalPrice: p.originalPrice ? Number(p.originalPrice) : null,
          unit: String(p.unit || ''),
          unitEn: String(p.unitEn || ''),
          images: (Array.isArray(p.images) ? p.images : []).map(safeSrc).filter(Boolean),
          description: String(p.description || ''),
          descriptionEn: String(p.descriptionEn || ''),
          sizes: (Array.isArray(p.sizes) ? p.sizes : []).map(String).filter(Boolean),
          sizesEn: (Array.isArray(p.sizesEn) ? p.sizesEn : []).map(String).filter(Boolean),
          colors: (Array.isArray(p.colors) ? p.colors : []).map(function (x) {
            if (typeof x === 'string') return { name: x, nameEn: '', hex: '' };
            return {
              name: String((x && x.name) || ''),
              nameEn: String((x && x.nameEn) || ''),
              hex: String((x && x.hex) || '')
            };
          }).filter(function (x) { return x.name || x.nameEn; }),
          specs: (Array.isArray(p.specs) ? p.specs : []).map(function (s) {
            if (!s) return null;
            if (Array.isArray(s)) return { k: String(s[0] || ''), kEn: '', v: String(s[1] || ''), vEn: '' };
            return {
              k: String(s.k || s.key || s.name || ''),
              kEn: String(s.kEn || ''),
              v: String(s.v || s.value || ''),
              vEn: String(s.vEn || '')
            };
          }).filter(function (s) { return s && (s.k || s.kEn); }),
          tags: (Array.isArray(p.tags) ? p.tags : []).map(String).filter(Boolean),
          tagsEn: (Array.isArray(p.tagsEn) ? p.tagsEn : []).map(String).filter(Boolean),
          stock: p.stock == null || p.stock === '' ? null : Number(p.stock),
          soldOut: !!p.soldOut,
          hidden: !!p.hidden,
          featured: !!p.featured,
          order: Number(p.order) || i + 1,
          createdAt: p.createdAt || '',
          addedAt: p.addedAt || ''
        };
      })
      .filter(function (p) { return !p.hidden; })
      .sort(function (a, b) { return a.order - b.order; });

    return { shop: shop, categories: cats, products: list, updatedAt: d.updatedAt || '' };
  }

  /* ============================== 主题 / 货币 ============================ */
  function applyTheme(th) {
    th = th || {};
    var map = { '--ink': th.ink, '--accent': th.accent, '--bg': th.bg, '--bg-soft': th.bgSoft, '--line': th.line };
    Object.keys(map).forEach(function (k) {
      if (map[k]) document.documentElement.style.setProperty(k, map[k]);
    });
    if (th.radius != null && th.radius !== '') {
      var r = Number(th.radius);
      if (isFinite(r)) {
        document.documentElement.style.setProperty('--r', r + 'px');
        document.documentElement.style.setProperty('--r-lg', (r + 4) + 'px');
        document.documentElement.style.setProperty('--r-sm', Math.max(4, r - 5) + 'px');
      }
    }
  }

  function curSym() {
    var c = (STATE.data && STATE.data.shop.i18n.currency) || {};
    var s = STATE.lang === 'en' ? (c.en || c.zh) : (c.zh || c.en);
    return s || '¥';
  }
  function conv(v) {
    var r = Number(STATE.data && STATE.data.shop.i18n.rate);
    if (STATE.lang === 'en' && isFinite(r) && r > 0 && r !== 1) return Number(v) * r;
    return Number(v);
  }
  function fmtNum(v) {
    var n = conv(v);
    if (!isFinite(n)) return '--';
    // 非人民币符号时保留两位小数（$12.50 这种）
    if (!/^[¥￥]/.test(curSym())) return money(n.toFixed(2));
    return money(n);
  }
  function fmtMoney(v) { return esc(curSym()) + fmtNum(v); }
  /* 换算成美元后超过设定金额，中英文界面都不展示具体价格 */
  function priceHidden(p) {
    if (!p || p.price == null || p.price === '') return false;
    var v = Number(p.price);
    if (!isFinite(v)) return false;
    var r = Number(STATE.data && STATE.data.shop.i18n.rate);
    if (!isFinite(r) || r <= 0) r = 1;
    var lim = Number(STATE.data && STATE.data.shop.i18n.priceLimit);
    if (!isFinite(lim) || lim <= 0) lim = 100;
    return v * r > lim;
  }

  /* ============================== 静态文案填充 ========================== */
  function applyStaticI18n() {
    document.documentElement.lang = STATE.lang === 'zh' ? 'zh-CN' : 'en';
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-title]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-title'));
      el.setAttribute('title', v);
      el.setAttribute('aria-label', v);
    });
  }

  function syncMeta() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = (getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#fff');
    var s = STATE.data.shop;
    var nm = pair(s.name, s.nameEn);
    var sl = pair(s.slogan, s.sloganEn);
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', nm + (sl ? ' · ' + sl : ''));
    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', nm);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', sl || nm);
  }

  /* ============================== 顶部渲染 ============================== */
  /* 顶部导航的分类数字（分片陆续到齐时要跟着更新） */
  function renderNav() {
    var catHTML = STATE.data.categories.map(function (c) {
      var n = catCount(c.id);
      return '<a href="#' + esc(c.id) + '" data-cat="' + esc(c.id) + '"' + (STATE.cat === c.id ? ' class="is-active"' : '') + '>' +
        esc(pick(c, 'name')) + (n ? ' <small style="opacity:.5">' + n + '</small>' : '') + '</a>';
    }).join('');
    $('#nav').innerHTML = '<a href="#all" data-cat="all"' + (STATE.cat === 'all' ? ' class="is-active"' : '') + '>' +
      t('nav.all') + '</a>' + catHTML;
  }

  /* 首页 Hero 下面的三个数字：在售商品 / 分类 / 精选（同样会随分片到齐而增长） */
  function renderHeroStats() {
    var el = $('#heroStats');
    if (!el) return;
    if (STATE.data.shop.hero && STATE.data.shop.hero.enabled === false) { el.hidden = true; return; }
    var ps = STATE.data.products;
    var stat = [
      [totalCount(), t('stats.onsale')],
      [STATE.data.categories.length, t('stats.cats')],
      [ps.filter(function (p) { return p.featured; }).length, t('stats.featured')]
    ].filter(function (x) { return x[0] > 0; });
    el.innerHTML = stat.map(function (x) {
      return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>';
    }).join('');
    el.hidden = !stat.length;
  }

  function renderChrome() {
    var s = STATE.data.shop;
    var ps = STATE.data.products;

    var nm = pair(s.name, s.nameEn);
    var sl = pair(s.slogan, s.sloganEn);
    document.title = nm + (sl ? ' · ' + sl : '');

    var ab = $('#announce');
    var annText = pick(s.announcement, 'text');
    if (s.announcement.enabled && annText) {
      ab.innerHTML = '<span>' + esc(annText) + '</span>';
      ab.hidden = false;
    } else { ab.hidden = true; }

    $('#brandName').textContent = pair(s.logoText, s.logoTextEn) || nm || (STATE.lang === 'en' ? 'My Shop' : '我的小店');
    var sub = $('#brandSub');
    sub.textContent = sl || '';
    sub.hidden = !sub.textContent;

    var lb = $('#langBtn');
    lb.hidden = !langEnabled();
    lb.textContent = t('lang.switch');

    renderNav();

    var hero = $('#hero');
    if (s.hero.enabled !== false) {
      var ht = pair(s.hero.title, s.hero.titleEn);
      $('#heroTitle').innerHTML = ht ? esc(ht).replace(/\n/g, '<br>') : '';
      var hsub = pair(s.hero.subtitle, s.hero.subtitleEn);
      var hp = $('#heroSub');
      hp.textContent = hsub;
      hp.hidden = !hsub;
      $('#heroBtn').textContent = pair(s.hero.buttonText, s.hero.buttonTextEn) || t('hero.browse');
      var hv = $('#heroVisual');
      var hi = safeSrc(s.hero.image);
      if (hi) hv.innerHTML = '<img src="' + escA(hi) + '" alt="">';
      else hv.innerHTML = '<div class="ph">' + t('hero.imgPh') + '</div>';

      renderHeroStats();
      hero.hidden = false;
    } else { hero.hidden = true; }

    var hc = hasContact();
    $('#contactBtn').hidden = !hc;
    var cb2 = $('#contactBtn2');
    if (cb2) cb2.hidden = !hc;
    $('#footContactBtn').hidden = !hc;

    var f = s.footer || {};
    $('#footBrand').textContent = pair(s.logoText, s.logoTextEn) || nm;
    $('#footDesc').textContent = pair(f.text, f.textEn) || sl || '';
    $('#footContact').innerHTML = footContactHTML();
    $('#footLinks').innerHTML = STATE.data.categories.slice(0, 8).map(function (c) {
      return '<li><a href="#' + esc(c.id) + '" data-cat="' + esc(c.id) + '">' + esc(pick(c, 'name')) + '</a></li>';
    }).join('') || '<li><a href="#all">' + t('nav.all') + '</a></li>';

    var copy = pair(f.copyright, f.copyrightEn);
    $('#footCopy').textContent = copy || t('foot.copyDefault', { y: new Date().getFullYear(), name: nm });
    var extra = pair(f.extra, f.extraEn);
    var fExtra = $('#footExtra');
    fExtra.textContent = extra || '';
    fExtra.hidden = !extra;

    $('#updated').textContent = STATE.data.updatedAt
      ? t('updated.at', { d: String(STATE.data.updatedAt).replace('T', ' ').slice(0, 16) })
      : '';
  }

  function footContactHTML() {
    var c = STATE.data.shop.contact || {};
    var en = STATE.lang === 'en';
    var rows = [];
    if (c.wechat) rows.push((en ? 'WeChat: ' : '微信：') + c.wechat);
    if (c.whatsapp) rows.push('WhatsApp: ' + c.whatsapp);
    if (c.phone) rows.push((en ? 'Phone: ' : '电话：') + c.phone);
    if (c.email) rows.push((en ? 'Email: ' : '邮箱：') + c.email);
    var hrs = pick(c, 'workingHours');
    if (hrs) rows.push(t('contact.hours') + (en ? ': ' : '：') + hrs);
    return rows.length
      ? rows.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('')
      : '<li style="color:var(--ink-3)">' + t('footer.empty') + '</li>';
  }

  function hasContact() {
    var c = STATE.data.shop.contact || {};
    return !!(c.wechat || c.whatsapp || c.phone || c.email || c.wechatQr);
  }

  /* ============================== 图片按需加载 =========================
     列表/详情的图先只写 data-src，不写 src：
     - 卡片主图：进入视口附近才加载（IntersectionObserver）
     - 卡片悬停图：鼠标移到卡片上才加载；触屏端不生成该图
     - 详情图库：只加载当前图及相邻一张，翻到才取
     这样首屏和滚动时不再一次拉取几十张（尤其本地慢图）图片。 */
  var CAN_HOVER = typeof window !== 'undefined' && window.matchMedia
    && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var IMG_IO = null;

  function loadImg(img) {
    if (!img || img.dataset.loaded) return;
    var u = img.dataset.src;
    if (!u) return;
    img.dataset.loaded = '1';
    img.src = u;
  }

  function observeGridImgs() {
    var imgs = $$('#grid .card-media img.lazy-img');
    if (typeof IntersectionObserver === 'undefined') { imgs.forEach(loadImg); return; }
    if (!IMG_IO) {
      IMG_IO = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            loadImg(entries[i].target);
            IMG_IO.unobserve(entries[i].target);
          }
        }
      }, { rootMargin: '160px 0px', threshold: 0.01 });
    }
    IMG_IO.disconnect();
    for (var i = 0; i < imgs.length; i++) {
      if (!imgs[i].dataset.loaded) IMG_IO.observe(imgs[i]);
    }
  }

  /* ============================== 列表渲染 ============================== */
  function visible() {
    var kw = STATE.kw.trim().toLowerCase();
    var out = STATE.data.products.filter(function (p) {
      if (STATE.cat !== 'all' && p.category !== STATE.cat) return false;
      if (STATE.favOnly && STATE.favs.indexOf(p.id) < 0) return false;
      if (!kw) return true;
      var hay = [
        p.name, p.nameEn, p.description, p.descriptionEn,
        p.categoryObj ? p.categoryObj.name : '', p.categoryObj ? p.categoryObj.nameEn : '',
        p.tags.join(' '), p.tagsEn.join(' '),
        p.specs.map(function (s) { return s.k + s.v + s.kEn + s.vEn; }).join(' '),
        p.colors.map(function (c) { return c.name + ' ' + c.nameEn; }).join(' '),
        p.sizes.join(' '), p.sizesEn.join(' ')
      ].join(' ').toLowerCase();
      return hay.indexOf(kw) >= 0;
    });

    /* 上架时间：优先用精确到秒的 addedAt，老数据退回 createdAt（只有日期） */
    var tkey = function (p) { return String(p.addedAt || p.createdAt || ''); };
    /* 日期定长 YYYY-MM-DD[ HH:mm]，字典序即时间序；直接比较比 localeCompare 快得多，
       分片陆续合并时每片都要给上万件商品排序，这里省下的时间最明显 */
    var cmpKey = function (a, b) { return a < b ? -1 : (a > b ? 1 : 0); };

    if (STATE.sort === 'price-asc') {
      out.sort(function (a, b) { return (a.price == null ? 1e15 : a.price) - (b.price == null ? 1e15 : b.price); });
    } else if (STATE.sort === 'price-desc') {
      out.sort(function (a, b) { return (b.price == null ? -1 : b.price) - (a.price == null ? -1 : a.price); });
    } else if (STATE.sort === 'old') {
      out.sort(function (a, b) { return cmpKey(tkey(a), tkey(b)) || a.order - b.order; });
    } else {
      /* 默认：最新上架的在最前面（勾了「首页优先展示」的置顶）；同一批上新的按采集顺序 */
      out.sort(function (a, b) {
        return ((a.featured ? 0 : 1) - (b.featured ? 0 : 1)) ||
               cmpKey(tkey(b), tkey(a)) || (a.order - b.order);
      });
    }
    if (STATE.data.shop.theme.showSoldOutLast !== false) {
      out.sort(function (a, b) { return (a.soldOut ? 1 : 0) - (b.soldOut ? 1 : 0); });
    }
    return out;
  }

  function itemTags(p) {
    return (STATE.lang === 'en' && p.tagsEn.length) ? p.tagsEn : p.tags;
  }
  function itemSizes(p) {
    if (STATE.lang === 'en') {
      if (p.sizesEn.length) return p.sizesEn;
      return p.sizes.map(function (s) { return SIZE_MAP[s] || s; });
    }
    return p.sizes;
  }
  function badgeCls(tg) {
    if (/新|new/i.test(tg)) return 'new';
    if (/热|hot|爆|sale|best/i.test(tg)) return 'hot';
    return '';
  }

  /* 上架时间：addedAt 精确到秒（采集/后台新增时记录），老数据退回 createdAt（只有日期） */
  function prodDate(p) {
    var s = String(p.addedAt || p.createdAt || '').trim();
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/);
    if (!m) return null;
    var pad = function (x) { return ('0' + x).slice(-2); };
    var y = m[1], mo = pad(m[2]), d = pad(m[3]);
    return {
      y: y,
      md: mo + '-' + d,
      date: y + '-' + mo + '-' + d,
      full: y + '-' + mo + '-' + d + (m[4] ? ' ' + pad(m[4]) + ':' + m[5] : '')
    };
  }

  function cardHTML(p, idx) {
    var nm = pick(p, 'name');
    var img0 = p.images[0] || fallbackImg();
    var img1 = p.images[1] || '';
    var badges = [];
    if (p.soldOut) badges.push('<span class="badge out">' + t('badge.out') + '</span>');
    itemTags(p).slice(0, 2).forEach(function (tg) {
      badges.push('<span class="badge ' + badgeCls(tg) + '">' + esc(tg) + '</span>');
    });
    if (p.stock != null && p.stock > 0 && p.stock <= 3 && !p.soldOut) {
      badges.push('<span class="badge">' + t('badge.last', { n: p.stock }) + '</span>');
    }

    var hidePrice = p.price == null || priceHidden(p);
    var off = '';
    if (!hidePrice && p.originalPrice && p.price != null && p.originalPrice > p.price) {
      off = '<span class="save">' + t('save.off', { amount: curSym() + fmtNum(p.originalPrice - p.price) }) + '</span>';
    }

    var unit = pair(p.unit, p.unitEn);
    var sizes = itemSizes(p);
    var catName = p.categoryObj ? pick(p.categoryObj, 'name') : '';
    var pd = prodDate(p);
    var listed = pd ? t('card.listed', { d: pd.y === String(new Date().getFullYear()) ? pd.md : pd.date }) : '';

    return '<article class="card' + (p.soldOut ? ' is-sold' : '') + '" data-id="' + esc(p.id) + '" ' +
        'style="animation-delay:' + Math.min(idx * 22, 420) + 'ms">' +
      '<div class="card-media">' +
        '<img class="lazy-img" decoding="async" data-src="' + escA(img0) + '" alt="' + escA(nm) + '" data-fb="' + escA(nm) + '">' +
        (img1 && CAN_HOVER ? '<img class="alt" decoding="async" data-src="' + escA(img1) + '" alt="" aria-hidden="true">' : '') +
        (badges.length ? '<div class="badges">' + badges.join('') + '</div>' : '') +
        '<button class="fav' + (STATE.favs.indexOf(p.id) >= 0 ? ' is-on' : '') + '" data-fav="' + esc(p.id) + '" title="' + escA(t('fav.only')) + '" aria-label="' + escA(t('fav.only')) + '">' +
          heartSVG() + '</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<h3 class="card-title">' + esc(nm) + '</h3>' +
        '<div class="card-meta">' +
          (hidePrice
            ? '<span class="price" style="font-size:15px">' + t('price.inquire') + '</span>'
            : '<span class="price"><span class="cur">' + esc(curSym()) + '</span>' + fmtNum(p.price) +
              (unit ? '<span style="font-size:12px;font-weight:500;color:var(--ink-3)">' + t('price.per', { u: esc(unit) }) + '</span>' : '') + '</span>') +
          (!hidePrice && p.originalPrice ? '<span class="price-old">' + fmtMoney(p.originalPrice) + '</span>' : '') +
          off +
        '</div>' +
        '<div class="card-sub">' +
          (catName ? '<span>' + esc(catName) + '</span>' : '') +
          (sizes.length ? (catName ? '<span class="dot">·</span>' : '') + '<span>' + t('card.sizes', { n: sizes.length }) + '</span>' : '') +
          (p.colors.length ? '<span class="swatches">' + p.colors.slice(0, 4).map(function (c) {
            return '<i class="sw" style="background:' + escA(c.hex || '#ddd') + '"></i>';
          }).join('') + '</span>' : '') +
          (listed ? (catName || sizes.length || p.colors.length ? '<span class="dot">·</span>' : '') +
            '<span class="card-date">' + esc(listed) + '</span>' : '') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function heartSVG() {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21.2l7.7-7.8 1.1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>';
  }

  /* 全店商品总数：优先用索引里的 total，老数据没有就数已加载的 */
  function totalCount() {
    var n = Number(STATE.total) || 0;
    var loaded = STATE.data && STATE.data.products ? STATE.data.products.length : 0;
    return Math.max(n, loaded);
  }

  /* 某个分类的件数：优先用索引里的 catCounts，老数据没有就数已加载的 */
  function catCount(cid) {
    var m = STATE.catCounts;
    if (m && typeof m === 'object' && m[cid] != null) return Number(m[cid]) || 0;
    var ps = STATE.data.products, n = 0;
    for (var i = 0; i < ps.length; i++) if (ps[i].category === cid) n++;
    return n;
  }

  /* ---------------- 分片还没到齐时的「加载中」判断 ----------------
     索引里有每类/全店的真实件数，比一下就知道格子里是不是只显示了
     已加载的那部分——这种时候绝不能对用户说「没有商品」。 */
  function expectedCount() {
    if (STATE.kw || STATE.favOnly) return -1;      /* 搜索/收藏没法预估 */
    return STATE.cat === 'all' ? totalCount() : catCount(STATE.cat);
  }

  function stillLoading(list) {
    if (!STATE.raw || !STATE.raw.chunked || STATE.chunkAllDone) return false;
    if (STATE.favOnly && !STATE.favs.length) return false;
    var n = list ? list.length : visible().length;
    var exp = expectedCount();
    if (exp < 0) return n === 0;
    return n < exp;
  }

  function loadingHTML() {
    var who = '', loaded = 0, total = 0;
    if (STATE.cat !== 'all' && !STATE.kw && !STATE.favOnly) {
      var c = STATE.data.categories.filter(function (x) { return x.id === STATE.cat; })[0];
      who = c ? pick(c, 'name') : '';
      var ps = STATE.data.products;
      for (var i = 0; i < ps.length; i++) if (ps[i].category === STATE.cat) loaded++;
      total = catCount(STATE.cat);
    } else {
      loaded = STATE.data.products.length;
      total = totalCount();
    }
    var title = who ? t('loading.cat', { name: who }) : t('loading.all');
    var hint = total ? t('loading.hint', { n: loaded, total: total }) : '';
    return '<div class="grid-loading"><b>' + esc(title) + '</b>' +
           (hint ? '<span>' + esc(hint) + '</span>' : '') + '</div>' +
           skeletonHTML(Math.min(STATE.perPage, 8));
  }

  /* 分页条的总件数：无筛选时用全店总数（分片没加载完也不会少算） */
  function pagerTotal(shown) {
    var filtering = STATE.kw || STATE.favOnly || STATE.cat !== 'all';
    return filtering ? shown : Math.max(shown, totalCount());
  }

  /* 骨架卡：翻到还没加载出来的那一页时先占位 */
  function skeletonHTML(n) {
    var one = '<div><div class="sk sk-media"></div><div class="sk sk-line"></div><div class="sk sk-line w34"></div></div>';
    var out = '';
    for (var i = 0; i < n; i++) out += one;
    return out;
  }

  /* 计数文案：没有筛选时用「全店总数」，避免加载过程中从 500 往上涨 */
  function updateCountText(shown) {
    var ct = $('#countText');
    if (!ct) return;
    var n;
    if (STATE.kw || STATE.favOnly) {
      n = shown;                                   /* 搜索/收藏：只能按已加载的算 */
    } else if (STATE.cat !== 'all') {
      n = Math.max(shown, catCount(STATE.cat));    /* 单个分类：用索引里的分类件数 */
    } else {
      n = Math.max(shown, totalCount());           /* 全部：用索引里的总数 */
    }
    ct.textContent = n ? t('section.count', { n: n }) : '';
  }

  function renderChips() {
    var html = '<button class="chip' + (STATE.cat === 'all' ? ' is-active' : '') + '" data-cat="all">' +
      t('nav.all') + '<small>' + totalCount() + '</small></button>';
    STATE.data.categories.forEach(function (c) {
      var n = catCount(c.id);
      html += '<button class="chip' + (STATE.cat === c.id ? ' is-active' : '') + '" data-cat="' + esc(c.id) + '">' +
        esc(pick(c, 'name')) + '<small>' + n + '</small></button>';
    });
    $('#chips').innerHTML = html;
  }

  function renderGrid() {
    var list = visible();
    renderChips();

    if (!list.length) {
      var isFilter = STATE.kw || STATE.cat !== 'all' || STATE.favOnly;
      var e = $('#empty');
      if (stillLoading(list)) {
        /* 只是这一类的商品还在下载，别显示"没有商品"，先给骨架屏 + 进度 */
        e.hidden = true;
        e.innerHTML = '';
        $('#grid').innerHTML = loadingHTML();
      } else {
        $('#grid').innerHTML = '';
        e.hidden = false;
        e.innerHTML =
          '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          '<h3>' + (STATE.favOnly ? t('empty.nofav') : (isFilter ? t('empty.nomatch') : t('empty.none'))) + '</h3>' +
          '<p>' + (STATE.favOnly ? t('empty.nofav.hint') : (isFilter ? t('empty.usereset') : t('empty.none.hint'))) + '</p>' +
          (isFilter && !STATE.favOnly ? '<button class="btn btn-ghost btn-sm" id="resetFilter">' + t('empty.reset') + '</button>' : '');
        var rf = $('#resetFilter');
        if (rf) rf.onclick = function () {
          STATE.kw = ''; STATE.cat = 'all'; STATE.favOnly = false; STATE.sort = 'default';
          $('#q').value = ''; $('#sort').value = 'default';
          if (location.hash && location.hash !== '#all') location.hash = '#all';
          else { renderChrome(); renderGrid(); }
        };
      }
    } else {
      $('#empty').hidden = true;
      var total = pagerTotal(list.length);
      var maxPage = Math.max(1, Math.ceil(total / STATE.perPage));
      if (STATE.page > maxPage) STATE.page = maxPage;
      var start = (STATE.page - 1) * STATE.perPage;
      if (start >= list.length) {
        /* 翻到了还没加载出来的那一片 */
        $('#grid').innerHTML = skeletonHTML(Math.min(STATE.perPage, 8));
      } else {
        $('#grid').innerHTML = list.slice(start, start + STATE.perPage).map(cardHTML).join('');
      }
    }

    updateCountText(list.length);
    renderPager(pagerTotal(list.length));
    $('#secTitle').textContent = STATE.cat === 'all' ? t('section.all') : (function () {
      var c = STATE.data.categories.filter(function (x) { return x.id === STATE.cat; })[0];
      return c ? pick(c, 'name') : t('section.all');
    })();
    observeGridImgs();
  }

  /* ------------------------------ 分页条 ------------------------------- */
  function pageItems(cur, total) {
    /* 生成页码数组：1 … (c-1) c (c+1) … total，中间最多 5 个 */
    var out = [];
    for (var i = 1; i <= total; i++) {
      if (i === 1 || i === total || Math.abs(i - cur) <= 1) { out.push(i); continue; }
      if (out[out.length - 1] !== '…') out.push('…');
    }
    return out;
  }

  function renderPager(total) {
    var box = $('#pager');
    var pages = Math.max(1, Math.ceil(total / STATE.perPage));
    if (pages <= 1) { box.hidden = true; box.innerHTML = ''; return; }
    if (STATE.page > pages) STATE.page = pages;

    var btn = function (label, page, cls, disabled, aria) {
      return '<button class="' + cls + '"' + (disabled ? ' disabled' : '') +
        (aria ? ' aria-label="' + escA(aria) + '"' : '') +
        ' data-page="' + page + '">' + label + '</button>';
    };
    var html = btn('<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
        STATE.page - 1, 'pg-nav', STATE.page <= 1, t('pager.prev'));
    pageItems(STATE.page, pages).forEach(function (it) {
      if (it === '…') { html += '<span class="pg-dots">…</span>'; return; }
      html += btn(String(it), it, 'pg-num' + (it === STATE.page ? ' is-active' : ''), false);
    });
    html += btn('<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
        STATE.page + 1, 'pg-nav', STATE.page >= pages, t('pager.next'));

    box.innerHTML = html +
      '<span class="pg-info">' + t('pager.info', { total: total }) + '</span>';
    box.hidden = false;
  }

  function gotoPage(p) {
    STATE.page = p;
    renderGrid();
    var anchor = $('#products').offsetTop - 80;
    window.scrollTo({ top: anchor < 0 ? 0 : anchor, behavior: 'smooth' });
  }

  /* ============================== 详情弹层 ============================== */
  var MODAL = { id: null, size: '', color: '' };
  var galleryKeys = null;   // 弹窗内的 ←/→ 翻图监听（关闭时移除）

  function openDetail(id) {
    var p = STATE.data.products.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      /* 分片还没加载到这件：记下来，等后台加载完自动打开 */
      if (STATE.raw && STATE.raw.chunked && !STATE.chunkAllDone) {
        STATE.pendingDetail = id;
      }
      return;
    }
    MODAL.id = id;
    var sizes = itemSizes(p);
    MODAL.size = sizes[0] || '';
    MODAL.color = p.colors[0] ? pick(p.colors[0], 'name') : '';

    var nm = pick(p, 'name');
    var imgs = p.images.length ? p.images : [fallbackImg()];
    var tags = itemTags(p);
    var en = p.specs;

    var badges = '';
    if (p.soldOut) badges = '<span class="badge out">' + t('badge.out') + '</span>';
    else if (tags.length) badges = tags.slice(0, 2).map(function (tg) {
      return '<span class="badge ' + badgeCls(tg) + '">' + esc(tg) + '</span>';
    }).join('');

    var hidePrice = p.price == null || priceHidden(p);
    var priceHTML = hidePrice
      ? '<span class="price" style="font-size:22px">' + t('price.inquire') + '</span>'
      : '<span class="price"><span class="cur">' + esc(curSym()) + '</span>' + fmtNum(p.price) + '</span>' +
        (p.originalPrice ? '<span class="price-old" style="font-size:16px">' + fmtMoney(p.originalPrice) + '</span>' : '');

    var optHTML = '';
    if (sizes.length) {
      optHTML += '<div class="opt"><div class="opt-label"><span>' + t('detail.sizes') + '</span><b id="sizeEcho">' + esc(MODAL.size) + '</b></div><div class="opt-list">' +
        sizes.map(function (s) {
          return '<button class="opt-item' + (s === MODAL.size ? ' is-active' : '') + '" data-size="' + escA(s) + '">' + esc(s) + '</button>';
        }).join('') + '</div></div>';
    }
    if (p.colors.length) {
      optHTML += '<div class="opt"><div class="opt-label"><span>' + t('detail.colors') + '</span><b id="colorEcho">' + esc(MODAL.color) + '</b></div><div class="opt-list">' +
        p.colors.map(function (c) {
          var cn = pick(c, 'name');
          return '<button class="opt-item' + (cn === MODAL.color ? ' is-active' : '') + '" data-color="' + escA(cn) + '">' +
            (c.hex ? '<i class="sw" style="background:' + escA(c.hex) + '"></i>' : '') + esc(cn) + '</button>';
        }).join('') + '</div></div>';
    }

    var specsHTML = en.length
      ? '<div class="rule"></div><div class="opt-label" style="margin-bottom:14px">' + t('detail.specs') + '</div><dl class="specs">' +
        en.map(function (s) {
          return '<dt>' + esc(pair(s.k, s.kEn)) + '</dt><dd>' + esc(pair(s.v, s.vEn)) + '</dd>';
        }).join('') + '</dl>'
      : '';

    var stockHTML = p.soldOut
      ? '<div class="sold-out-note">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg>' +
          '<span>' + t('detail.soldout') + '</span></div>'
      : (p.stock != null ? '<div class="stock">' + t('detail.stock', { n: p.stock }) + (p.stock <= 3 && p.stock > 0 ? t('detail.stock.low') : '') + '</div>' : '');

    var desc = pair(p.description, p.descriptionEn);
    var catName = p.categoryObj ? pick(p.categoryObj, 'name') : '';
    var pd = prodDate(p);
    var shownPrice = hidePrice ? t('price.inquire') : curSym() + fmtNum(p.price);
    var askText = t('ask.tpl', {
      name: nm,
      opt: (MODAL.size ? t('opt.size', { v: MODAL.size }) : '') + (MODAL.color ? t('opt.color', { v: MODAL.color }) : ''),
      price: shownPrice
    });

    $('#modalBody').innerHTML =
      '<div class="gallery">' +
        '<div class="gallery-main" id="gMain">' +
          '<div class="gallery-track" id="gTrack">' +
            imgs.map(function (u) {
              return '<img class="g-img" data-src="' + escA(u) + '" alt="' + escA(nm) + '" draggable="false">';
            }).join('') +
          '</div>' +
          (badges ? '<div class="badges" style="top:auto;bottom:56px;left:12px">' + badges + '</div>' : '') +
          (imgs.length > 1 ? '<button class="g-nav g-prev" id="gPrev" aria-label="prev">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>' +
            '<button class="g-nav g-next" id="gNext" aria-label="next">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>' +
            '<span class="g-count" id="gCount"></span>' : '') +
          '<span class="zoom-hint">' + t('detail.zoom') + '</span>' +
        '</div>' +
        (imgs.length > 1 ? '<div class="thumbs" id="gThumbs">' + imgs.map(function (u, i) {
          return '<button class="' + (i === 0 ? 'is-active' : '') + '" data-i="' + i + '"><img data-src="' + escA(u) + '" alt=""></button>';
        }).join('') + '</div>' : '') +
      '</div>' +
      '<div class="detail">' +
        (catName ? '<div class="hero-eyebrow" style="margin-bottom:12px">' + esc(catName) + '</div>' : '') +
        '<h2>' + esc(nm) + '</h2>' +
        '<div class="price-row">' + priceHTML + '</div>' +
        (pd ? '<div class="listed">' + esc(t('detail.listed', { d: pd.full })) + '</div>' : '') +
        (tags.length ? '<div class="tags">' + tags.map(function (tg) { return '<span class="tag">' + esc(tg) + '</span>'; }).join('') + '</div>' : '') +
        (desc ? '<p class="desc">' + esc(desc) + '</p>' : '') +
        (optHTML ? '<div class="rule"></div>' + optHTML : '') +
        specsHTML +
        stockHTML +
        '<div class="detail-foot">' +
          '<button class="btn ' + (p.soldOut ? 'btn-ghost' : 'btn-primary') + ' btn-block" id="askBtn">' +
            (p.soldOut ? t('detail.ask.out') : (hasContact() ? t('detail.ask') : t('detail.copyinfo'))) + '</button>' +
          '<button class="btn btn-ghost" id="favBtn" style="padding:0 16px" title="' + escA(t('fav.only')) + '">' + heartSVG() + '</button>' +
        '</div>' +
      '</div>';

    var main = $('#gMain'), track = $('#gTrack'), cur = 0;
    var thumbs = $('#gThumbs');
    var gCount = $('#gCount'), gPrev = $('#gPrev'), gNext = $('#gNext');

    main.onclick = function (e) {
      if (e.target.closest('.g-nav')) return;   // 点箭头不算缩放
      main.classList.toggle('is-zoom');
    };

    /* 只加载当前图及相邻一张（主图 + 缩略图），其余等翻到再取 */
    function loadAround(i) {
      var lo = Math.max(0, i - 1), hi = Math.min(imgs.length - 1, i + 1);
      for (var k = lo; k <= hi; k++) {
        if (track && track.children[k]) loadImg(track.children[k]);
        if (thumbs && thumbs.children[k]) loadImg(thumbs.children[k].querySelector('img'));
      }
    }

    /* 把轨道滚到第 i 张（smooth），滚动事件里会自动同步计数器和缩略图 */
    function goSlide(i) {
      if (!track) return;
      cur = Math.max(0, Math.min(imgs.length - 1, i));
      loadAround(cur);
      track.scrollTo({ left: cur * track.clientWidth, behavior: 'smooth' });
    }

    function syncSlide() {
      if (!track) return;
      var w = Math.max(1, track.clientWidth);
      var i = Math.round(track.scrollLeft / w);
      if (i !== cur) cur = Math.max(0, Math.min(imgs.length - 1, i));
      loadAround(cur);
      if (gCount) gCount.textContent = t('gallery.of', { a: cur + 1, b: imgs.length });
      if (thumbs) $$('button', thumbs).forEach(function (x, idx) {
        x.classList.toggle('is-active', idx === cur);
      });
      if (gPrev) gPrev.disabled = cur <= 0;
      if (gNext) gNext.disabled = cur >= imgs.length - 1;
    }

    if (track) {
      track.addEventListener('scroll', function () { requestAnimationFrame(syncSlide); }, { passive: true });
      track.addEventListener('keydown', function () {}); // 防止滚动容器抢焦点后失灵
      window.addEventListener('resize', function () {
        track.scrollTo({ left: cur * track.clientWidth });
      });
    }
    if (gPrev) gPrev.onclick = function () { main.classList.remove('is-zoom'); goSlide(cur - 1); };
    if (gNext) gNext.onclick = function () { main.classList.remove('is-zoom'); goSlide(cur + 1); };
    if (thumbs) {
      thumbs.onclick = function (e) {
        var b = e.target.closest('button[data-i]');
        if (!b) return;
        main.classList.remove('is-zoom');
        goSlide(Number(b.dataset.i));
      };
    }
    /* 键盘左右键翻图（弹窗打开时） */
    galleryKeys = function (e) {
      if ($('#modal').hidden) return;
      if (e.key === 'ArrowLeft') goSlide(cur - 1);
      else if (e.key === 'ArrowRight') goSlide(cur + 1);
    };
    document.addEventListener('keydown', galleryKeys);
    syncSlide();
    if (imgs.length > 1) syncSlide();  // 布局稳定后再同步一次宽度
    $$('[data-size]', $('#modalBody')).forEach(function (b) {
      b.onclick = function () {
        MODAL.size = b.dataset.size;
        $$('[data-size]', $('#modalBody')).forEach(function (x) { x.classList.toggle('is-active', x === b); });
        $('#sizeEcho').textContent = MODAL.size;
      };
    });
    $$('[data-color]', $('#modalBody')).forEach(function (b) {
      b.onclick = function () {
        MODAL.color = b.dataset.color;
        $$('[data-color]', $('#modalBody')).forEach(function (x) { x.classList.toggle('is-active', x === b); });
        $('#colorEcho').textContent = MODAL.color;
      };
    });
    var fb = $('#favBtn');
    fb.classList.toggle('is-on', STATE.favs.indexOf(p.id) >= 0);
    fb.onclick = function () {
      toggleFav(p.id);
      fb.classList.toggle('is-on', STATE.favs.indexOf(p.id) >= 0);
      var c = $('#grid').querySelector('[data-fav="' + p.id + '"]');
      if (c) c.classList.toggle('is-on', STATE.favs.indexOf(p.id) >= 0);
    };
    $('#askBtn').onclick = function () {
      if (hasContact()) openContact(askText);
      else copy(askText, t('toast.copied'));
    };

    $('#modal').hidden = false;
    document.body.style.overflow = 'hidden';
    history.replaceState(null, '', location.pathname + location.search + '#p=' + encodeURIComponent(id));
  }

  function closeModal() {
    $('#modal').hidden = true;
    document.body.style.overflow = '';
    if (galleryKeys) { document.removeEventListener('keydown', galleryKeys); galleryKeys = null; }
    if (location.hash.indexOf('#p=') === 0) {
      history.replaceState(null, '', location.pathname + location.search + (STATE.cat !== 'all' ? '#' + STATE.cat : ''));
    }
  }

  function toggleFav(id) {
    var i = STATE.favs.indexOf(id);
    if (i < 0) { STATE.favs.push(id); toast(t('toast.favAdd')); }
    else { STATE.favs.splice(i, 1); toast(t('toast.favDel')); }
    writeFavs();
    if (STATE.favOnly) renderGrid();
  }

  /* ============================== 联系弹层 ============================== */
  function waLink(v) {
    var d = String(v || '').replace(/[^\d]/g, '');
    return d ? 'https://wa.me/' + d : '';
  }

  function openContact(pretext) {
    var c = STATE.data.shop.contact || {};
    var en = STATE.lang === 'en';
    var qr = safeSrc(c.wechatQr);

    var rows = [];
    if (c.wechat) rows.push([en ? 'WeChat' : '微信号', c.wechat, '']);
    if (c.whatsapp) rows.push(['WhatsApp', c.whatsapp, waLink(c.whatsapp)]);
    if (c.phone) rows.push([en ? 'Phone' : '电话', c.phone, 'tel:' + String(c.phone).replace(/[^\d+]/g, '')]);
    if (c.email) rows.push([en ? 'Email' : '邮箱', c.email, 'mailto:' + c.email]);
    var hrs = pick(c, 'workingHours');
    if (hrs) rows.push([t('contact.hours'), hrs, '']);

    $('#contactBody').innerHTML =
      '<h3>' + esc(pair(c.title, c.titleEn) || t('contact.title')) + '</h3>' +
      '<div class="sub">' + esc(pair(c.note, c.noteEn) || t('contact.sub')) + '</div>' +
      '<div class="qr">' + (qr ? '<img src="' + escA(qr) + '" alt="QR">' : t('contact.qrPh')) + '</div>' +
      (rows.length ? '<div class="contact-rows">' + rows.map(function (r) {
        if (r[2]) {
          return '<a class="contact-row" href="' + escA(r[2]) + '"' + (/^https?:/.test(r[2]) ? ' target="_blank" rel="noopener"' : '') + '>' +
              '<span class="k">' + esc(r[0]) + '</span><span class="v">' + esc(r[1]) + '</span>' +
              '<span class="copy">' + t('contact.open') + '</span></a>';
        }
        return '<button class="contact-row" data-copy="' + escA(r[1]) + '">' +
          '<span class="k">' + esc(r[0]) + '</span><span class="v">' + esc(r[1]) + '</span>' +
          '<span class="copy">' + t('contact.copy') + '</span></button>';
      }).join('') + '</div>' : '') +
      (pretext ? '<div class="contact-note">' + esc(pretext) + '</div>' : '') +
      (pretext ? '<button class="btn btn-primary btn-block" style="margin-top:16px" id="copyPre">' + t('contact.copyPre') + '</button>' : '');

    $$('[data-copy]', $('#contactBody')).forEach(function (b) {
      b.onclick = function () { copy(b.dataset.copy, t('toast.copied')); };
    });
    var cp = $('#copyPre');
    if (cp) cp.onclick = function () { copy(pretext, t('toast.copied')); };

    $('#contact').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeContact() {
    $('#contact').hidden = true;
    document.body.style.overflow = '';
  }

  function copy(text, msg) {
    var done = function () { toast(msg || t('toast.copied')); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text, done); });
    } else { legacyCopy(text, done); }
  }
  function legacyCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) { toast(t('toast.copyFail')); }
    document.body.removeChild(ta);
  }

  var toastTimer;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 1900);
  }

  /* ============================== 语言切换 ============================== */
  function setLang(lang, announce) {
    if (lang !== 'zh' && lang !== 'en') return;
    var changed = STATE.lang !== lang;
    STATE.lang = lang;
    saveLang();
    $('#modal').hidden = true;
    $('#contact').hidden = true;
    document.body.style.overflow = '';
    if (STATE.data) {
      applyStaticI18n();
      renderChrome();
      renderGrid();
      syncMeta();
    }
    if (changed && announce !== false) toast(t(lang === 'en' ? 'toast.langEn' : 'toast.langZh'));
  }

  /* ============================== 事件绑定 ============================== */
  function bind() {
    document.addEventListener('error', function (e) {
      var el = e.target;
      if (el && el.tagName === 'IMG' && !el.dataset.fbDone) {
        el.dataset.fbDone = '1';
        el.src = fallbackImg();
      }
    }, true);

    /* 悬停图按需：鼠标移到卡片上时才加载第二张图 */
    if (CAN_HOVER) {
      document.addEventListener('mouseover', function (e) {
        var card = e.target.closest('.card');
        if (!card) return;
        loadImg(card.querySelector('.card-media img.alt'));
      }, { passive: true });
    }

    document.addEventListener('click', function (e) {
      if (e.target.closest('#langBtn')) { setLang(STATE.lang === 'zh' ? 'en' : 'zh'); return; }

      var a = e.target.closest('[data-cat]');
      if (a) {
        var c = a.dataset.cat;
        if (location.hash !== '#' + c) location.hash = '#' + c;
        else applyCat(c);
        if ($('#nav').classList.contains('is-open')) $('#nav').classList.remove('is-open');
        e.preventDefault();
        return;
      }
      var f = e.target.closest('[data-fav]');
      if (f) { e.stopPropagation(); toggleFav(f.dataset.fav); return; }

      var card = e.target.closest('.card');
      if (card) { openDetail(card.dataset.id); return; }
      if (e.target.closest('#contactBtn') || e.target.closest('#contactBtn2') || e.target.closest('#footContactBtn')) { openContact(''); }
    });

    $('#chips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      var c = b.dataset.cat;
      if (location.hash !== '#' + c) location.hash = '#' + c; else applyCat(c);
    });

    $('#q').addEventListener('input', function () {
      STATE.kw = this.value;
      STATE.page = 1;
      renderGrid();
      $('#clearQ').hidden = !this.value;
    });
    $('#clearQ').onclick = function () {
      $('#q').value = ''; STATE.kw = ''; STATE.page = 1;
      this.hidden = true; renderGrid();
    };
    $('#searchBtn').onclick = function () {
      var row = $('#searchRow');
      row.classList.toggle('is-open');
      if (row.classList.contains('is-open')) $('#q').focus();
      else { $('#q').value = ''; $('#clearQ').hidden = true; if (STATE.kw) { STATE.kw = ''; STATE.page = 1; renderGrid(); } }
    };

    $('#sort').addEventListener('change', function () {
      STATE.sort = this.value; STATE.page = 1; renderGrid();
    });

    $('#favToggle').onclick = function () {
      STATE.favOnly = !STATE.favOnly;
      this.classList.toggle('is-on', STATE.favOnly);
      renderGrid();
    };

    $('#menuBtn').onclick = function () {
      var nav = $('#nav');
      nav.classList.toggle('is-open');
      if (nav.classList.contains('is-open')) {
        // 手机菜单是固定定位的，公告条会让页头变高，展开时对齐到页头底部
        nav.style.top = document.querySelector('.site-header').getBoundingClientRect().bottom + 'px';
      }
    };

    $('#modalBg').onclick = closeModal;
    $('#modalClose').onclick = closeModal;
    $('#contactBg').onclick = closeContact;
    $('#contactClose').onclick = closeContact;
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); closeContact(); $('#nav').classList.remove('is-open'); }
    });

    var onScroll = function () {
      $('.site-header').classList.toggle('is-stuck', window.scrollY > 8);
      $('#toTop').classList.toggle('is-on', window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    $('#toTop').onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };

    $('#pager').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-page]');
      if (!b || b.disabled) return;
      gotoPage(Number(b.dataset.page));
    });
    window.addEventListener('hashchange', onHash);
  }

  function applyCat(c) {
    STATE.cat = c || 'all';
    STATE.page = 1;
    ensureCatLoaded(STATE.cat);        /* 这一类的片还没到就先取，别让用户看空页 */
    renderChrome();
    renderGrid();
    var anchor = $('#products').offsetTop - 80;
    window.scrollTo({ top: anchor < 0 ? 0 : anchor, behavior: 'smooth' });
  }

  function onHash() {
    var h = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    if (h.indexOf('p=') === 0) { openDetail(h.slice(2)); return; }
    if (!h) return;
    if (h === 'all') { applyCat('all'); return; }
    /* 只有真实存在的分类 id 才切换过滤；#products、#contact 这类
       页面锚点只负责滚动定位，绝不能当成分类（否则清单会变空） */
    var isCat = STATE.data.categories.some(function (x) { return x.id === h; });
    if (isCat) applyCat(h);
  }

  /* ====================== 分片数据（商品上万件时用） =====================
     商品多的时候 products.js 只存店铺信息 + 分片清单（data/p/000.js…），
     首屏只加载第一片，剩下的在后台按顺序补上，用户几乎无感。            */
  var CHUNK_CACHE = {};

  function loadChunk(meta, i) {
    var has = (window.SHOP_CHUNKS || {})[i];
    if (has) return Promise.resolve(has);
    if (CHUNK_CACHE[i]) return CHUNK_CACHE[i];
    var pr = new Promise(function (resolve, reject) {
      var rel = (meta.chunks || [])[i];
      if (!rel) { resolve([]); return; }
      var s = document.createElement('script');
      s.async = true;
      s.src = './data/' + rel;
      s.onload = function () { resolve((window.SHOP_CHUNKS || {})[i] || []); };
      s.onerror = function () { reject(new Error('chunk ' + i)); };
      document.head.appendChild(s);
    });
    CHUNK_CACHE[i] = pr;
    return pr;
  }

  /* 点了某个分类，但这一类的商品还在后面的分片里 → 不等后台按序排队，
     直接并发插队把含这一类的片先取回来，同时让后台补片暂停让路。
     索引里的 catChunks 告诉我们每个分类落在哪几片。 */
  function ensureCatLoaded(cat) {
    var meta = STATE.raw;
    if (!meta || !meta.chunked || STATE.chunkAllDone) return;
    if (!cat || cat === 'all') return;
    var idxs = (STATE.catChunks || {})[cat] || [];
    if (!idxs.length || STATE.catLoading[cat]) return;
    STATE.catLoading[cat] = true;
    STATE.priorityActive++;
    STATE.bgPaused = true;

    var pending = 0;
    function release() {
      STATE.catLoading[cat] = false;
      STATE.priorityActive = Math.max(0, STATE.priorityActive - 1);
      if (STATE.priorityActive === 0) {
        STATE.bgPaused = false;
        if (STATE.resumeBg) STATE.resumeBg();
      }
    }
    idxs.forEach(function (cur) {
      if (STATE.mergedChunks[cur]) return;
      pending++;
      loadChunk(meta, cur).then(function (arr) {
        mergeChunk(arr, cur);
        scheduleRefresh(true);
      }).catch(function () {
        /* 单片失败稍后重试一次，仍失败也不让整体卡住 */
        return new Promise(function (res) {
          setTimeout(function () {
            loadChunk(meta, cur).then(function (arr) {
              mergeChunk(arr, cur);
              scheduleRefresh(true);
            }).catch(function () {}).then(res);
          }, 300);
        });
      }).then(function () {
        pending--;
        if (pending <= 0) release();
      });
    });
    if (pending === 0) release();
  }

  /* 合并完一片要刷新界面：数量、分类数字、分页、当前页内容。
     当前页的商品没变就只改文字，不重建卡片（避免图片闪、也省性能）。 */
  var mergeTimer = 0;

  function pageSig() {
    var out = [];
    var cards = document.querySelectorAll('#grid .card');
    for (var i = 0; i < cards.length; i++) out.push(cards[i].getAttribute('data-id'));
    return out.join('|');
  }

  function refreshMerged() {
    mergeTimer = 0;
    if (!STATE.data) return;
    var list = visible();
    var pages = Math.max(1, Math.ceil(list.length / STATE.perPage));
    if (STATE.page > pages) STATE.page = pages;
    var start = (STATE.page - 1) * STATE.perPage;
    var want = list.slice(start, start + STATE.perPage).map(function (p) { return p.id; }).join('|');
    updateCountText(list.length);
    renderChips();
    renderNav();
    renderHeroStats();
    renderPager(pagerTotal(list.length));
    if (want !== pageSig()) renderGrid();
  }

  function scheduleRefresh(now) {
    if (now) {
      if (mergeTimer) { clearTimeout(mergeTimer); mergeTimer = 0; }
      refreshMerged();
      return;
    }
    if (mergeTimer) return;
    /* 后台并发补片时降低重排频率，避免每合一片就给上万件商品重排；
       全部到齐时 scheduleRefresh(true) 会立即按最终结果强制刷一次 */
    mergeTimer = setTimeout(refreshMerged, 180);
  }

  function mergeChunk(items, idx) {
    /* 同一片可能被「后台补片」和「点分类后的优先加载」同时拿到，
       这里按片号去重，否则商品会在列表里出现两遍。 */
    if (idx != null) {
      if (STATE.mergedChunks[idx]) return;
      STATE.mergedChunks[idx] = true;
    }
    if (!items || !items.length) return;
    STATE.rawProducts = STATE.rawProducts.concat(items);
    /* 只规范化新来的这一片再拼到尾部，不用每次把已有商品全部重算 */
    var nd = normalize({
      shop: STATE.raw.shop,
      categories: STATE.raw.categories,
      products: items,
      updatedAt: STATE.raw.updatedAt
    });
    STATE.data.products = STATE.data.products.concat(nd.products);
    scheduleRefresh();
  }

  function bootChunked(meta) {
    var lang = readLang();
    showLoadingHint();
    loadChunk(meta, 0).then(function (first) {
      var data = {};
      Object.keys(meta).forEach(function (k) { data[k] = meta[k]; });
      data.products = first || [];
      STATE.mergedChunks[0] = true;
      boot(data, lang);
      var n = (meta.chunks || []).length;
      if (n <= 1) { STATE.chunkAllDone = true; return; }

      /* 首屏已出，其余分片用小并发同时拉取（原来是 1 片 1 片串行，37 片要等很久）。
         点分类优先加载时通过 STATE.bgPaused 暂停后台新请求、把带宽让给目标分类；
         合并按片号去重，顺序无关；全部到齐后强制按最终结果重排一次。 */
      var CONC = 4;                /* 同时最多 4 个分片请求 */
      var nextIdx = 1;
      var active = 0;
      var done = 0;
      function allDone() {
        STATE.chunkAllDone = true;
        STATE.bgPaused = false;
        scheduleRefresh(true);       /* 全部到齐，强制按最终结果重排一次 */
        if (STATE.pendingDetail) {
          var want = STATE.pendingDetail;
          STATE.pendingDetail = '';
          openDetail(want);
        }
      }
      function pump() {
        while (!STATE.bgPaused && active < CONC && nextIdx < n) {
          (function (cur) {
            active++;
            loadChunk(meta, cur).then(function (arr) {
              mergeChunk(arr, cur);
            }).catch(function () {
              /* 单片失败只重试这一片，不影响其它分片 */
              return new Promise(function (res) {
                setTimeout(function () {
                  loadChunk(meta, cur).then(function (arr) {
                    mergeChunk(arr, cur);
                  }).catch(function () {}).then(res);
                }, 400);
              });
            }).then(function () {
              active--;
              done++;
              if (done >= n - 1) allDone();
              else pump();
            });
          })(nextIdx++);
        }
      }
      STATE.resumeBg = pump;
      setTimeout(pump, 120);
    }).catch(function () { fail(); });
  }

  /* ============================== 启动 ================================== */
  function boot(data, lang) {
    STATE.lang = lang || readLang();
    STATE.raw = data;
    STATE.total = Number(data.total) || 0;
    STATE.catCounts = (data.catCounts && typeof data.catCounts === 'object') ? data.catCounts : null;
    STATE.catChunks = (data.catChunks && typeof data.catChunks === 'object') ? data.catChunks : null;
    STATE.rawProducts = (Array.isArray(data.products) ? data.products : []).slice();
    STATE.data = normalize(data);
    if (!langEnabled() && STATE.lang === 'en') STATE.lang = STATE.data.shop.i18n.default || 'zh';
    STATE.favs = readFavs();
    applyTheme(STATE.data.shop.theme);
    applyStaticI18n();
    renderChrome();
    writeFavs();
    bind();
    renderGrid();
    syncMeta();
    $('#loading').hidden = true;
    onHash();
  }

  function showLoadingHint() {
    var ct = $('#countText');
    if (ct && !ct.textContent) ct.textContent = t('load.hint');
  }

  function fail() {
    $('#loading').hidden = true;
    var ct = $('#countText');
    if (ct) ct.textContent = '';
    var e = $('#empty');
    e.hidden = false;
    e.innerHTML =
      '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v5"/><circle cx="12" cy="16.5" r=".6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="9"/></svg>' +
      '<h3>' + t('load.fail') + '</h3>' +
      '<p>' + t('load.fail.hint') + '</p>' +
      '<button class="btn btn-ghost btn-sm" id="retryLoad">' + t('load.retry') + '</button>';
    var b = $('#retryLoad');
    if (b) b.onclick = function () { location.reload(); };
  }

  function bannerPreview() {
    var b = document.createElement('div');
    b.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:500;' +
      'background:#b0855b;color:#fff;font-size:12.5px;padding:9px 18px;border-radius:999px;' +
      'box-shadow:0 8px 28px rgba(0,0,0,.2);letter-spacing:.02em;max-width:88vw;text-align:center';
    b.textContent = t('toast.preview');
    document.body.appendChild(b);
    setTimeout(function () { b.style.transition = 'opacity .4s'; b.style.opacity = '0'; }, 5200);
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 5800);
  }

  function start() {
    if (/[?&]preview=1/.test(location.search)) {
      try {
        var pv = localStorage.getItem('shop_preview');
        if (pv) { boot(JSON.parse(pv)); bannerPreview(); return; }
      } catch (e) {}
    }
    if (window.SHOP_DATA) {
      if (window.SHOP_DATA.chunked) { bootChunked(window.SHOP_DATA); return; }
      boot(window.SHOP_DATA); return;
    }
    fetch('./data/products.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('404'); return r.json(); })
      .then(function (j) { boot(j); })
      .catch(function () {
        if (window.SHOP_DATA_FALLBACK) { boot(window.SHOP_DATA_FALLBACK); return; }
        boot(DEFAULT_DATA);
        fail();
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
