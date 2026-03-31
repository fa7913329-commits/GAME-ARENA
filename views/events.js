import { addPlan } from "../services/storage.js";

export function eventsView() {
  setTimeout(() => {
    document.querySelector(".save-event").onclick = () => {
      addPlan({
        id: Date.now(),
        type: "event",
        title: "Music Festival",
        date: "2026-07-20"
      });
      alert("Event Saved!");
    };
  });

  return `
    <h2>Events</h2>
    <div>
      Music Festival - 2026-07-20
      <button class="save-event">Save</button>
    </div>
  `;
}
