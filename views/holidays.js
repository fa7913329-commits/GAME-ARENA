import { addPlan } from "../services/storage.js";

export function holidaysView() {
  setTimeout(() => {
    document.querySelectorAll(".save").forEach(btn => {
      btn.onclick = () => {
        addPlan({
          id: Date.now(),
          type: "holiday",
          title: btn.dataset.title,
          date: btn.dataset.date
        });
        alert("Saved!");
      };
    });
  });

  return `
    <h2>Holidays</h2>
    <ul>
      <li>
        Eid Al-Fitr - 2026-04-10
        <button class="save" data-title="Eid Al-Fitr" data-date="2026-04-10">Save</button>
      </li>
    </ul>
  `;
}
