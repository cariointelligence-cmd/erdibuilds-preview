(() => {
  // Mobile menu
  const toggle = document.getElementById("mobile-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      drawer.hidden = open;
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        drawer.hidden = true;
      });
    });
  }

  // Hero illustrative match inspector
  const applicants = [
    {
      score: "92 / 100 · Listed first",
      reason:
        "Best fit comes first. Ranked #1 because past hand-reviewed projects closely match mobile booking workflows, React Native architecture, and Stripe payment integration.",
    },
    {
      score: "84 / 100 · Ranked #2",
      reason:
        "Strong match on mobile commerce and calendar scheduling. Slightly lower overlap on studio membership payment flows compared to #1.",
    },
    {
      score: "71 / 100 · Ranked #3",
      reason:
        "Verified EU developer with solid cross-platform experience, but fewer directly comparable booking and payment apps shipped so far.",
    },
  ];
  const appRows = document.querySelectorAll(".applicant-row");
  const detailScore = document.getElementById("detail-score");
  const detailReason = document.getElementById("detail-reason");
  appRows.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-applicant") || 0);
      appRows.forEach((r) => {
        r.classList.remove("is-active");
        r.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      if (detailScore && detailReason && applicants[idx]) {
        detailScore.textContent = applicants[idx].score;
        detailReason.textContent = applicants[idx].reason;
      }
    });
  });

  // 6-step process tabs
  const steps = [
    {
      badge: "STEP 01 OF 06 · MONEY STATUS: NOTHING PAID YET",
      heading: "Describe your idea in plain words",
      body: "Answer a few short questions about what you want to build or fix. You can start without an account and sign up only when you publish your project.",
      action: "Share goals, project type, and kind of help needed",
      money: "€0 charged · Free to post",
    },
    {
      badge: "STEP 02 OF 06 · MONEY STATUS: NOTHING PAID YET",
      heading: "See who fits before you talk money",
      body: "Every hand-verified EU developer who applies receives a 0 to 100 match score with the reasons behind it, based on similar projects and technology they have shipped.",
      action: "Review ranked applicants with best fit listed first",
      money: "€0 charged · No obligation",
    },
    {
      badge: "STEP 03 OF 06 · MONEY STATUS: PROPOSAL REVIEW",
      heading: "Get a concrete plan in milestones",
      body: "Each proposal breaks the build into clear milestones (50 to 2,000 each, 1 to 8 weeks). Every milestone defines its own deliverable, due date, and fixed price.",
      action: "Agree on milestones and deliverables",
      money: "Fixed prices agreed up front",
    },
    {
      badge: "STEP 04 OF 06 · MONEY STATUS: HELD BY STRIPE",
      heading: "Pay the milestones you choose",
      body: "To hire, fund one milestone of your choice. Pay remaining milestones whenever you are ready, one by one or several at once. You pay €0 in client fees.",
      action: "Fund your chosen milestone securely",
      money: "Stripe holds the funds safely",
    },
    {
      badge: "STEP 05 OF 06 · MONEY STATUS: RELEASED ON APPROVAL",
      heading: "Approve, then your developer gets paid",
      body: "Ask for changes until the result matches what you agreed. When you approve, Stripe releases the payout. No answer within 14 days? Approved automatically with reminders beforehand.",
      action: "Review delivery and approve or request revisions",
      money: "Payout released only after approval",
    },
    {
      badge: "STEP 06 OF 06 · MONEY STATUS: COMPLETE & CODE OWNED",
      heading: "You are live",
      body: "Launch day. Once a milestone is paid in full, rights to its result pass to you (unless agreed otherwise in writing on the platform), and you can leave a verified review.",
      action: "Launch your product and review your developer",
      money: "Paid in full · Code rights transferred",
    },
  ];
  const stepTabs = document.querySelectorAll(".step-tab");
  const sBadge = document.getElementById("step-badge");
  const sHead = document.getElementById("step-heading");
  const sBody = document.getElementById("step-body");
  const sAct = document.getElementById("step-action");
  const sMoney = document.getElementById("step-money");
  stepTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.getAttribute("data-step") || 0);
      stepTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      const s = steps[idx];
      if (s && sBadge && sHead && sBody && sAct && sMoney) {
        sBadge.textContent = s.badge;
        sHead.textContent = s.heading;
        sBody.textContent = s.body;
        sAct.textContent = s.action;
        sMoney.textContent = s.money;
      }
    });
  });

  // Project Scope & Milestone Planner
  let selType = "Mobile app";
  let selHelp = "Build something new";
  const budgetRange = document.getElementById("planner-budget");
  const budgetVal = document.getElementById("planner-budget-val");
  const weeksSelect = document.getElementById("planner-weeks");
  const sumTitle = document.getElementById("summary-title");
  const sumDesc = document.getElementById("summary-desc");
  const sumAmount = document.getElementById("summary-amount");
  const sumWeeks = document.getElementById("summary-weeks");

  const updatePlanner = () => {
    const amt = Number(budgetRange ? budgetRange.value : 1000);
    const wks = weeksSelect ? weeksSelect.value : "2";
    const fmtAmt = "€" + amt.toLocaleString("en-US");
    if (budgetVal) budgetVal.textContent = fmtAmt;
    if (sumTitle) sumTitle.textContent = selType + " · " + selHelp;
    if (sumDesc) {
      sumDesc.textContent =
        "Hand-verified EU developers who have already shipped " +
        selType.toLowerCase() +
        " work will apply with a 0 to 100 match score and a milestone proposal focused on " +
        selHelp.toLowerCase() +
        ".";
    }
    if (sumAmount) sumAmount.textContent = fmtAmt;
    if (sumWeeks) sumWeeks.textContent = wks + (wks === "1" ? " week" : " weeks");
  };

  document.querySelectorAll("#project-type-pills .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#project-type-pills .pill").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      selType = btn.getAttribute("data-type") || "Mobile app";
      updatePlanner();
    });
  });

  document.querySelectorAll("#help-type-pills .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#help-type-pills .pill").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      selHelp = btn.getAttribute("data-help") || "Build something new";
      updatePlanner();
    });
  });

  if (budgetRange) budgetRange.addEventListener("input", updatePlanner);
  if (weeksSelect) weeksSelect.addEventListener("change", updatePlanner);

  // Live Client & Developer Fee Calculator
  let curr = "EUR";
  const calcInput = document.getElementById("calc-amount");
  const calcSlider = document.getElementById("calc-slider");
  const currPrefix = document.getElementById("curr-prefix");
  const outClient = document.getElementById("out-client");
  const outClientFee = document.getElementById("out-client-fee");
  const outComm = document.getElementById("out-commission");
  const outProcRule = document.getElementById("out-proc-rule");
  const outProc = document.getElementById("out-processing");
  const outTotalFee = document.getElementById("out-total-fee");
  const outDevNet = document.getElementById("out-dev-net");

  const fmtMoney = (n, symbol) =>
    symbol + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const updateCalc = (rawVal) => {
    let val = Number(rawVal);
    if (Number.isNaN(val)) val = 50;
    val = Math.min(2000, Math.max(50, val));
    const sym = curr === "EUR" ? "€" : "$";
    const comm = Math.max(6, val * 0.08);
    const proc = curr === "EUR" ? val * 0.04 + 3.6 : val * 0.06 + 4.3;
    const totalFee = comm + proc;
    const devNet = Math.max(0, val - totalFee);

    if (currPrefix) currPrefix.textContent = sym;
    if (outClient) outClient.textContent = fmtMoney(val, sym);
    if (outClientFee) outClientFee.textContent = fmtMoney(0, sym);
    if (outComm) outComm.textContent = fmtMoney(comm, sym);
    if (outProcRule) outProcRule.textContent = curr === "EUR" ? "4% + €3.60" : "6% + $4.30";
    if (outProc) outProc.textContent = fmtMoney(proc, sym);
    if (outTotalFee) outTotalFee.textContent = fmtMoney(totalFee, sym);
    if (outDevNet) outDevNet.textContent = fmtMoney(devNet, sym);
  };

  if (calcInput && calcSlider) {
    calcInput.addEventListener("input", () => {
      const v = Number(calcInput.value);
      if (!Number.isNaN(v)) {
        calcSlider.value = String(Math.min(2000, Math.max(50, v)));
        updateCalc(v);
      }
    });
    calcSlider.addEventListener("input", () => {
      calcInput.value = calcSlider.value;
      updateCalc(calcSlider.value);
    });
  }

  document.querySelectorAll(".curr-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".curr-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      curr = btn.getAttribute("data-curr") || "EUR";
      updateCalc(calcSlider ? calcSlider.value : 1000);
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  updatePlanner();
  updateCalc(1000);
})();
