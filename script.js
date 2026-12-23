/* IzuTech web: language switch (French first, English and Japanese available) and contact form. */
(function () {
  "use strict";

  var EN = {
    "skip": "Skip to content",
    "navLabel": "Main navigation",
    "langAria": "Choose language",
    "nav.offer": "Pricing",
    "nav.work": "Examples",
    "nav.method": "How it works",
    "nav.faq": "Questions",
    "nav.cta": "Get a quote",

    "hero.kicker": "Websites for tradespeople, shops and associations. Based in Pau, on site or remote.",
    "hero.title": "A clear website for your business, online in 5 to 7 working days.",
    "hero.lead": "Your customers look you up on their phone. I build a simple, fast website that shows what you do, where to find you and how to reach you. Fixed price of €490, no compulsory subscription.",
    "hero.cta": "Get a free quote",
    "hero.secondary": "See websites I’ve built",
    "hero.note": "Free quote, no commitment, within one working day.",

    "offer.title": "Pricing",
    "offer.lead": "A fixed price, known from the start. You only pay for the options you need.",
    "offer.main.t": "Essential website",
    "offer.main.d": "Everything you need to be found and contacted.",
    "offer.main.i1": "Up to 5 pages, or a single page with 5 sections",
    "offer.main.i2": "Easy to read and fast on phone, tablet and computer",
    "offer.main.i3": "The essentials for being found on Google: titles, descriptions, opening hours and address",
    "offer.main.i4": "Contact form that sends requests to your email",
    "offer.main.i5": "Hosting included, no yearly fees",
    "offer.main.i6": "A short walkthrough, so you can edit your text and photos yourself",
    "offer.once": "one-time price",
    "pricing.vat": "Net prices: VAT not applicable (French tax code, art. 293 B).",
    "offer.optionsTitle": "Options",
    "offer.o1.t": "Bilingual version",
    "offer.o1.d": "The site in French and a second language.",
    "offer.o2.t": "Online payments",
    "offer.o2.d": "Card payments for memberships, registrations or small sales.",
    "offer.o3.t": "Logo design",
    "offer.o3.d": "A simple logo, delivered in the formats you need.",
    "offer.o4.t": "Updates and support",
    "offer.o4.d": "I make your changes and remind you when your domain name is due for renewal. No commitment.",
    "offer.perMonth": "€30 / month",
    "offer.domain": "The domain name (for example your-business.fr) is not included in these prices. It is registered in your name and usually costs less than €20 a year, paid directly to the company that registers it.",

    "work.title": "Websites I’ve built",
    "work.lead": "Three local organisations, three different needs.",
    "work.visit": "Visit the site",
    "work.w1.kind": "Garden equipment repair, Ariège",
    "work.w1.d": "Services, the villages covered, opening hours and a quote request in a few clicks.",
    "work.w2.kind": "Parents’ association, Lézat-sur-Lèze",
    "work.w2.d": "The year’s events, sign-ups for the dance and useful information for families.",
    "work.w3.kind": "Basketball club, Carla-Bayle",
    "work.w3.d": "Team schedules, membership fees, registrations and the club’s sponsors.",

    "method.title": "How it works",
    "method.s1.t": "We talk it through",
    "method.s1.d": "A call or a meeting to understand your business, your customers and what the site needs to do. You get a fixed quote.",
    "method.s2.t": "I build the site in 5 to 7 working days",
    "method.s2.d": "You send me your text and photos, or we prepare them together.",
    "method.s3.t": "You review it",
    "method.s3.d": "You see the site before it goes live. I make your corrections.",
    "method.s4.t": "Launch and handover",
    "method.s4.d": "The site goes live on your domain name. I show you how to make small changes yourself.",

    "about.title": "Who builds your site",
    "about.role": "IzuTech",
    "about.photoAlt": "Portrait of Izumi Bérat",
    "about.p1": "I’m Izumi Bérat, an engineer. I spent many years in IT and the web, including as Director for Web Initiatives at Columbia University in New York.",
    "about.p2": "Today I build websites for tradespeople, shops and associations. You deal with one person, from the first call to launch, and I answer you directly.",
    "about.p3": "I keep websites simple: you update them in a few minutes, then get back to your work.",
    "about.more": "My main work is automation and custom tools for small businesses: <a href=\"https://izutech.fr/\">izutech.fr</a>.",

    "faq.title": "Questions",
    "faq.q1": "How long does it take?",
    "faq.a1": "5 to 7 working days after our first conversation, once I have your text and photos.",
    "faq.q2": "Can I edit the site myself?",
    "faq.a2": "Yes, for text and photos. I show you how at handover. For bigger changes, I can handle them with the monthly support option, or on a quote.",
    "faq.q3": "Are there yearly costs?",
    "faq.a3": "Hosting is included, with no yearly fees. Only the domain name renews each year, usually for less than €20. It’s in your name: the site belongs to you.",
    "faq.q6": "How does payment work?",
    "faq.a6": "A 30% deposit when you sign the quote, and the rest when the site goes live. For the essential website, that’s €147, then €343.",
    "faq.q7": "With online payments, who pays the card fees?",
    "faq.a7": "Your organisation does, directly to the payment service, which takes them from each transaction. Stripe, for example, charges 1.5% + €0.25 for a standard European card. The account is in your name, and I take no commission.",
    "faq.q4": "What if I have no text or photos?",
    "faq.a4": "We prepare them together after a conversation. A few photos taken with your phone are often enough.",
    "faq.q5": "Will my site be found on Google?",
    "faq.a5": "The site is built so Google can read it well: clear titles, address, opening hours, fast pages. I can’t promise first place, and nobody honestly can.",

    "contact.title": "Let’s talk about your website",
    "contact.lead": "Tell me in a few lines what you do and what the site should show. I’ll send you a free quote within one working day.",
    "contact.or": "Would you rather talk it through?",
    "contact.call": "Book a free 30-minute call",
    "contact.tel": "By phone:",
    "contact.mail": "By email:",

    "form.name": "Your name",
    "form.email": "Your email",
    "form.phone": "Phone",
    "form.business": "Your business",
    "form.optional": "(optional)",
    "form.businessPh": "For example: bakery, garage, sports club",
    "form.message": "Your project",
    "form.messagePh": "What you do, what the site should show, and any options you’re interested in.",
    "form.submit": "Request my quote",
    "form.sending": "Sending…",
    "form.ok": "Thank you. Your request is on its way. You’ll hear from me within one working day.",
    "form.err": "Sending didn’t work. Please write to me directly at contact@izutech.fr.",
    "form.missing": "Please fill in your name, a valid email and your project.",

    "footer.where": "Websites for tradespeople, shops and associations. Pau, France.",
    "footer.ai": "Automation and custom tools for small businesses",
    "footer.seniors": "Tech help for seniors",
    "footer.events": "Event dashboards",
    "footer.legal": "Legal notice and privacy",

    "meta.title": "Websites for tradespeople, shops and associations in Pau · IzuTech",
    "meta.description": "A clear, fast website that works on phones. Fixed price of €490, online in 5 to 7 working days. Based in Pau, working across France."
  };

  var JA = {
    "skip": "本文へ",
    "navLabel": "メインメニュー",
    "langAria": "言語を選ぶ",
    "nav.offer": "料金",
    "nav.work": "制作例",
    "nav.method": "進め方",
    "nav.faq": "よくある質問",
    "nav.cta": "見積を依頼",
    "hero.kicker": "職人・お店・団体のためのウェブサイト。フランス・ポーを拠点に、訪問でもリモートでも対応します。",
    "hero.title": "あなたの仕事が伝わるサイトを、5〜7営業日で公開。",
    "hero.lead": "お客様はスマートフォンであなたを探しています。何をしているのか、どこにあるのか、どう連絡すればよいのかがすぐわかる、シンプルで速いサイトを作ります。料金は490ユーロの固定価格で、月額契約の義務はありません。",
    "hero.cta": "無料見積を依頼する",
    "hero.secondary": "制作したサイトを見る",
    "hero.note": "見積は無料、契約の義務はありません。1営業日以内にお返事します。",
    "offer.title": "料金",
    "offer.lead": "最初からわかる固定価格です。オプションは必要なものだけお選びください。",
    "offer.main.t": "基本サイト",
    "offer.main.d": "見つけてもらい、連絡をもらうために必要なものがそろっています。",
    "offer.main.i1": "5ページまで、または5つのセクションがある1ページ",
    "offer.main.i2": "スマートフォン、タブレット、パソコンで読みやすく、表示も速い",
    "offer.main.i3": "Google で見つけてもらうための基本：タイトル、説明文、営業時間、住所",
    "offer.main.i4": "お問い合わせがメールで届くフォーム",
    "offer.main.i5": "ホスティング込み、年間費用なし",
    "offer.main.i6": "文章や写真をご自分で変更できるよう、使い方をご説明します",
    "offer.once": "一回払い",
    "pricing.vat": "表示価格は付加価値税（TVA）非課税です（フランス一般税法典 第293条B）。",
    "offer.optionsTitle": "オプション",
    "offer.o1.t": "2か国語版",
    "offer.o1.d": "フランス語と、もうひとつの言語のサイト。",
    "offer.o2.t": "オンライン決済",
    "offer.o2.d": "会費、申し込み、少額の販売をカードで支払えるようにします。",
    "offer.o3.t": "ロゴ制作",
    "offer.o3.d": "シンプルなロゴを、必要なファイル形式でお渡しします。",
    "offer.o4.t": "更新とサポート",
    "offer.o4.d": "変更作業を代行し、ドメイン名の更新時期もお知らせします。契約期間の縛りはありません。",
    "offer.perMonth": "月額30ユーロ",
    "offer.domain": "ドメイン名（例：votre-entreprise.fr）は上記の料金に含まれません。お客様の名義で登録し、費用は通常年間20ユーロ未満で、登録会社に直接お支払いいただきます。",
    "work.title": "制作したサイト",
    "work.lead": "地元の3つの事業者・団体、3つの異なるニーズ。",
    "work.visit": "サイトを見る（フランス語）",
    "work.w1.kind": "園芸機械の修理、アリエージュ県",
    "work.w1.d": "サービス内容、対応地域、営業時間、そして数クリックでできる見積依頼。",
    "work.w2.kind": "保護者会、レザ＝シュル＝レーズ",
    "work.w2.d": "年間行事、ダンスパーティーの申し込み、ご家族に役立つ情報。",
    "work.w3.kind": "バスケットボールクラブ、カルラ＝ベル",
    "work.w3.d": "チームの予定、会費、入会申し込み、クラブのスポンサー。",
    "method.title": "進め方",
    "method.s1.t": "まずお話を伺います",
    "method.s1.d": "お電話または対面で、お仕事の内容、お客様、サイトに必要なことを確認し、確定見積をお出しします。",
    "method.s2.t": "5〜7営業日でサイトを制作",
    "method.s2.d": "文章と写真をお送りいただくか、一緒に準備します。",
    "method.s3.t": "ご確認",
    "method.s3.d": "公開前にサイトを見ていただき、ご指摘を反映します。",
    "method.s4.t": "公開と使い方のご説明",
    "method.s4.d": "お客様のドメイン名でサイトを公開します。小さな変更をご自分で行う方法もご説明します。",
    "about.title": "サイトを作る人",
    "about.role": "IzuTech",
    "about.photoAlt": "ベラ・泉の写真",
    "about.p1": "ベラ・泉（Izumi Bérat）です。エンジニアとして長年ITとウェブの仕事に携わり、ニューヨークのコロンビア大学ではWeb推進ディレクターを務めました。",
    "about.p2": "現在は、職人、お店、団体のためのサイトを作っています。最初のご相談から公開まで窓口はひとつで、私が直接お答えします。",
    "about.p3": "私が作るのはシンプルなサイトです。数分で更新して、すぐに本業に戻れます。",
    "about.more": "主な仕事は、中小企業向けの自動化とオーダーメイドツールです：<a href=\"https://izutech.fr/\">izutech.fr</a>",
    "faq.title": "よくある質問",
    "faq.q1": "どれくらいの期間がかかりますか？",
    "faq.a1": "最初のご相談のあと、文章と写真がそろってから5〜7営業日です。",
    "faq.q2": "自分でサイトを変更できますか？",
    "faq.a2": "はい、文章と写真は変更できます。納品時に方法をご説明します。大きな変更は、月額サポートまたは個別のお見積で承ります。",
    "faq.q3": "毎年かかる費用はありますか？",
    "faq.a3": "ホスティングは料金に含まれ、年間費用はありません。毎年更新が必要なのはドメイン名だけで、通常20ユーロ未満です。ドメインはお客様の名義で、サイトもお客様のものです。",
    "faq.q6": "支払い方法は？",
    "faq.a6": "見積へのご署名時に30％の前金、残りはサイトの公開時にお支払いいただきます。基本サイトの場合、147ユーロ、次に343ユーロです。",
    "faq.q7": "オンライン決済のカード手数料は誰が払いますか？",
    "faq.a7": "お客様の事業者・団体のご負担で、決済サービスが取引ごとに差し引きます。たとえば Stripe の場合、標準的な欧州のカードで1.5％＋0.25ユーロです。アカウントはお客様の名義で、私は手数料をいただきません。",
    "faq.q4": "文章や写真がない場合は？",
    "faq.a4": "お話を伺いながら一緒に準備します。スマートフォンで撮った写真が数枚あれば、たいてい十分です。",
    "faq.q5": "Google で見つけてもらえますか？",
    "faq.a5": "わかりやすいタイトル、住所、営業時間、速い表示など、Google が読み取りやすいように作ります。1位をお約束することはできません。それは誰にも正直には約束できないことです。",
    "contact.title": "サイトについてお聞かせください",
    "contact.lead": "お仕事の内容と、サイトで伝えたいことを数行で教えてください。1営業日以内に無料見積をお送りします。",
    "contact.or": "話して相談したい方は",
    "contact.call": "30分の無料相談を予約する",
    "contact.tel": "電話：",
    "contact.mail": "メール：",
    "form.name": "お名前",
    "form.email": "メールアドレス",
    "form.phone": "電話番号",
    "form.business": "業種",
    "form.optional": "（任意）",
    "form.businessPh": "例：パン屋、自動車整備、スポーツクラブ",
    "form.message": "ご依頼の内容",
    "form.messagePh": "お仕事の内容、サイトで見せたいもの、気になるオプションなど。",
    "form.submit": "見積を依頼する",
    "form.sending": "送信中…",
    "form.ok": "ありがとうございます。ご依頼を受け付けました。1営業日以内にお返事します。",
    "form.err": "送信できませんでした。contact@izutech.fr に直接ご連絡ください。",
    "form.missing": "お名前、正しいメールアドレス、ご依頼の内容をご記入ください。",
    "footer.where": "職人・お店・団体のためのウェブサイト。フランス・ポー。",
    "footer.ai": "中小企業のための自動化とオーダーメイドツール",
    "footer.seniors": "高齢者向けパソコン・スマホサポート",
    "footer.events": "イベント用ダッシュボード",
    "footer.legal": "法的情報とプライバシー",
    "meta.title": "職人・お店・団体のためのウェブサイト制作（フランス・ポー） · IzuTech",
    "meta.description": "スマートフォンで見やすく、わかりやすくて速いサイト。固定価格490ユーロ、5〜7営業日で公開。ポーを拠点にフランス全国に対応します。"
  };

  var FR_EXTRA = {
    "langAria": "Choisir la langue",
    "navLabel": "Navigation principale",
    "form.sending": "Envoi en cours…",
    "form.ok": "Merci. Votre demande est bien partie. Je vous réponds sous 24 h ouvrées.",
    "form.err": "L'envoi n'a pas fonctionné. Écrivez-moi directement à contact@izutech.fr.",
    "form.missing": "Merci d'indiquer votre nom, un email valide et votre projet."
  };

  var STORE_KEY = "izutech-web-lang";
  var FR = {};
  var current = "fr";

  function store(get, value) {
    try {
      if (get) return window.localStorage.getItem(STORE_KEY);
      window.localStorage.setItem(STORE_KEY, value);
    } catch (e) { return null; }
    return null;
  }

  // French is the page's own text; capture it once so we can switch back.
  function captureFrench() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!(k in FR)) FR[k] = el.innerHTML;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      FR[el.getAttribute("data-i18n-placeholder")] = el.getAttribute("placeholder");
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      FR[el.getAttribute("data-i18n-alt")] = el.getAttribute("alt");
    });
    FR["meta.title"] = document.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) FR["meta.description"] = md.getAttribute("content");
    Object.keys(FR_EXTRA).forEach(function (k) { FR[k] = FR_EXTRA[k]; });
  }

  var LANGS = ["fr", "en", "ja"];
  function dictFor(lang) { return lang === "en" ? EN : lang === "ja" ? JA : FR; }

  // Links to the other sites (and to the legal page) open in the language being read.
  var SITES = {
    "izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "web.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "events.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "interpretation.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "play.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "seniors.izutech.fr": { fr: "/", en: "/en/", ja: "/ja/" },
    "travels.izutech.fr": { fr: "/fr/", en: "/", ja: "/ja/" },
    "inspirations.izutech.fr": { fr: "/", en: "/en.html", ja: "/ja.html" }
  };
  function localizeLinks(lang) {
    document.querySelectorAll('a[href^="https://"]').forEach(function (a) {
      var site = SITES[a.hostname];
      if (site) a.href = "https://" + a.hostname + site[lang];
    });
  }

  function t(key) {
    var dict = dictFor(current);
    return dict[key] != null ? dict[key] : (FR[key] || "");
  }

  function apply(lang) {
    current = LANGS.indexOf(lang) > -1 ? lang : "fr";
    var dict = dictFor(current);
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-placeholder")];
      if (v != null) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-alt")];
      if (v != null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-aria")];
      if (v != null) el.setAttribute("aria-label", v);
    });
    if (dict["meta.title"]) document.title = dict["meta.title"];
    var md = document.querySelector('meta[name="description"]');
    if (md && dict["meta.description"]) md.setAttribute("content", dict["meta.description"]);
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.hidden = b.getAttribute("data-lang") === current;
    });
    localizeLinks(current);
  }

  // French unless the visitor asked for another language; otherwise Japanese for Japanese devices, English for other non-French devices.
  function initialLanguage() {
    var param = null;
    try { param = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
    if (LANGS.indexOf(param) > -1) { store(false, param); return param; }
    var saved = store(true);
    if (LANGS.indexOf(saved) > -1) return saved;
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "fr"];
    var primary = String(langs[0] || "fr").toLowerCase();
    if (primary.indexOf("fr") === 0) return "fr";
    return primary.indexOf("ja") === 0 ? "ja" : "en";
  }

  function setupForm() {
    var form = document.getElementById("lead-form");
    if (!form) return;
    var status = document.getElementById("form-status");
    var submit = document.getElementById("f-submit");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      var name = form.elements.name, email = form.elements.email, task = form.elements.message;
      var bad = false;
      [name, email, task].forEach(function (f) {
        var invalid = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.setAttribute("aria-invalid", invalid ? "true" : "false");
        if (invalid) bad = true;
      });
      if (bad) { status.textContent = t("form.missing"); status.classList.add("err"); return; }

      submit.disabled = true;
      var label = submit.textContent;
      submit.textContent = t("form.sending");
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("status " + r.status);
          form.reset();
          status.textContent = t("form.ok");
          status.classList.add("ok");
        })
        .catch(function () {
          status.textContent = t("form.err");
          status.classList.add("err");
        })
        .finally(function () { submit.disabled = false; submit.textContent = label; });
    });
  }

  function init() {
    captureFrench();
    apply(initialLanguage());
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        var next = b.getAttribute("data-lang");
        apply(next);
        store(false, next);
      });
    });
    setupForm();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
