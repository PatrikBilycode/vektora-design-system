function initCalendars(root = document) {
  root.querySelectorAll(".vk [data-calendar]").forEach((el) => {
    const month = new Date();
    month.setDate(1);
    let selected = "";
    function draw() {
      el.querySelector("b").textContent = month.toLocaleDateString("cs", {
        month: "long",
        year: "numeric",
      });
      const days = new Date(
        month.getFullYear(),
        month.getMonth() + 1,
        0,
      ).getDate();
      el.querySelector(".v-days").innerHTML =
        "Po Út St Čt Pá So Ne"
          .split(" ")
          .map((d) => "<b>" + d + "</b>")
          .join("") +
        "<span></span>".repeat((month.getDay() + 6) % 7) +
        Array.from(
          { length: days },
          (_, i) =>
            `<button data-day="${i + 1}" aria-pressed="${selected === date(i + 1)}">${i + 1}</button>`,
        ).join("");
    }
    function date(d) {
      return new Date(
        month.getFullYear(),
        month.getMonth(),
        d,
      ).toLocaleDateString("cs");
    }
    el.onclick = (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.dataset.step)
        month.setMonth(month.getMonth() + Number(btn.dataset.step));
      else {
        selected = date(btn.dataset.day);
        el.querySelector("[role=status]").textContent =
          "Demo · " + selected + " · Bez rezervace.";
      }
      draw();
      if (btn.dataset.day) el.querySelector("[aria-pressed=true]").focus();
    };
    draw();
  });
}
document.addEventListener("change", (e) => {
  if (e.target.matches(".vk [data-filter]"))
    e.target
      .closest(".v-table")
      .querySelectorAll("tbody tr")
      .forEach(
        (row) =>
          (row.hidden =
            !!e.target.value && row.cells[2].textContent !== e.target.value),
      );
});
document.addEventListener("submit", (e) => {
  if (!e.target.matches(".vk [data-demo]")) return;
  e.preventDefault();
  e.target.querySelector("[role=status]").textContent =
    "Demo · Formulář je platný. Žádné údaje nebyly odeslány ani uloženy.";
});
document.addEventListener("click", (e) => {
  const action = e.target.closest(".vk [data-action]")?.dataset.action;
  if (!action) return;
  const dialog = document.createElement("dialog");
  dialog.className = "vk";
  const preview = e.target.closest(".vk");
  for (const key of ["brand", "mode"])
    dialog.dataset[key] =
      preview?.dataset[key] || document.documentElement.dataset[key] || "";
  dialog.innerHTML = `<div class="v-row"><h2>${action === "work" ? "Naše práce" : "Začít projekt"}</h2><button aria-label="Zavřít">${icons.x}</button></div>${action === "work" ? portfolio : contact}`;
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
});
