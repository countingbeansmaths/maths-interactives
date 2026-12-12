/* Short notes: "Show answer" buttons. Write <div class="reveal"><button class="btn ghost">Show answer</button><div class="ans">…</div></div> */
(function () {
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".reveal > .btn");
    if (!b) return;
    b.parentElement.classList.add("open");
    window.MI && MI.sound && MI.sound("pop");
  });
  document.querySelectorAll(".reveal").forEach((r) => {
    if (!r.querySelector(".btn")) r.insertAdjacentHTML("afterbegin", '<button class="btn ghost">Show answer</button>');
  });
})();
