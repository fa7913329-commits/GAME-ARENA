import { getPlans, deletePlan } from "../services/storage.js";

export function plansView() {
  const plans = getPlans();

  setTimeout(() => {
    document.querySelectorAll(".delete").forEach(btn => {
      btn.onclick = () => {
        deletePlan(btn.dataset.id);
        location.reload();
      };
    });
  });

  return `
    <h2>My Plans</h2>
    <ul>
      ${plans.map(p => `
        <li>
          ${p.title} - ${p.date}
          <button class="delete" data-id="${p.id}">Delete</button>
        </li>
      `).join("")}
    </ul>
  `;
}
