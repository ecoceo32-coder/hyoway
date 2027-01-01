/* HyoWay(효웨이) — 파트너 신청 폼 스크립트
   - 체크박스로 고른 값을 숨은 입력(활동 가능 분야·보유 경력·자격·개인정보 동의)에 모아 넣는다.
   - 전송은 상담 폼과 같은 공용 접수 모듈(Intake, site: hyoway)을 그대로 쓴다. */
(function () {
  "use strict";

  var form = document.getElementById("partnerForm");
  if (!form) return;

  var status = document.getElementById("partnerStatus");
  var success = document.getElementById("partnerSuccess");
  var successMsg = document.getElementById("partnerSuccessMsg");
  var submitBtn = document.getElementById("partnerSubmit");
  var agree = document.getElementById("p-agree");
  var consent = document.getElementById("p-consent");
  var groups = [
    { name: "activity", hidden: document.getElementById("p-activity"), message: "활동 가능 분야를 하나 이상 선택해 주세요." },
    { name: "credential", hidden: document.getElementById("p-credential"), message: "보유 경력·자격을 하나 이상 선택해 주세요." }
  ];

  function boxesOf(name) {
    return Array.prototype.slice.call(form.querySelectorAll('input[type="checkbox"][name="' + name + '"]'));
  }

  function syncAll() {
    groups.forEach(function (g) {
      if (!g.hidden) return;
      var picked = [];
      boxesOf(g.name).forEach(function (cb) {
        if (cb.checked) picked.push(cb.value);
      });
      g.hidden.value = picked.join(", ");
    });
    if (agree && consent) consent.value = agree.checked ? "동의" : "";
  }

  function validateGroups() {
    groups.forEach(function (g) {
      var list = boxesOf(g.name);
      if (!list.length) return;
      var any = list.some(function (cb) { return cb.checked; });
      list[0].setCustomValidity(any ? "" : g.message);
    });
  }

  groups.forEach(function (g) {
    boxesOf(g.name).forEach(function (cb) {
      cb.addEventListener("change", function () { syncAll(); validateGroups(); });
    });
  });
  if (agree) agree.addEventListener("change", syncAll);
  syncAll();
  validateGroups();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (status) {
      status.textContent = "";
      status.classList.remove("is-error");
    }
    syncAll();
    validateGroups();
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

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "보내는 중입니다…";
    }
    if (status) status.textContent = "";

    window.Intake.sendForm("hyoway", "HyoWay 파트너 신청", form).then(function (ok) {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "파트너 신청하기";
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
})();
