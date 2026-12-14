const controls = document.querySelector(".controls");
const projects = document.querySelector("main ul");
const statusText = controls.querySelector('[role="status"]');

controls.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  for (const option of button.parentElement.children) {
    option.setAttribute("aria-pressed", String(option === button));
  }
  const { filter, view } = button.dataset;
  if (view) {
    projects.classList.toggle("list", view === "list");
  } else {
    let count = 0;
    for (const item of projects.children) {
      item.hidden = filter !== "All" && item.dataset.kind !== filter;
      if (!item.hidden) count++;
    }
    statusText.textContent = count + " projects shown";
  }
});
controls.hidden = false;
