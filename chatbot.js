/* AARAMBH Customer Help Chatbot
   Self-contained: no libraries, no backend. Add this one line before </body>
   on every page:   <script src="chatbot.js" defer></script>
*/
(function () {
  if (window.__aarambhChat) return;
  window.__aarambhChat = true;

  var WA_NUMBER = "919637748622";
  var EMAIL = "arambhofficial2025@gmail.com";
  var PHONE = "9637748622";
  var INSTAGRAM = "https://www.instagram.com/aarambh.official__";

  function wa(text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  /* ---------- Knowledge base ---------- */
  var INTENTS = [
    { id: "cart", keys: ["my cart","view cart","saved items","cart"], answer: "Tap the 🛒 button on the right edge to see your cart, remove items or check out. When you log in, your cart is saved to your account, so you see it on any device." },
    { id: "search", keys: ["search","find product","looking for","do you have"], answer: "Type a product name, colour or type in the search bar at the top, for example <b>black hoodie</b>." },
    { id: "cancel", keys: ["cancel","cancel order","cancellation"], answer: "To cancel an order, please message us on WhatsApp with your order reference ID as soon as possible." },
    { id: "address", keys: ["change address","wrong address","update address","change size before"], answer: "Please message us on WhatsApp quickly with your order reference ID and the correct details." },
    { id: "window", keys: ["exchange window","exchange date","how many days","exchange validity"], answer: "Size exchange is open for <b>3 days</b> after delivery. Open <b>My Account</b> to see the delivery date and last date for each product." },
    { id: "bulk", keys: ["bulk","bulk order","custom print","customise","customize","college order"], answer: "For bulk or custom orders, message us on WhatsApp with the quantity, sizes and design." },
    { id: "where", keys: ["where are you","location","located","store","shop address"], answer: "AARAMBH is based in Vasco, South Goa. You can order online from this website." },
    { id: "insta", keys: ["instagram","insta id","social media"], answer: "Follow us on Instagram: <a href='https://www.instagram.com/aarambh.official__' target='_blank' rel='noopener'>@aarambh.official__</a>" },
    {
      id: "greet",
      keys: ["hi", "hello", "hey", "hii", "namaste", "good morning", "good evening"],
      answer: "Hi, welcome to AARAMBH! What can I help you with?",
      chips: ["Track my order", "Delivery charges", "Payment options", "Size help"]
    },
    {
      id: "track",
      keys: ["track", "tracking", "where is my order", "order status", "status", "shipped", "dispatch", "not received", "not delivered", "courier"],
      answer: "To check your order status, message us on WhatsApp with your <b>order number</b> and the <b>name or phone number used</b> for the order. We will reply with the latest update.",
      actions: [{ label: "Ask on WhatsApp", href: wa("Hi AARAMBH, I want to check my order status. Order number: ") }]
    },
    {
      id: "delivery",
      keys: ["delivery", "shipping", "ship", "delivery charge", "delivery charges", "shipping charge", "shipping cost", "how long", "days", "when will", "deliver"],
      answer: "Delivery charges: <b>₹30</b> for Goa and Karnataka, <b>₹50</b> for the rest of India. Enter your pincode at checkout and the charge is applied automatically. For an exact delivery time to your area, ask us on WhatsApp with your pincode.",
      actions: [{ label: "Ask delivery time", href: wa("Hi AARAMBH, how many days will delivery take to my pincode: ") }]
    },
    {
      id: "payment",
      keys: ["payment", "pay", "upi", "gpay", "phonepe", "paytm", "card", "razorpay", "online payment", "payment failed", "money deducted", "deducted", "payment problem"],
      answer: "You can pay online (UPI apps like GPay, PhonePe, Paytm, and other online methods) or choose Cash on Delivery. If money was deducted but your order did not confirm, send us a screenshot of the payment on WhatsApp and we will fix it quickly.",
      actions: [{ label: "Payment issue? WhatsApp us", href: wa("Hi AARAMBH, I have a payment problem. Name: \nOrder number (if any): \nIssue: ") }]
    },
    {
      id: "cod",
      keys: ["cod", "cash on delivery", "pay on delivery", "pay later"],
      answer: "Yes, Cash on Delivery is available at checkout. Select <b>Cash on Delivery</b> as the payment method on the order page."
    },
    {
      id: "coupon",
      keys: ["coupon", "discount", "offer", "promo", "code", "voucher", "sale", "bundle", "combo", "off"],
      answer: "Current offers:<br>• <b>FIRSTDROP10</b>: 10% off for first-time buyers<br>• <b>NITG10</b>: 10% off<br>• Buy <b>3 or more Oversized tees</b> and get an automatic <b>8% bundle discount</b><br>Enter the code in the coupon box on the order page."
    },
    {
      id: "size",
      keys: ["size", "sizes", "fit", "fitting", "measurement", "chart", "size chart", "small", "medium", "large", "xl", "xxl", "which size", "oversized fit", "regular fit"],
      answer: "Every product page has a <b>Size Chart</b> button next to the size selector. Oversized tees have a relaxed, drop-shoulder fit, so most people pick their usual size. If you want a relaxed look, stay with your usual size. Not sure? Tell us your height and weight on WhatsApp and we will suggest a size.",
      actions: [{ label: "Get size advice", href: wa("Hi AARAMBH, please suggest my size. Height: \nWeight: \nProduct: ") }]
    },
    {
      id: "return",
      keys: ["return", "exchange", "refund", "replace", "replacement", "wrong", "damaged", "defect", "defective", "torn", "wrong size", "cancel", "cancellation", "cancel order"],
      answer: "Sorry to hear that. For a return, exchange, refund, cancellation or a damaged/wrong item, message us on WhatsApp with your <b>order number</b> and <b>photos of the product</b> (if there is a problem). Our team will help you directly.",
      actions: [{ label: "Contact us on WhatsApp", href: wa("Hi AARAMBH, I need help with my order.\nOrder number: \nIssue (return / exchange / refund / cancel / damaged): ") }]
    },
    {
      id: "bill",
      keys: ["bill", "invoice", "email", "confirmation", "confirmation email", "mail", "receipt", "not got email", "no email", "didn't get"],
      answer: "Your order confirmation and bill are sent to the email you entered at checkout. Please check your <b>Spam / Promotions</b> folder too. Still nothing? Message us your order number on WhatsApp and we will resend it.",
      actions: [{ label: "Request my bill", href: wa("Hi AARAMBH, I did not receive my order bill by email. Order number: \nEmail used: ") }]
    },
    {
      id: "products",
      keys: ["product", "products", "collection", "tshirt", "t-shirt", "tee", "tees", "polo", "hoodie", "hoodies", "shirt", "crop", "crop top", "printed", "oversized", "acid wash", "what do you sell", "catalog", "catalogue", "new arrival", "new drop"],
      answer: "AARAMBH collections:<br>• <a href='oversized.html'>Oversized Tees</a><br>• <a href='printed.html'>Regular Fit Tees</a><br>• <a href='polo.html'>Polos</a><br>• <a href='hoodie.html'>Hoodies</a><br>• <a href='shirt.html'>Boxy Shirts</a><br>• <a href='croptop.html'>Ladies Crop Tops</a>"
    },
    {
      id: "account",
      keys: ["login", "log in", "sign in", "signin", "account", "password", "otp", "register", "sign up", "signup", "google login", "forgot"],
      answer: "You can log in with <b>Google</b> or with <b>email + password</b> (an OTP is sent to your email). You can also order as a guest without an account. Having trouble? Tell us which step fails on WhatsApp.",
      actions: [{ label: "Go to Login", href: "login.html" }, { label: "Report login issue", href: wa("Hi AARAMBH, I am facing a login problem. Issue: ") }]
    },
    {
      id: "order",
      keys: ["how to order", "place order", "how do i buy", "buy", "checkout", "order", "purchase", "add to cart"],
      answer: "To order: open a product, pick colour and size, tap <b>Order Now</b>, fill in your details and pincode, then choose a payment method and confirm. You will get a confirmation with your bill by email."
    },
    {
      id: "quality",
      keys: ["quality", "fabric", "material", "gsm", "cotton", "wash", "care", "shrink", "color fade", "print quality"],
      answer: "AARAMBH pieces are made with premium cotton fabric and strong prints. Tip: wash inside out in cold water and dry in shade to keep the colour and print looking fresh. For fabric details of a specific product, check its product page."
    },
    {
      id: "contact",
      keys: ["contact", "call", "phone", "number", "whatsapp", "support", "help", "talk to", "human", "agent", "owner", "instagram", "insta", "address", "where are you"],
      answer: "Reach AARAMBH here:<br>• WhatsApp / Phone: <b>" + PHONE + "</b><br>• Email: <b>" + EMAIL + "</b><br>• Instagram: <b>aarambh.official__</b>",
      actions: [{ label: "Chat on WhatsApp", href: wa("Hi AARAMBH, I need some help.") }, { label: "Instagram", href: INSTAGRAM }]
    },
    {
      id: "thanks",
      keys: ["thanks", "thank you", "thx", "ok thanks", "great", "awesome", "perfect"],
      answer: "You are welcome! Anything else I can help with?",
      chips: ["Track my order", "Delivery charges", "Offers"]
    },
    {
      id: "bye",
      keys: ["bye", "goodbye", "see you", "that's all", "nothing else"],
      answer: "Thank you for choosing AARAMBH. Have a great day!"
    }
  ];

  var FALLBACK = {
    answer: "I am not sure I understood that. Try one of the topics below, or talk to our team directly on WhatsApp.",
    chips: ["Track my order", "Delivery charges", "Payment options", "Returns & exchange", "Offers", "Size help"],
    actions: [{ label: "Talk to our team", href: wa("Hi AARAMBH, I have a question: ") }]
  };

  var CHIP_MAP = {
    "track my order": "track",
    "delivery charges": "delivery",
    "payment options": "payment",
    "returns & exchange": "return",
    "offers": "coupon",
    "size help": "size",
    "contact us": "contact",
    "our collections": "products"
  };

  /* ---------- Matching ---------- */
  function normalize(t) {
    return " " + t.toLowerCase().replace(/[^a-z0-9\s'\-&]/g, " ").replace(/\s+/g, " ").trim() + " ";
  }

  function findIntent(text) {
    var t = normalize(text);
    var best = null, bestScore = 0;
    for (var i = 0; i < INTENTS.length; i++) {
      var score = 0;
      for (var k = 0; k < INTENTS[i].keys.length; k++) {
        var key = INTENTS[i].keys[k];
        if (t.indexOf(" " + key + " ") !== -1 || (key.length > 4 && t.indexOf(key) !== -1)) {
          score += key.split(" ").length * 2 + 1;
        }
      }
      if (score > bestScore) { bestScore = score; best = INTENTS[i]; }
    }
    return bestScore > 0 ? best : null;
  }

  function byId(id) {
    for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].id === id) return INTENTS[i];
    return null;
  }

  /* ---------- Styles ---------- */
  var css = "\
#aarambh-chat-btn{position:fixed;right:18px;bottom:18px;z-index:99998;width:58px;height:58px;border-radius:50%;border:none;cursor:pointer;background:linear-gradient(135deg,#A90E02,#E94E2C 60%,#FFB238);color:#F5F1E8;box-shadow:0 6px 22px rgba(233,78,44,.45);display:flex;align-items:center;justify-content:center;transition:transform .2s}\
#aarambh-chat-btn:hover{transform:scale(1.06)}\
#aarambh-chat-btn:focus-visible,#aarambh-chat-panel button:focus-visible,#aarambh-chat-panel input:focus-visible,#aarambh-chat-panel a:focus-visible{outline:2px solid #FFB238;outline-offset:2px}\
#aarambh-chat-btn svg{width:28px;height:28px}\
#aarambh-chat-panel{position:fixed;right:18px;bottom:88px;z-index:99999;width:360px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 110px);background:#0d0d18;border:1px solid rgba(245,241,232,.14);border-radius:16px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.6);font-family:'DM Sans',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#F5F1E8}\
#aarambh-chat-panel.open{display:flex}\
.ac-head{padding:14px 16px;background:linear-gradient(135deg,#A90E02,#E94E2C);display:flex;align-items:center;justify-content:space-between}\
.ac-title{font-family:'Bebas Neue','Syne',sans-serif;font-size:22px;letter-spacing:2px;line-height:1}\
.ac-sub{font-size:12px;opacity:.9;margin-top:3px}\
.ac-close{background:none;border:none;color:#F5F1E8;font-size:26px;line-height:1;cursor:pointer;padding:0 4px}\
.ac-body{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#080810}\
.ac-msg{max-width:86%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.5;word-wrap:break-word}\
.ac-bot{align-self:flex-start;background:#171726;border:1px solid rgba(245,241,232,.08);border-bottom-left-radius:4px}\
.ac-user{align-self:flex-end;background:#E94E2C;color:#fff;border-bottom-right-radius:4px}\
.ac-msg a{color:#FFB238}\
.ac-user a{color:#fff}\
.ac-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:2px}\
.ac-chip{background:transparent;border:1px solid #E94E2C;color:#F5F1E8;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;font-family:inherit}\
.ac-chip:hover{background:#E94E2C}\
.ac-act{display:inline-block;margin:8px 6px 0 0;background:#25D366;color:#06210f;font-weight:700;text-decoration:none;padding:8px 12px;border-radius:8px;font-size:13px}\
.ac-act.alt{background:#F5F1E8;color:#080810}\
.ac-typing{display:flex;gap:4px;padding:12px 14px}\
.ac-typing i{width:6px;height:6px;border-radius:50%;background:#F5F1E8;opacity:.4;animation:acb 1s infinite}\
.ac-typing i:nth-child(2){animation-delay:.15s}.ac-typing i:nth-child(3){animation-delay:.3s}\
@keyframes acb{0%,80%,100%{transform:translateY(0);opacity:.35}40%{transform:translateY(-4px);opacity:1}}\
.ac-form{display:flex;gap:8px;padding:10px;background:#0d0d18;border-top:1px solid rgba(245,241,232,.1)}\
.ac-form input{flex:1;background:#171726;border:1px solid rgba(245,241,232,.14);border-radius:10px;padding:10px 12px;color:#F5F1E8;font-size:14px;font-family:inherit;min-width:0}\
.ac-form button{background:#E94E2C;border:none;color:#fff;border-radius:10px;padding:0 16px;font-weight:700;cursor:pointer;font-family:inherit;font-size:14px}\
@media(max-width:480px){#aarambh-chat-panel{right:8px;bottom:80px;width:calc(100vw - 16px);height:calc(100vh - 100px)}#aarambh-chat-btn{right:12px;bottom:12px}}\
@media(prefers-reduced-motion:reduce){.ac-typing i{animation:none}#aarambh-chat-btn{transition:none}}\
";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- Markup ---------- */
  var btn = document.createElement("button");
  btn.id = "aarambh-chat-btn";
  btn.setAttribute("aria-label", "Open AARAMBH help chat");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><circle cx="9" cy="12" r=".8" fill="currentColor"/><circle cx="13" cy="12" r=".8" fill="currentColor"/><circle cx="17" cy="12" r=".8" fill="currentColor"/></svg>';

  var panel = document.createElement("div");
  panel.id = "aarambh-chat-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "AARAMBH help chat");
  panel.innerHTML =
    '<div class="ac-head"><div><div class="ac-title">AARAMBH HELP</div><div class="ac-sub">Ask about orders, delivery, sizes and more</div></div><button class="ac-close" aria-label="Close chat">&times;</button></div>' +
    '<div class="ac-body" aria-live="polite"></div>' +
    '<form class="ac-form"><input type="text" placeholder="Type your question..." aria-label="Type your question" autocomplete="off" maxlength="200"><button type="submit">Send</button></form>';

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var body = panel.querySelector(".ac-body");
  var form = panel.querySelector(".ac-form");
  var input = panel.querySelector("input");
  var started = false;

  /* ---------- Rendering ---------- */
  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addUser(text) {
    var d = document.createElement("div");
    d.className = "ac-msg ac-user";
    d.textContent = text;
    body.appendChild(d);
    scrollDown();
  }

  function addBot(data) {
    var d = document.createElement("div");
    d.className = "ac-msg ac-bot";
    d.innerHTML = data.answer;

    if (data.actions && data.actions.length) {
      var wrap = document.createElement("div");
      data.actions.forEach(function (a, i) {
        var link = document.createElement("a");
        link.className = "ac-act" + (a.href.indexOf("wa.me") === -1 ? " alt" : "");
        link.href = a.href;
        link.textContent = a.label;
        if (a.href.indexOf("http") === 0) { link.target = "_blank"; link.rel = "noopener"; }
        wrap.appendChild(link);
      });
      d.appendChild(wrap);
    }

    if (data.chips && data.chips.length) {
      var chips = document.createElement("div");
      chips.className = "ac-chips";
      chips.style.marginTop = "10px";
      data.chips.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "ac-chip";
        b.textContent = c;
        b.addEventListener("click", function () { handleUser(c); });
        chips.appendChild(b);
      });
      d.appendChild(chips);
    }

    body.appendChild(d);
    scrollDown();
  }

  function showTyping(cb) {
    var t = document.createElement("div");
    t.className = "ac-msg ac-bot ac-typing";
    t.innerHTML = "<i></i><i></i><i></i>";
    body.appendChild(t);
    scrollDown();
    setTimeout(function () { t.remove(); cb(); }, 550);
  }

  function handleUser(text) {
    text = (text || "").trim();
    if (!text) return;
    addUser(text);

    var lower = text.toLowerCase();
    var intent = CHIP_MAP[lower] ? byId(CHIP_MAP[lower]) : findIntent(text);
    var reply = intent || FALLBACK;

    showTyping(function () {
      addBot(reply);
      if (intent && !reply.chips && intent.id !== "bye") {
        addBot({
          answer: "Did that help?",
          chips: ["Contact us", "Our collections", "Offers"]
        });
      }
    });
  }

  function openChat() {
    panel.classList.add("open");
    btn.setAttribute("aria-label", "Close AARAMBH help chat");
    if (!started) {
      started = true;
      addBot({
        answer: "Hi! I am the AARAMBH help assistant. How can I help you today?",
        chips: ["Track my order", "Delivery charges", "Payment options", "Returns & exchange", "Offers", "Size help"]
      });
    }
    setTimeout(function () { input.focus(); }, 50);
  }

  function closeChat() {
    panel.classList.remove("open");
    btn.setAttribute("aria-label", "Open AARAMBH help chat");
    btn.focus();
  }

  btn.addEventListener("click", function () {
    panel.classList.contains("open") ? closeChat() : openChat();
  });
  panel.querySelector(".ac-close").addEventListener("click", closeChat);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) closeChat();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = "";
    handleUser(v);
  });
})();
