(() => {
  // Mobile menu
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = !drawer.hidden;
      drawer.hidden = open;
      menuBtn.setAttribute("aria-expanded", String(!open));
    });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero Interactive Match Studio
  const PROJECTS = {
    mobile: {
      title: "Booking app for a yoga studio",
      tags: ["React Native", "Stripe"],
      phoneImg: "assets/screen-2.png",
      devs: [
        { initials: "AK", name: "Ana Kovač", top: true, bio: "Shipped three booking apps with React Native", score: 92, cls: "", img: "assets/erdiknows-today.webp", site: "erdiknows.com", note: "Hand-reviewed mobile & Stripe bookings · EU verified" },
        { initials: "LB", name: "Lukas Brandt", top: false, bio: "Mobile apps in React Native, payments with Stripe", score: 84, cls: "is-mid", img: "assets/findmystack-home.webp", site: "findmystack.app", note: "Hand-reviewed cross-platform apps · EU verified" },
        { initials: "MS", name: "Mira Sandoval", top: false, bio: "Web apps in Next.js, first mobile app last year", score: 71, cls: "is-low", img: "assets/orivela-notes.webp", site: "orivela.app", note: "Hand-reviewed web & mobile builds · EU verified" }
      ]
    },
    saas: {
      title: "B2B revenue & client operations SaaS",
      tags: ["Next.js", "Stripe Billing"],
      phoneImg: "assets/screen-1.png",
      devs: [
        { initials: "TK", name: "Tomasz Kowalski", top: true, bio: "Built two B2B SaaS dashboards with Stripe billing", score: 94, cls: "", img: "assets/erdiknows-today.webp", site: "erdiknows.com", note: "Hand-reviewed SaaS architecture · EU verified" },
        { initials: "EL", name: "Elena Lind", top: false, bio: "TypeScript & Postgres multi-tenant web platforms", score: 86, cls: "is-mid", img: "assets/findmystack-home.webp", site: "findmystack.app", note: "Hand-reviewed web apps · EU verified" },
        { initials: "JB", name: "Jonas Berg", top: false, bio: "Full-stack product engineer, Flutter & web", score: 75, cls: "is-low", img: "assets/orivela-notes.webp", site: "orivela.app", note: "Hand-reviewed product builds · EU verified" }
      ]
    },
    website: {
      title: "High-converting SaaS launch website",
      tags: ["Next.js", "SEO & Speed"],
      phoneImg: "assets/orivela-notes.webp",
      devs: [
        { initials: "SL", name: "Sofia Lindner", top: true, bio: "Shipped five B2B launch sites with sub-second loads", score: 95, cls: "", img: "assets/findmystack-home.webp", site: "findmystack.app", note: "Hand-reviewed marketing sites · EU verified" },
        { initials: "MR", name: "Marco Rossi", top: false, bio: "Design-led Next.js & headless CMS websites", score: 85, cls: "is-mid", img: "assets/erdiknows-today.webp", site: "erdiknows.com", note: "Hand-reviewed web launches · EU verified" },
        { initials: "NK", name: "Nora Klein", top: false, bio: "Landing pages & interactive product demos", score: 76, cls: "is-low", img: "assets/orivela-notes.webp", site: "orivela.app", note: "Hand-reviewed websites · EU verified" }
      ]
    }
  };

  let activeProjectKey = "mobile";
  let activeDevIdx = 0;

  const titleEl = document.getElementById("heroProjectTitle");
  const tagsEl = document.getElementById("heroProjectTags");
  const listEl = document.getElementById("heroMatchList");
  const shippedImgEl = document.getElementById("heroShippedImg");
  const shippedNameEl = document.getElementById("heroShippedName");
  const shippedNoteEl = document.getElementById("heroShippedNote");
  const phoneImgEl = document.getElementById("heroPhoneImg");

  function renderHeroStudio() {
    const p = PROJECTS[activeProjectKey];
    if (!p || !listEl) return;
    titleEl.textContent = p.title;
    tagsEl.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
    if (phoneImgEl) phoneImgEl.src = p.phoneImg;

    listEl.innerHTML = p.devs.map((d, i) => `
      <button type="button" class="match-row ${i === activeDevIdx ? "is-selected" : ""}" data-idx="${i}">
        <div class="match-avatar ${d.top ? "is-top" : ""}">${d.initials}</div>
        <div class="match-meta">
          <div class="match-name-line">
            <strong>${d.name}</strong>
            ${d.top ? '<span class="top-pill">TOP MATCH</span>' : ""}
          </div>
          <p>${d.bio}</p>
        </div>
        <div class="score-ring ${d.cls}" style="--pct:${d.score}">
          <svg viewBox="0 0 40 40"><circle class="ring-bg" cx="20" cy="20" r="16"/><circle class="ring-fg" cx="20" cy="20" r="16"/></svg>
          <span>${d.score}%</span>
        </div>
      </button>
    `).join("");

    const activeDev = p.devs[activeDevIdx] || p.devs[0];
    shippedImgEl.src = activeDev.img;
    shippedNameEl.textContent = activeDev.site;
    shippedNoteEl.textContent = activeDev.note;

    listEl.querySelectorAll(".match-row").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDevIdx = Number(btn.dataset.idx);
        renderHeroStudio();
      });
    });
  }

  document.querySelectorAll(".studio-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".studio-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      activeProjectKey = tab.dataset.project;
      activeDevIdx = 0;
      renderHeroStudio();
    });
  });

  renderHeroStudio();

  // Interactive 6-Step Flow
  const flowCard = document.getElementById("flowPreviewCard");
  let step4Selection = { design: true, bookings: true, launch: false };
  let step5Approved = false;

  function renderFlowStep(step) {
    if (!flowCard) return;
    if (step === 1) {
      flowCard.innerHTML = `
        <div>
          <div class="fp-head">
            <span class="fp-kicker">STEP 1 · YOUR IDEA</span>
            <span class="example-tag">Example</span>
          </div>
          <div class="fp-quote-box">
            &ldquo;A booking app for my yoga studio, where people pick a class and pay for it.&rdquo;
          </div>
          <div class="fp-pills">
            <span>Mobile app</span>
            <span>Bookings</span>
            <span>Stripe payments</span>
          </div>
        </div>
        <div class="fp-footer-note">
          <span>Plain words only. No technical spec required.</span>
          <strong>&euro;0 to post</strong>
        </div>
      `;
    } else if (step === 2) {
      flowCard.innerHTML = `
        <div>
          <div class="fp-head">
            <span class="fp-kicker">STEP 2 · TOP MATCH FOR YOUR PROJECT</span>
            <span class="example-tag">Example</span>
          </div>
          <div class="fp-row" style="margin-bottom:14px;background:#FFFFFF;border-color:#5B4CF0;">
            <div>
              <strong>Lena · 94% match</strong>
              <small>Strong match, listed first with clear reasons</small>
            </div>
            <span class="fp-badge is-mint">94% fit</span>
          </div>
          <div class="fp-list">
            <div class="fp-row"><strong>Shipped two booking apps</strong><span class="fp-badge is-mint">Verified</span></div>
            <div class="fp-row"><strong>Expert in React Native</strong><span class="fp-badge">Stack match</span></div>
            <div class="fp-row"><strong>Payments with Stripe</strong><span class="fp-badge">Verified</span></div>
          </div>
        </div>
        <div class="fp-footer-note">
          <span>Ranked by shipped work, never paid boosts.</span>
          <strong>0-100 score</strong>
        </div>
      `;
    } else if (step === 3) {
      flowCard.innerHTML = `
        <div>
          <div class="fp-head">
            <span class="fp-kicker">STEP 3 · FIXED-PRICE MILESTONE PLAN</span>
            <span class="example-tag">Example</span>
          </div>
          <div class="fp-list">
            <div class="fp-row">
              <div><strong>1. Design &amp; interactive screens</strong><small>Clickable prototype + UI kit · Week 1</small></div>
              <strong>&euro;1,200</strong>
            </div>
            <div class="fp-row">
              <div><strong>2. Bookings &amp; Stripe checkout</strong><small>Class calendar, booking flow, payments · Week 3</small></div>
              <strong>&euro;2,000</strong>
            </div>
            <div class="fp-row">
              <div><strong>3. Store launch</strong><small>App Store &amp; Google Play submission · Week 4</small></div>
              <strong>&euro;900</strong>
            </div>
          </div>
        </div>
        <div class="fp-footer-note">
          <span>Clear deliverable, due date and fixed price per milestone.</span>
          <strong>Total &euro;4,100</strong>
        </div>
      `;
    } else if (step === 4) {
      const total = (step4Selection.design ? 1200 : 0) + (step4Selection.bookings ? 2000 : 0) + (step4Selection.launch ? 900 : 0);
      flowCard.innerHTML = `
        <div>
          <div class="fp-head">
            <span class="fp-kicker">STEP 4 · PAY THE MILESTONES YOU CHOOSE</span>
            <span class="example-tag">Interactive</span>
          </div>
          <div class="fp-list">
            <label class="fp-check-row">
              <span class="fp-check-left">
                <input type="checkbox" data-ms="design" ${step4Selection.design ? "checked" : ""}>
                <span><strong>Design</strong> <small>(&euro;1,200)</small></span>
              </span>
              <span class="fp-badge ${step4Selection.design ? "is-mint" : ""}">${step4Selection.design ? "Paid, held" : "Not paid yet"}</span>
            </label>
            <label class="fp-check-row">
              <span class="fp-check-left">
                <input type="checkbox" data-ms="bookings" ${step4Selection.bookings ? "checked" : ""}>
                <span><strong>Bookings</strong> <small>(&euro;2,000)</small></span>
              </span>
              <span class="fp-badge ${step4Selection.bookings ? "is-mint" : ""}">${step4Selection.bookings ? "Paid, held" : "Not paid yet"}</span>
            </label>
            <label class="fp-check-row">
              <span class="fp-check-left">
                <input type="checkbox" data-ms="launch" ${step4Selection.launch ? "checked" : ""}>
                <span><strong>Store launch</strong> <small>(&euro;900)</small></span>
              </span>
              <span class="fp-badge ${step4Selection.launch ? "is-mint" : ""}">${step4Selection.launch ? "Paid, held" : "Not paid yet"}</span>
            </label>
          </div>
          <div class="fp-summary-bar">
            <span>Held safely by Stripe</span>
            <strong>&euro;${total.toLocaleString("en-US")}</strong>
          </div>
        </div>
        <div class="fp-footer-note">
          <span>Fund one milestone to start, or several at once.</span>
          <strong>&euro;0 client fee</strong>
        </div>
      `;
      flowCard.querySelectorAll("input[data-ms]").forEach((cb) => {
        cb.addEventListener("change", () => {
          step4Selection[cb.dataset.ms] = cb.checked;
          renderFlowStep(4);
        });
      });
    } else if (step === 5) {
      flowCard.innerHTML = `
        <div>
          <div class="fp-head">
            <span class="fp-kicker">STEP 5 · BOOKINGS · &euro;2,000</span>
            <span class="example-tag">Interactive</span>
          </div>
          <div class="fp-list">
            <div class="fp-row">
              <div><strong>Milestone 2 delivery</strong><small>Booking calendar &amp; Stripe checkout</small></div>
              <span class="fp-badge ${step5Approved ? "is-mint" : ""}">${step5Approved ? "Approved" : "Delivered"}</span>
            </div>
            <div class="fp-row">
              <div><strong>Payment status</strong><small>Stripe milestone escrow</small></div>
              <span class="fp-badge ${step5Approved ? "is-mint" : ""}">${step5Approved ? "Released to developer" : "Held by Stripe"}</span>
            </div>
          </div>
          <button type="button" class="fp-approve-btn ${step5Approved ? "is-approved" : ""}" id="fpApproveBtn">
            ${step5Approved ? "Approved · &euro;2,000 released to developer (click to reset)" : "Approve and release payment"}
          </button>
        </div>
        <div class="fp-footer-note">
          <span>Ask for changes until it matches what you agreed.</span>
          <strong>You stay in control</strong>
        </div>
      `;
      const btn = document.getElementById("fpApproveBtn");
      if (btn) {
        btn.addEventListener("click", () => {
          step5Approved = !step5Approved;
          renderFlowStep(5);
        });
      }
    } else if (step === 6) {
      flowCard.innerHTML = `
        <div>
          <div class="fp-head">
            <span class="fp-kicker">STEP 6 · LAUNCH DAY</span>
            <span class="fp-badge is-mint">Live</span>
          </div>
          <div class="fp-launch-grid">
            <img src="assets/erdiknows-today.webp" alt="Live launched web SaaS" width="400" height="250">
            <img src="assets/screen-1.png" alt="Live launched mobile app" width="160" height="347">
          </div>
        </div>
        <div class="fp-footer-note">
          <span>People can use your app, SaaS or website. You own the code.</span>
          <strong>Leave a review</strong>
        </div>
      `;
    }
  }

  document.querySelectorAll(".flow-step").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".flow-step").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderFlowStep(Number(btn.dataset.step));
    });
  });

  renderFlowStep(1);

  // Interactive EUR / USD Calculator (exact published math from erdibuilds.app/pricing)
  let currency = "EUR";
  const rangeEl = document.getElementById("milestoneRange");
  const amtEl = document.getElementById("calcAmountDisplay");
  const clientEl = document.getElementById("calcClientPays");
  const feeEl = document.getElementById("calcDevFee");
  const devEl = document.getElementById("calcDevReceives");
  const formulaEl = document.getElementById("calcFeeFormula");
  const barDev = document.getElementById("calcBarDev");
  const barFee = document.getElementById("calcBarFee");

  function fmtMoney(val, curr, decimals = 2) {
    const sym = curr === "EUR" ? "€" : "$";
    return sym + val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }

  function updateCalculator() {
    if (!rangeEl) return;
    const amount = Number(rangeEl.value);
    const commission = Math.max(6, amount * 0.08);
    const processing = currency === "EUR" ? amount * 0.04 + 3.60 : amount * 0.06 + 4.30;
    const totalFee = commission + processing;
    const devReceives = Math.max(0, amount - totalFee);
    const devPct = Math.max(0, Math.min(100, (devReceives / amount) * 100));

    amtEl.textContent = fmtMoney(amount, currency, 0);
    clientEl.textContent = fmtMoney(amount, currency, 2);
    feeEl.textContent = fmtMoney(totalFee, currency, 2);
    devEl.textContent = fmtMoney(devReceives, currency, 2);
    formulaEl.textContent = currency === "EUR"
      ? "8% commission (min €6) + 4% + €3.60 processing"
      : "8% commission (min €6 eq.) + 6% + $4.30 processing";
    barDev.style.width = devPct.toFixed(1) + "%";
    barFee.style.width = (100 - devPct).toFixed(1) + "%";

    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.val) === amount);
    });
  }

  if (rangeEl) {
    rangeEl.addEventListener("input", updateCalculator);
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        rangeEl.value = btn.dataset.val;
        updateCalculator();
      });
    });
    document.querySelectorAll(".curr-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".curr-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        currency = btn.dataset.currency;
        updateCalculator();
      });
    });
    updateCalculator();
  }
})();
