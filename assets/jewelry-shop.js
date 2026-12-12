// 澄石ジュエリー（制作サンプル）: 商品一覧・商品詳細・お気に入り・カート・購入手続きの見本。
// 注文・決済・予約はどこにも送信しません。カートとお気に入りだけ、この端末のブラウザに保存します。
(function () {
  'use strict';
  var IMG = '../../assets/img/jewelry/';
  var CATS = { ring: 'リング', necklace: 'ネックレス', earring: 'ピアス', bridal: 'ブライダル' };
  var STOCK_SIZES = [9, 10, 11, 12, 13];
  // Shopify の練習用ストア（開発ストア）につなぐ設定。両方を入れると、カートに「Shopifyの決済画面で試す」が出ます。
  // token は Storefront API の公開用トークン（ページに載せてよい種類のもの）です。
  var SHOP = { domain: '', token: '', api: '2026-10' };

  // opt: ring=サイズ, ring-e=サイズ+刻印, chain=チェーン長, pair=サイズ×2+刻印, none
  var P = [
    { id: 'r1', cat: 'ring', name: 'K18 一粒ダイヤモンドリング', sub: '0.30ct', price: 198000, badge: '人気', added: 3, opt: 'ring', metal: 'K18イエローゴールド', stone: 'ダイヤモンド 0.30ct（Fカラー・VS1・3EX）', width: '約1.6mm', paper: '鑑定書・保証書', desc: '石を低めに留めて、服や手袋に引っかかりにくくした一粒リング。毎日つけても指になじむ、細身の腕に仕上げました。' },
    { id: 'r2', cat: 'ring', name: 'K18 ハーフエタニティリング', sub: '0.50ct', price: 286000, added: 6, opt: 'ring', metal: 'K18イエローゴールド', stone: 'ダイヤモンド 計0.50ct（11石）', width: '約2.4mm', paper: '鑑定書・保証書', desc: '正面に11石のダイヤモンドを並べたエタニティ。重ねづけにも、一本でも映える幅にしています。' },
    { id: 'r3', cat: 'ring', name: 'Pt950 サファイア ヘイローリング', sub: '1.20ct', price: 242000, added: 8, opt: 'ring', metal: 'プラチナ950', stone: 'サファイア 1.20ct／ダイヤモンド 計0.28ct', width: '約2.0mm', paper: '鑑別書・保証書', desc: '深い青のオーバルサファイアを、小さなダイヤモンドでぐるりと囲みました。手元の印象がきりっと締まるリングです。' },
    { id: 'r4', cat: 'ring', name: 'K18PG ルビーリング', sub: '0.80ct', price: 168000, badge: 'NEW', added: 1, opt: 'ring', metal: 'K18ピンクゴールド', stone: 'ルビー 0.80ct（クッションカット）', width: '約1.8mm', paper: '鑑別書・保証書', desc: '赤の濃いルビーを、肌なじみのよいピンクゴールドで。指先に血色を足してくれる、華やかな一本です。' },
    { id: 'r5', cat: 'ring', name: 'K18 槌目（つちめ）リング', sub: '幅6mm', price: 88000, added: 10, opt: 'ring-e', metal: 'K18イエローゴールド', stone: 'なし', width: '約6.0mm', paper: '保証書', desc: '金槌で一打ずつ表情をつけた幅広リング。光の当たり方で、面ごとにきらめきが変わります。刻印もできます。' },
    { id: 'r6', cat: 'ring', name: 'K18 あこや真珠リング', sub: '7.0mm', price: 74800, added: 7, opt: 'ring', metal: 'K18イエローゴールド', stone: 'あこや真珠 7.0mm／ダイヤモンド 計0.02ct', width: '約1.5mm', paper: '保証書', desc: '照りの強いあこや真珠を一粒。両脇の小さなダイヤが、真珠の白さを引き立てます。' },
    { id: 'n1', cat: 'necklace', name: 'K18 一粒ダイヤモンドネックレス', sub: '0.20ct', price: 132000, badge: '人気', added: 4, opt: 'chain', lengths: [40, 45], metal: 'K18イエローゴールド', stone: 'ダイヤモンド 0.20ct（Gカラー・VS2・3EX）', width: 'チェーン 約0.8mm', paper: '鑑定書・保証書', desc: 'ダイヤモンドを金の縁で包むように留めた、なめらかな一粒ネックレス。鎖骨の間で、静かに光ります。' },
    { id: 'n2', cat: 'necklace', name: 'Pt950 ダイヤモンド ラインネックレス', sub: '計1.00ct', price: 385000, added: 9, opt: 'chain', lengths: [40, 45], metal: 'プラチナ950', stone: 'ダイヤモンド 計1.00ct（7石）', width: 'チェーン 約1.0mm', paper: '鑑定書・保証書', desc: '大きさを少しずつ変えた7石のダイヤモンドが、首元にやわらかな弧を描きます。式典やお祝いの席にも。' },
    { id: 'n3', cat: 'necklace', name: 'あこや真珠ネックレス', sub: '7.5〜8.0mm', price: 220000, added: 11, opt: 'chain', lengths: [42], metal: 'K18イエローゴールド（留め具）', stone: 'あこや真珠 7.5〜8.0mm', width: '長さ 約42cm', paper: '真珠鑑別書・保証書', desc: '冠婚葬祭にも普段にも使える、長く頼れる一連。巻きの厚い真珠を選んでいます。' },
    { id: 'n4', cat: 'necklace', name: 'K18 エメラルド ペンダント', sub: '0.60ct', price: 176000, added: 5, opt: 'chain', lengths: [40, 45], metal: 'K18イエローゴールド', stone: 'エメラルド 0.60ct／ダイヤモンド 計0.10ct', width: 'チェーン 約0.8mm', paper: '鑑別書・保証書', desc: '澄んだ緑のエメラルドカットを、小さなダイヤモンドで縁取りました。5月の誕生石です。' },
    { id: 'n5', cat: 'necklace', name: 'K18 ベネチアンチェーン', sub: '45cm', price: 96800, added: 12, opt: 'chain', lengths: [40, 45, 50], metal: 'K18イエローゴールド', stone: 'なし', width: 'チェーン 約1.0mm', paper: '保証書', desc: '細かな四角いコマがつながる、ねじれにくいチェーン。お手持ちのペンダントトップにも合わせられます。' },
    { id: 'n6', cat: 'necklace', name: 'K18 ムーンストーン ペンダント', sub: '6mm', price: 58300, badge: 'NEW', added: 2, opt: 'chain', lengths: [40, 45], metal: 'K18イエローゴールド', stone: 'レインボームーンストーン 6mm', width: 'チェーン 約0.7mm', paper: '鑑別書・保証書', desc: '角度によって青い光が浮かぶムーンストーン。6月の誕生石で、はじめての宝石にも選ばれています。' },
    { id: 'e1', cat: 'earring', name: 'K18 ダイヤモンド スタッドピアス', sub: '計0.40ct', price: 154000, badge: '人気', added: 6, opt: 'none', metal: 'K18イエローゴールド', stone: 'ダイヤモンド 計0.40ct（0.20ct×2）', width: '石の直径 約3.8mm', paper: '鑑定書・保証書', desc: '左右でそろえた一粒ダイヤのピアス。キャッチは外れにくいダブルロックです。' },
    { id: 'e2', cat: 'earring', name: 'あこや真珠 スタッドピアス', sub: '8.0mm', price: 49500, added: 10, opt: 'none', metal: 'K18イエローゴールド', stone: 'あこや真珠 8.0mm', width: '真珠の直径 約8.0mm', paper: '保証書', desc: '照りと形のそろった真珠を一対に。顔まわりをぱっと明るくしてくれます。' },
    { id: 'e3', cat: 'earring', name: 'K18 フープピアス', sub: '直径25mm', price: 82500, added: 8, opt: 'none', metal: 'K18イエローゴールド', stone: 'なし', width: '太さ 約3.0mm', paper: '保証書', desc: 'ふっくらとした太さのフープ。中が空洞なので、見た目より軽くつけられます。' },
    { id: 'e4', cat: 'earring', name: 'K18 サファイア ドロップピアス', sub: '計1.00ct', price: 128000, badge: 'NEW', added: 1, opt: 'none', metal: 'K18イエローゴールド', stone: 'サファイア 計1.00ct／ダイヤモンド 計0.06ct', width: '全長 約14mm', paper: '鑑別書・保証書', desc: '小さなダイヤの下で、しずく形のサファイアが揺れるピアス。9月の誕生石です。' },
    { id: 'e5', cat: 'earring', name: 'Pt950 ダイヤモンド ドロップピアス', sub: '計0.60ct', price: 198000, added: 9, opt: 'none', metal: 'プラチナ950', stone: 'ダイヤモンド 計0.60ct（8石）', width: '全長 約30mm', paper: '鑑定書・保証書', desc: '4つのダイヤモンドが縦に連なり、動くたびに光がこぼれます。お祝いの席に。' },
    { id: 'e6', cat: 'earring', name: 'K18 タンザナイト ピアス', sub: '計1.00ct', price: 92400, added: 5, opt: 'none', metal: 'K18イエローゴールド', stone: 'タンザナイト 計1.00ct', width: '石の大きさ 約6×4mm', paper: '鑑別書・保証書', desc: '青と紫が入りまじる、12月の誕生石タンザナイト。ネジ式キャッチで落ちにくくしています。' },
    { id: 'b1', cat: 'bridal', name: '婚約指輪 ソリティア', sub: 'Pt950・0.30ct', price: 385000, badge: '人気', added: 7, opt: 'ring-e', order: true, metal: 'プラチナ950', stone: 'ダイヤモンド 0.30ct（Dカラー・VVS1・3EX）', width: '約1.8mm', paper: '鑑定書・保証書', desc: '6本の爪で高く留めた、いちばん王道の婚約指輪。どの角度からも光を集めるよう、石の向きを一本ずつ合わせます。' },
    { id: 'b2', cat: 'bridal', name: '婚約指輪 ヘイロー', sub: 'Pt950・0.30ct', price: 462000, added: 4, opt: 'ring-e', order: true, metal: 'プラチナ950', stone: 'ダイヤモンド 0.30ct／取り巻き 計0.25ct', width: '約2.0mm', paper: '鑑定書・保証書', desc: '中石のまわりと腕に小さなダイヤモンドを敷きつめた、華やかなデザイン。中石がひと回り大きく見えます。' },
    { id: 'b3', cat: 'bridal', name: '婚約指輪 ツイスト', sub: 'K18PG・0.25ct', price: 298000, badge: 'NEW', added: 2, opt: 'ring-e', order: true, metal: 'K18ピンクゴールド', stone: 'ダイヤモンド 0.25ct（Eカラー・VS1・3EX）', width: '約1.8mm', paper: '鑑定書・保証書', desc: '2本の線がやさしくねじれて中石へ向かうデザイン。肌になじむピンクゴールドです。' },
    { id: 'b4', cat: 'bridal', name: '結婚指輪 ストレート（1本）', sub: 'Pt950', price: 132000, added: 9, opt: 'ring-e', order: true, metal: 'プラチナ950', stone: 'なし', width: '約2.5mm（男性用3.5mmも選べます）', paper: '保証書', desc: '内側を丸く仕上げた、つけ心地のいいまっすぐな結婚指輪。一生使えるよう厚みをしっかりとっています。' },
    { id: 'b5', cat: 'bridal', name: '結婚指輪 ウェーブ（1本）', sub: 'K18・ダイヤ1石', price: 118000, added: 6, opt: 'ring-e', order: true, metal: 'K18イエローゴールド', stone: 'ダイヤモンド 0.02ct（女性用のみ）', width: '約2.2mm', paper: '保証書', desc: 'ゆるやかなS字のライン。ふたつ並べると、ひとつの流れになります。' },
    { id: 'b6', cat: 'bridal', name: '結婚指輪 コンビ（ペア）', sub: 'Pt950×K18', price: 286000, added: 3, opt: 'pair', order: true, metal: 'プラチナ950・K18イエローゴールド', stone: 'なし', width: '約3.0mm／約4.0mm', paper: '保証書', desc: 'プラチナの中央に、細い金のラインを通したペアリング。ふたり分の価格です。' }
  ];
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });

  // ---------- 小さな道具 ----------
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function yen(n) { return '¥' + n.toLocaleString('ja-JP'); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 保存できなくても動かす */ } }
  // アクセス解析が有効なときだけ、サンプルの操作を「sample_」つきで記録（売上には数えない）
  function track(name, p, qty) { if (window.lunaTrack) window.lunaTrack('sample_' + name, p ? { item_id: p.id, item_name: p.name, value: p.price * (qty || 1), currency: 'JPY' } : {}); }
  function img(p, big) { return IMG + p.id + (big ? '.jpg' : '-s.jpg'); }

  var state = { cat: 'all', price: 'all', sort: 'rec', q: '', favOnly: false };
  var fav = load('sumiishi-fav', []);
  var cart = load('sumiishi-cart', []);
  var recent = load('sumiishi-recent', []);
  var gift = load('sumiishi-gift', { on: false, msg: '' });

  // ---------- 一覧 ----------
  var grid = $('[data-grid]');
  function list() {
    var r = P.filter(function (p) {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (state.favOnly && fav.indexOf(p.id) < 0) return false;
      if (state.price !== 'all') {
        var a = state.price.split('-').map(Number);
        if (p.price < a[0] || p.price >= a[1]) return false;
      }
      if (state.q) {
        var hay = (p.name + p.sub + p.metal + p.stone + CATS[p.cat] + (/真珠/.test(p.stone) ? 'パール pearl' : '') + (/ダイヤ/.test(p.stone) ? 'diamond' : '') + (/プラチナ/.test(p.metal) ? 'pt platinum' : '') + (/K18/.test(p.metal) ? 'ゴールド 金 gold' : '') + (p.cat === 'earring' ? 'イヤリング' : '')).toLowerCase();
        if (hay.indexOf(state.q.toLowerCase()) < 0) return false;
      }
      return true;
    });
    if (state.sort === 'low') r.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === 'high') r.sort(function (a, b) { return b.price - a.price; });
    if (state.sort === 'new') r.sort(function (a, b) { return a.added - b.added; });
    return r;
  }
  function card(p, compact) {
    var on = fav.indexOf(p.id) >= 0;
    return '<article class="card' + (compact ? ' compact' : '') + '">' +
      (compact ? '' : '<button class="fav" type="button" data-fav="' + p.id + '" aria-pressed="' + on + '" aria-label="' + esc(p.name) + 'をお気に入りに' + (on ? '追加済み' : '追加') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg></button>') +
      '<a class="card-link" href="#item-' + p.id + '" data-open="' + p.id + '">' +
      '<div class="ph"><img src="' + img(p) + '" srcset="' + img(p) + ' 480w, ' + img(p, true) + ' 900w" sizes="(max-width: 700px) 46vw, 300px" alt="' + esc(p.name) + '" width="480" height="480" loading="lazy" decoding="async">' +
      (p.badge ? '<span class="badge' + (p.badge === 'NEW' ? ' new' : '') + '">' + p.badge + '</span>' : '') +
      (p.order ? '<span class="badge order">受注生産</span>' : '') + '</div>' +
      '<p class="c-cat">' + CATS[p.cat] + '</p><h3>' + esc(p.name) + ' <span>' + esc(p.sub) + '</span></h3>' +
      '<p class="c-metal">' + esc(p.metal) + '</p>' +
      '<p class="c-price">' + yen(p.price) + '<small>（税込）</small></p></a></article>';
  }
  function render() {
    var r = list();
    grid.innerHTML = r.length ? r.map(function (p) { return card(p); }).join('') :
      '<p class="empty">条件に合う商品がありません。<button class="link" type="button" data-reset>条件をリセット</button></p>';
    var label = state.cat === 'all' ? 'すべて' : CATS[state.cat];
    $('[data-result]').textContent = label + '：' + r.length + '点' + (state.favOnly ? '（お気に入りのみ）' : '') + (state.q ? '（「' + state.q + '」で検索）' : '');
    $$('[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)); });
  }

  function setCat(c) { state.cat = c; render(); }

  // ---------- お気に入り ----------
  function toggleFav(id) {
    var i = fav.indexOf(id);
    if (i >= 0) fav.splice(i, 1); else fav.push(id);
    save('sumiishi-fav', fav);
    updateCounts();
    render();
    var b = pd.open && pd.dataset.id === id && $('.pd-actions [data-fav]', pd);
    if (b) { b.setAttribute('aria-pressed', String(i < 0)); b.textContent = i < 0 ? '♥ お気に入り済み' : '♡ お気に入り'; }
    toast(i >= 0 ? 'お気に入りから外しました' : 'お気に入りに追加しました');
  }

  // ---------- 件数バッジ ----------
  function cartQty() { return cart.reduce(function (s, l) { return s + l.qty; }, 0); }
  function updateCounts() {
    var c = $('[data-cart-count]'); var n = cartQty();
    c.textContent = n; c.hidden = !n;
    $('[data-open-cart]').setAttribute('aria-label', 'カートを見る（' + n + '点）');
    var f = $('[data-fav-count]'); f.textContent = fav.length; f.hidden = !fav.length;
  }

  // ---------- 商品詳細 ----------
  var pd = $('#pd');
  function sizeOptions(sel) {
    var o = '<option value="">選択してください</option>';
    for (var s = 5; s <= 20; s++) o += '<option value="' + s + '"' + (sel == s ? ' selected' : '') + '>' + s + '号' + (STOCK_SIZES.indexOf(s) >= 0 ? '' : '（受注生産）') + '</option>';
    return o;
  }
  function optionFields(p) {
    var h = '';
    if (p.opt === 'ring' || p.opt === 'ring-e') {
      h += '<label class="opt">リングサイズ<span class="req">必須</span><select name="size" required>' + sizeOptions() + '</select></label><button class="link small" type="button" data-open-size>サイズの測り方・サイズ表</button>';
    }
    if (p.opt === 'pair') {
      h += '<div class="field-row"><label class="opt">サイズ（1本目）<span class="req">必須</span><select name="size" required>' + sizeOptions() + '</select></label>' +
        '<label class="opt">サイズ（2本目）<span class="req">必須</span><select name="size2" required>' + sizeOptions() + '</select></label></div><button class="link small" type="button" data-open-size>サイズの測り方・サイズ表</button>';
    }
    if (p.opt === 'chain') {
      h += '<fieldset class="opt chips"><legend>チェーンの長さ</legend>' + p.lengths.map(function (l, i) {
        return '<label><input type="radio" name="length" value="' + l + '"' + (i === p.lengths.length - 1 || l === 45 ? ' checked' : '') + '><span>' + l + 'cm</span></label>';
      }).join('') + '</fieldset>';
    }
    if (p.opt === 'ring-e' || p.opt === 'pair') {
      h += '<label class="opt">刻印（無料・任意）<input name="engrave" maxlength="12" placeholder="例：〇〇 & 〇〇" autocomplete="off"><small>半角英数字・記号で12文字まで。刻印入りの商品は返品できません。</small></label>';
    }
    return h;
  }
  function shipText(p, size, size2) {
    if (p.order) return '受注生産：ご注文から約3〜4週間でお届けします';
    if ((size && STOCK_SIZES.indexOf(Number(size)) < 0) || (size2 && STOCK_SIZES.indexOf(Number(size2)) < 0)) return 'このサイズは受注生産：約3〜4週間でお届けします';
    return '在庫あり：2〜4営業日で発送します';
  }
  function openProduct(id, keepScroll) {
    var p = byId[id]; if (!p) return;
    var on = fav.indexOf(id) >= 0;
    var rel = P.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 4);
    $('[data-pd]').innerHTML =
      '<div class="pd-grid">' +
        '<figure class="pd-ph"><img src="' + img(p, true) + '" alt="' + esc(p.name) + '" width="900" height="900"></figure>' +
        '<div class="pd-info">' +
          '<p class="c-cat">' + CATS[p.cat] + (p.badge ? '<span class="badge inline' + (p.badge === 'NEW' ? ' new' : '') + '">' + p.badge + '</span>' : '') + '</p>' +
          '<h2 id="pd-title">' + esc(p.name) + '<span>' + esc(p.sub) + '</span></h2>' +
          '<p class="pd-price">' + yen(p.price) + '<small>（税込）</small></p>' +
          '<p class="pd-perks">送料無料・ギフトラッピング無料・' + (p.cat === 'bridal' ? 'サイズ直し何度でも無料' : '30日間返品OK') + '</p>' +
          '<p class="pd-desc">' + esc(p.desc) + '</p>' +
          '<form class="pd-form" data-pd-form novalidate>' + optionFields(p) +
            '<div class="qty-row"><span>数量</span><div class="qty"><button type="button" data-q="-1" aria-label="数量を減らす">−</button><input name="qty" value="1" inputmode="numeric" aria-label="数量" readonly><button type="button" data-q="1" aria-label="数量を増やす">＋</button></div></div>' +
            '<p class="ship" data-ship aria-live="polite">' + shipText(p) + '</p>' +
            '<p class="err" data-pd-err role="alert"></p>' +
            '<div class="pd-actions"><button class="btn btn-dark wide" type="submit">カートに入れる</button>' +
            '<button class="btn btn-line-dark icon" type="button" data-fav="' + p.id + '" aria-pressed="' + on + '">' + (on ? '♥ お気に入り済み' : '♡ お気に入り') + '</button></div>' +
          '</form>' +
          '<details open><summary>商品の詳細</summary><dl class="spec"><div><dt>素材</dt><dd>' + esc(p.metal) + '</dd></div><div><dt>石</dt><dd>' + esc(p.stone) + '</dd></div><div><dt>サイズ</dt><dd>' + esc(p.width) + '</dd></div><div><dt>付属品</dt><dd>' + esc(p.paper) + '・専用ケース</dd></div><div><dt>品番</dt><dd>SJ-' + p.id.toUpperCase() + '-2026</dd></div></dl></details>' +
          '<details><summary>お届け・返品について</summary><p>全国送料無料。追跡つきの配送で、受け取りにはサインが必要です。お届けから30日以内・未使用であれば返品できます（刻印入りの商品を除く）。</p></details>' +
          '<details><summary>お手入れ</summary><p>使ったあとは柔らかい布で汗や皮脂をふき取ってください。年に1回、店頭で無料のクリーニングと爪の点検を承ります。</p></details>' +
        '</div>' +
      '</div>' +
      (rel.length ? '<section class="related"><h3>こちらもおすすめ</h3><div class="related-row">' + rel.map(function (x) { return card(x, true); }).join('') + '</div></section>' : '');
    pd.dataset.id = id;
    if (!keepScroll) track('view_item', p);
    if (!pd.open) pd.showModal();
    if (!keepScroll) pd.scrollTop = 0;
    if (location.hash !== '#item-' + id) history.replaceState(null, '', '#item-' + id);
    recent = [id].concat(recent.filter(function (x) { return x !== id; })).slice(0, 6);
    save('sumiishi-recent', recent); renderRecent();
  }
  pd.addEventListener('close', function () {
    if (/^#item-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  });
  pd.addEventListener('change', function (e) {
    var f = e.target.form; if (!f || !f.hasAttribute('data-pd-form')) return;
    var p = byId[pd.dataset.id];
    $('[data-ship]', pd).textContent = shipText(p, f.size && f.size.value, f.size2 && f.size2.value);
  });
  pd.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, p = byId[pd.dataset.id], err = $('[data-pd-err]', pd);
    if ((f.size && !f.size.value) || (f.size2 && !f.size2.value)) { err.textContent = 'リングサイズを選んでください。'; (f.size.value ? f.size2 : f.size).focus(); return; }
    if (f.engrave && f.engrave.value && !/^[\x20-\x7e]*$/.test(f.engrave.value)) { err.textContent = '刻印は半角英数字・記号で入力してください。'; f.engrave.focus(); return; }
    err.textContent = '';
    var opts = {};
    if (f.size) opts.size = f.size.value;
    if (f.size2) opts.size2 = f.size2.value;
    if (f.length) opts.length = f.length.value;
    if (f.engrave && f.engrave.value.trim()) opts.engrave = f.engrave.value.trim();
    addToCart(p.id, opts, Number(f.qty.value) || 1);
    track('add_to_cart', p, Number(f.qty.value) || 1);
    pd.close();
    toast('カートに入れました', true);
  });

  // ---------- カート ----------
  var drawer = $('#cart');
  function key(id, o) { return id + '|' + JSON.stringify(o); }
  function addToCart(id, opts, qty) {
    var k = key(id, opts), line = cart.filter(function (l) { return key(l.id, l.opts) === k; })[0];
    if (line) line.qty = Math.min(5, line.qty + qty); else cart.push({ id: id, opts: opts, qty: Math.min(5, qty) });
    save('sumiishi-cart', cart); updateCounts();
  }
  function optText(o) {
    var t = [];
    if (o.size) t.push('サイズ ' + o.size + '号' + (o.size2 ? '・' + o.size2 + '号' : ''));
    if (o.length) t.push('長さ ' + o.length + 'cm');
    if (o.engrave) t.push('刻印「' + o.engrave + '」');
    return t.join('／');
  }
  function subtotal() { return cart.reduce(function (s, l) { return s + byId[l.id].price * l.qty; }, 0); }
  function renderCart() {
    var body = $('[data-cart-body]'), foot = $('[data-cart-foot]');
    if (!cart.length) {
      body.innerHTML = '<div class="cart-empty"><p>カートに商品はありません。</p><button class="btn btn-dark" type="button" data-close>お買いものを続ける</button></div>';
      foot.innerHTML = ''; return;
    }
    body.innerHTML = '<ul class="lines">' + cart.map(function (l, i) {
      var p = byId[l.id];
      return '<li class="line"><img src="' + img(p) + '" alt="" width="88" height="88"><div><p class="l-name">' + esc(p.name) + ' ' + esc(p.sub) + '</p>' +
        (optText(l.opts) ? '<p class="l-opt">' + esc(optText(l.opts)) + '</p>' : '') +
        '<p class="l-price">' + yen(p.price) + '</p>' +
        '<div class="l-row"><div class="qty small"><button type="button" data-lq="' + i + '" data-d="-1" aria-label="数量を減らす">−</button><input value="' + l.qty + '" aria-label="数量" readonly><button type="button" data-lq="' + i + '" data-d="1" aria-label="数量を増やす">＋</button></div>' +
        '<button class="link small" type="button" data-rm="' + i + '">削除</button></div></div></li>';
    }).join('') + '</ul>' +
      '<div class="gift"><label class="check"><input type="checkbox" data-gift' + (gift.on ? ' checked' : '') + '> ギフトラッピングする（無料）</label>' +
      '<label class="gift-msg"' + (gift.on ? '' : ' hidden') + '>メッセージカード（任意・60文字まで）<textarea data-gift-msg maxlength="60" rows="2">' + esc(gift.msg) + '</textarea></label></div>';
    var sub = subtotal();
    foot.innerHTML = '<dl class="sum"><div><dt>小計</dt><dd>' + yen(sub) + '</dd></div><div><dt>送料</dt><dd>無料</dd></div><div class="total"><dt>合計（税込）</dt><dd>' + yen(sub) + '</dd></div></dl>' +
      '<button class="btn btn-gold wide" type="button" data-checkout>ご購入手続きへ</button><p class="muted center">サンプルのため、実際の決済は行われません</p>' +
      (SHOP.domain && SHOP.token ? '<div class="shopify-demo"><button class="btn btn-line-dark wide" type="button" data-shopify>Shopifyの決済画面で試す（テストモード）</button><p class="muted">Shopifyの練習用ストアにつながります。実際の請求は発生しません。本物のカード番号は入力しないでください。</p><p class="err" data-shopify-err role="alert"></p></div>' : '');
  }
  function openCart() { renderCart(); if (!drawer.open) drawer.showModal(); }
  drawer.addEventListener('click', function (e) {
    var t = e.target.closest('button, input');
    if (!t) return;
    if (t.dataset.lq != null) { var l = cart[t.dataset.lq]; l.qty = Math.max(1, Math.min(5, l.qty + Number(t.dataset.d))); save('sumiishi-cart', cart); updateCounts(); renderCart(); }
    if (t.dataset.rm != null) { cart.splice(Number(t.dataset.rm), 1); save('sumiishi-cart', cart); updateCounts(); renderCart(); }
    if (t.hasAttribute('data-checkout')) { drawer.close(); openCheckout(); }
    if (t.hasAttribute('data-shopify')) shopifyCheckout(t);
  });
  drawer.addEventListener('change', function (e) {
    if (e.target.hasAttribute('data-gift')) { gift.on = e.target.checked; save('sumiishi-gift', gift); $('.gift-msg', drawer).hidden = !gift.on; }
  });
  drawer.addEventListener('input', function (e) {
    if (e.target.hasAttribute('data-gift-msg')) { gift.msg = e.target.value; save('sumiishi-gift', gift); }
  });

  // ---------- Shopify の決済画面につなぐ（テストモード） ----------
  // 商品は Shopify 側でハンドル「sumiishi-（商品ID）」、オプション名「リングサイズ」「チェーンの長さ」で登録してある前提。
  function shopifyQuery(query, variables) {
    return fetch('https://' + SHOP.domain + '/api/' + SHOP.api + '/graphql.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': SHOP.token },
      body: JSON.stringify({ query: query, variables: variables })
    }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { if (j.errors && j.errors.length) throw new Error(j.errors[0].message); return j.data; });
  }
  function shopifyVariant(l) {
    var so = [];
    if (l.opts.size && byId[l.id].opt !== 'pair') so.push({ name: 'リングサイズ', value: l.opts.size + '号' });
    if (l.opts.length) so.push({ name: 'チェーンの長さ', value: l.opts.length + 'cm' });
    var q = so.length
      ? 'query($h:String!,$so:[SelectedOptionInput!]!){product(handle:$h){variantBySelectedOptions(selectedOptions:$so){id}}}'
      : 'query($h:String!){product(handle:$h){variants(first:1){nodes{id}}}}';
    return shopifyQuery(q, { h: 'sumiishi-' + l.id, so: so }).then(function (d) {
      var v = d.product && (so.length ? d.product.variantBySelectedOptions : (d.product.variants.nodes[0] || null));
      if (!v) throw new Error(byId[l.id].name + ' がShopifyに見つかりません');
      var attrs = [];
      if (byId[l.id].opt === 'pair') attrs.push({ key: 'サイズ', value: l.opts.size + '号・' + l.opts.size2 + '号' });
      if (l.opts.engrave) attrs.push({ key: '刻印', value: l.opts.engrave });
      return { merchandiseId: v.id, quantity: l.qty, attributes: attrs };
    });
  }
  function shopifyCheckout(btn) {
    var err = $('[data-shopify-err]', drawer);
    err.textContent = ''; btn.disabled = true; btn.textContent = 'Shopifyにつないでいます…';
    Promise.all(cart.map(shopifyVariant)).then(function (lines) {
      var input = { lines: lines };
      if (gift.on) { input.attributes = [{ key: 'ギフトラッピング', value: 'する' }]; if (gift.msg) input.note = 'メッセージカード：' + gift.msg; }
      return shopifyQuery('mutation($input:CartInput!){cartCreate(input:$input){cart{checkoutUrl} userErrors{message}}}', { input: input });
    }).then(function (d) {
      var r = d.cartCreate;
      if (r.userErrors && r.userErrors.length) throw new Error(r.userErrors[0].message);
      track('shopify_checkout');
      location.href = r.cart.checkoutUrl;
    }).catch(function (e) {
      err.textContent = 'Shopifyにつなげませんでした（' + e.message + '）。';
      btn.disabled = false; btn.textContent = 'Shopifyの決済画面で試す（テストモード）';
    });
  }

  // ---------- 購入手続き（見本） ----------
  var co = $('#co'), form = $('[data-co-form]'), step = 1;
  function fillDates(sel, from) {
    var o = from ? '' : '<option>指定なし</option>', d = new Date(); d.setDate(d.getDate() + (from || 4));
    var w = '日月火水木金土';
    for (var i = 0; i < 14; i++) {
      var t = (d.getMonth() + 1) + '月' + d.getDate() + '日（' + w[d.getDay()] + '）';
      if (!(from && d.getDay() === 3)) o += '<option>' + t + '</option>';
      d.setDate(d.getDate() + 1);
    }
    sel.innerHTML = o;
  }
  function goStep(n) {
    step = n;
    $$('[data-step]', co).forEach(function (f) { f.hidden = Number(f.dataset.step) !== n; });
    $$('[data-step-ind]', co).forEach(function (li) { if (Number(li.dataset.stepInd) === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.classList.toggle('done', Number(li.dataset.stepInd) < n); });
    if (n === 3) review();
    var first = $('[data-step="' + n + '"] input, [data-step="' + n + '"] button', co); if (first) first.focus();
  }
  function review() {
    var f = form, sub = subtotal();
    $('[data-review]', co).innerHTML =
      '<ul class="lines review">' + cart.map(function (l) { var p = byId[l.id]; return '<li class="line"><img src="' + img(p) + '" alt="" width="64" height="64"><div><p class="l-name">' + esc(p.name) + ' ' + esc(p.sub) + ' × ' + l.qty + '</p>' + (optText(l.opts) ? '<p class="l-opt">' + esc(optText(l.opts)) + '</p>' : '') + '</div><p class="l-price">' + yen(p.price * l.qty) + '</p></li>'; }).join('') + '</ul>' +
      '<dl class="sum"><div><dt>お届け先</dt><dd>' + esc(f.name.value) + ' 様<br>〒' + esc(f.zip.value) + ' ' + esc(f.addr.value) + '</dd></div><div><dt>お届け日時</dt><dd>' + esc(f.date.value) + '・' + esc(f.time.value) + '</dd></div><div><dt>お支払い</dt><dd>' + esc(f.pay.value) + '</dd></div><div><dt>ラッピング</dt><dd>' + (gift.on ? 'する' + (gift.msg ? '（メッセージあり）' : '') : 'しない') + '</dd></div><div><dt>送料</dt><dd>無料</dd></div><div class="total"><dt>合計（税込）</dt><dd>' + yen(sub) + '</dd></div></dl>';
  }
  function openCheckout() {
    if (!cart.length) return;
    form.hidden = false; $('[data-done]', co).hidden = true; $('.steps', co).hidden = false;
    fillDates($('[data-dates]', co));
    goStep(1);
    co.showModal();
    track('begin_checkout');
  }
  co.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.hasAttribute('data-next')) {
      if (step === 1) {
        var bad = $$('[data-step="1"] [required]', co).filter(function (i) { return !i.value.trim() || (i.type === 'email' && !/^\S+@\S+$/.test(i.value)); });
        $('[data-err]', co).textContent = bad.length ? '入力されていない項目があります：' + bad.map(function (i) { return i.closest('label').firstChild.textContent; }).join('、') : '';
        $$('[data-step="1"] [required]', co).forEach(function (i) { i.setAttribute('aria-invalid', String(bad.indexOf(i) >= 0)); });
        if (bad.length) { bad[0].focus(); return; }
      }
      goStep(step + 1);
    }
    if (t.hasAttribute('data-prev')) goStep(step - 1);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var no = 'SAMPLE-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    $('[data-order-no]', co).textContent = no;
    form.hidden = true; $('.steps', co).hidden = true; $('[data-done]', co).hidden = false;
    track('purchase');
    form.reset();
    cart = []; save('sumiishi-cart', cart); updateCounts();
    gift = { on: false, msg: '' }; save('sumiishi-gift', gift);
    $('[data-done] button', co).focus();
  });

  // ---------- 来店予約（見本） ----------
  var rv = $('#reserve');
  $('[data-reserve-form]').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    $('[data-reserve-ok]').textContent = f.date.value + ' ' + f.time.value + '〜「' + f.topic.value + '」で承りました（見本のため、実際の予約は行われていません）。';
  });

  // ---------- サイズ表 ----------
  $('[data-size-rows]').innerHTML = (function () {
    var h = ''; for (var s = 5; s <= 20; s++) { var c = 40 + s; h += '<tr' + (STOCK_SIZES.indexOf(s) >= 0 ? ' class="stock"' : '') + '><td>' + s + '号</td><td>' + c + 'mm</td><td>' + (c / Math.PI).toFixed(1) + 'mm</td></tr>'; } return h;
  })();

  // ---------- 最近チェックした商品 ----------
  function renderRecent() {
    var ids = recent.filter(function (id) { return byId[id]; });
    $('[data-recent-wrap]').hidden = !ids.length;
    $('[data-recent]').innerHTML = ids.map(function (id) { return card(byId[id], true); }).join('');
  }

  // ---------- トースト ----------
  var toastEl = $('[data-toast]'), toastTimer;
  function toast(msg, withCart) {
    toastEl.innerHTML = esc(msg) + (withCart ? ' <button type="button" data-open-cart>カートを見る</button>' : '');
    toastEl.hidden = false; toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); setTimeout(function () { toastEl.hidden = true; }, 300); }, 3200);
  }

  // ---------- まとめてクリック処理 ----------
  document.addEventListener('click', function (e) {
    var t = e.target.closest('a, button');
    if (!t) {
      // ダイアログの外側（背景）をクリックしたら閉じる
      if (e.target.tagName === 'DIALOG') e.target.close();
      return;
    }
    if (t.dataset.open) { e.preventDefault(); openProduct(t.dataset.open); return; }
    if (t.dataset.fav) { e.preventDefault(); toggleFav(t.dataset.fav); return; }
    if (t.dataset.cat) { setCat(t.dataset.cat); return; }
    if (t.dataset.goCat) { setCat(t.dataset.goCat); $$('dialog[open]').forEach(function (d) { d.close(); }); return; }
    if (t.hasAttribute('data-close')) { t.closest('dialog').close(); return; }
    if (t.hasAttribute('data-open-cart')) { $$('dialog[open]').forEach(function (d) { if (d !== drawer) d.close(); }); openCart(); return; }
    if (t.hasAttribute('data-open-size')) { $('#size').showModal(); return; }
    if (t.hasAttribute('data-open-law')) { $('#law').showModal(); return; }
    if (t.hasAttribute('data-open-reserve')) { fillDates($('[data-dates-r]'), 3); $('[data-reserve-ok]').textContent = ''; rv.showModal(); return; }
    if (t.hasAttribute('data-reset')) { state = { cat: 'all', price: 'all', sort: state.sort, q: '', favOnly: false }; $('[data-price]').value = 'all'; $('#q').value = ''; $('[data-fav-only]').setAttribute('aria-pressed', 'false'); render(); return; }
    if (t.hasAttribute('data-fav-only')) {
      state.favOnly = !state.favOnly; t.setAttribute('aria-pressed', String(state.favOnly)); render();
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); return;
    }
    if (t.hasAttribute('data-open-search')) { var row = $('.search-row'); row.hidden = !row.hidden; if (!row.hidden) $('#q').focus(); return; }
    if (t.hasAttribute('data-close-search')) { $('.search-row').hidden = true; state.q = ''; $('#q').value = ''; render(); return; }
    if (t.dataset.q) { var i = $('[name="qty"]', pd); i.value = Math.max(1, Math.min(5, Number(i.value) + Number(t.dataset.q))); return; }
  });
  $('[data-price]').addEventListener('change', function (e) { state.price = e.target.value; render(); });
  $('[data-sort]').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  $('#q').addEventListener('input', function (e) { state.q = e.target.value.trim(); render(); });
  $('.search-row').addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); });

  // ---------- 季節の特集（日付で自動的に切り替え） ----------
  function season(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    if ((m === 11) || (m === 12 && day <= 25)) return { eyebrow: 'CHRISTMAS GIFT', nav: 'クリスマス', title: 'クリスマスに贈る、ひと粒の光', lead: '「何を贈ればいいか迷う」という方へ。ご予算から、スタッフがおすすめを選びました。ラッピングとメッセージカードは無料です。', deadline: m === 12 && day > 20 ? 'クリスマス当日のお届けは終了しました。店頭受け取りなら、24日まで当日お渡しできます。' : '在庫品は12月20日までのご注文で、24日までにお届けします。' };
    if (m === 12 || m === 1) return { eyebrow: 'NEW YEAR', nav: 'ギフト', title: '新しい年に、自分へのご褒美を', lead: '一年がんばった自分へ。毎日つけられるジュエリーを、ご予算から選べます。' };
    if (m === 2 || (m === 3 && day <= 14)) return { eyebrow: 'WHITE DAY', nav: 'ホワイトデー', title: 'ホワイトデーのお返しに', lead: '気持ちがきちんと伝わる贈りものを、ご予算から選べます。ラッピングとメッセージカードは無料です。', deadline: '在庫品は3月10日までのご注文で、14日までにお届けします。' };
    return { eyebrow: 'GIFT', nav: 'ギフト', title: '大切な人への贈りもの', lead: '誕生日や記念日に。ご予算から、贈りものにぴったりのジュエリーを選べます。ラッピングとメッセージカードは無料です。' };
  }
  (function () {
    var s = season(new Date());
    $('[data-season-eyebrow]').textContent = s.eyebrow;
    $('[data-season-title]').textContent = s.title;
    $('[data-season-lead]').textContent = s.lead;
    $('[data-season-nav]').textContent = s.nav;
    var dl = $('[data-season-deadline]');
    if (s.deadline) { dl.textContent = s.deadline; dl.hidden = false; }
  })();
  function renderGift(range) {
    var a = range.split('-').map(Number);
    var picks = P.filter(function (p) { return p.cat !== 'bridal' && p.price >= a[0] && p.price < a[1]; })
      .sort(function (x, y) { return x.price - y.price; });
    $('[data-gift-picks]').innerHTML = picks.length ? picks.map(function (p) { return card(p, true); }).join('') : '<p class="muted">このご予算の商品は準備中です。</p>';
    $$('[data-budget]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.budget === range)); });
  }
  renderGift('80000-120000');

  // ---------- 誕生石 ----------
  var BIRTH = [
    ['ガーネット', '実り・友愛', '深い赤', []],
    ['アメシスト', '誠実・心の平和', '澄んだ紫', []],
    ['アクアマリン', '聡明・幸福', '海のような水色', []],
    ['ダイヤモンド', '永遠の絆', '無色の輝き', ['r1', 'n1', 'e1', 'n2']],
    ['エメラルド', '幸運・希望', '鮮やかな緑', ['n4']],
    ['真珠・ムーンストーン', '健康・長寿／愛の予感', '白い照りと青い光', ['n3', 'r6', 'e2', 'n6']],
    ['ルビー', '情熱・勇気', '燃えるような赤', ['r4']],
    ['ペリドット', '夫婦の幸福', '明るい黄緑', []],
    ['サファイア', '誠実・慈愛', '深い青', ['r3', 'e4']],
    ['オパール・トルマリン', '希望・忍耐', '虹色の遊色', []],
    ['トパーズ・シトリン', '友情・希望', '蜂蜜のような黄色', []],
    ['タンザナイト', '誇り高き人', '青紫', ['e6']]
  ];
  $('[data-months]').innerHTML = BIRTH.map(function (b, i) { return '<button type="button" data-month="' + i + '" aria-pressed="false">' + (i + 1) + '月</button>'; }).join('');
  function renderBirth(i) {
    var b = BIRTH[i];
    $$('[data-month]').forEach(function (x) { x.setAttribute('aria-pressed', String(Number(x.dataset.month) === i)); });
    var row = $('[data-months]'), on = $('[data-month="' + i + '"]');
    row.scrollLeft = on.offsetLeft - row.clientWidth / 2 + on.clientWidth / 2;
    $('[data-birth]').innerHTML = '<div class="birth-info"><p class="birth-m">' + (i + 1) + '月の誕生石</p><h3>' + b[0] + '</h3><dl><div><dt>石言葉</dt><dd>' + b[1] + '</dd></div><div><dt>色</dt><dd>' + b[2] + '</dd></div></dl>' +
      (b[3].length ? '<p class="muted">' + b[3].length + '点の商品があります。</p>' : '<p class="muted">いまオンラインでの取り扱いはありません。店頭で石を選んで、リング・ネックレス・ピアスにお仕立てできます（約4〜6週間）。</p><button class="btn btn-dark" type="button" data-open-reserve>オーダーの相談を予約する</button>') + '</div>' +
      (b[3].length ? '<div class="gift-row">' + b[3].map(function (id) { return card(byId[id], true); }).join('') + '</div>' : '');
  }
  renderBirth(new Date().getMonth());
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-budget], [data-month]');
    if (!t) return;
    if (t.dataset.budget) renderGift(t.dataset.budget); else renderBirth(Number(t.dataset.month));
  });

  // ---------- はじめに ----------
  render(); updateCounts(); renderRecent();
  function fromHash() { var m = /^#item-(\w+)$/.exec(location.hash); if (m && byId[m[1]]) openProduct(m[1]); }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
