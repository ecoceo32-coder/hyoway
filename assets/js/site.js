/* HyoWay(효웨이) — 내비게이션 · 접수 폼 스크립트 */
(function () {
  "use strict";

  /* ---------- 모바일 메뉴 ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "메뉴 열기");
      }
    });
  }

  /* ---------- 헤더 그림자 ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 요금 카드의 '상담 신청' 버튼 → 관심 서비스 자동 선택 ---------- */
  var interest = document.getElementById("f-interest");
  if (interest) {
    document.querySelectorAll("[data-interest]").forEach(function (a) {
      a.addEventListener("click", function () {
        var want = a.getAttribute("data-interest") || "";
        var matched = "";
        Array.prototype.forEach.call(interest.options, function (opt) {
          if (!matched && opt.value && want.indexOf(opt.text.replace(/\s*\(.*\)\s*/, "")) !== -1) {
            matched = opt.value;
          }
        });
        if (!matched && want.indexOf("기본") !== -1) matched = "basic";
        if (!matched && want.indexOf("병원 동행") !== -1) matched = "accompany";
        if (!matched && want.indexOf("응급") !== -1) matched = "emergency";
        if (matched) interest.value = matched;
      });
    });
  }

  /* ---------- 상담 · 사전 신청 폼 ---------- */
  var form = document.getElementById("applyForm");
  var status = document.getElementById("formStatus");
  var success = document.getElementById("formSuccess");
  var successMsg = document.getElementById("formSuccessMsg");
  var submitBtn = document.getElementById("applySubmit");
  var agree = document.getElementById("f-agree");
  var consent = document.getElementById("f-consent");

  if (agree && consent) {
    var syncConsent = function () {
      consent.value = agree.checked ? "동의" : "";
    };
    agree.addEventListener("change", syncConsent);
    syncConsent();
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (status) {
        status.textContent = "";
        status.classList.remove("is-error");
      }
      if (agree && consent) consent.value = agree.checked ? "동의" : "";
      if (!form.reportValidity()) {
        var firstInvalid = form.querySelector(":invalid");
        if (firstInvalid && firstInvalid.focus) firstInvalid.focus();
        return;
      }
      if (!window.Intake) {
        if (status) {
          status.textContent = "전송 모듈을 불러오지 못했습니다. 잠시 후 다시 시도해 주시거나 info@hyoway.com으로 보내 주세요.";
          status.classList.add("is-error");
        }
        return;
      }

      var kind = "HyoWay 상담·사전 신청";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "보내는 중입니다…";
      }
      if (status) status.textContent = "";

      window.Intake.sendForm("hyoway", kind, form).then(function (ok) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "상담·사전 신청 보내기";
        }
        if (ok) {
          var email = form.querySelector('input[name="email"]');
          if (successMsg && email && email.value) {
            successMsg.textContent = "남겨 주신 " + email.value + " 으로 담당자가 곧 답장을 드리겠습니다. 감사합니다.";
          }
          form.hidden = true;
          if (success) {
            success.hidden = false;
            success.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        } else if (status) {
          status.textContent = "전송에 실패했습니다. 잠시 후 다시 시도해 주시거나 info@hyoway.com으로 보내 주세요.";
          status.classList.add("is-error");
        }
      });
    });
  }
})();
