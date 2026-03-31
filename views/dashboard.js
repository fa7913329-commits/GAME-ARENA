export function dashboardView() {
  return `
    <h2>Dashboard</h2>

    <select id="country">
      <option value="EG">Egypt</option>
      <option value="FR">France</option>
    </select>

    <select id="city">
      <option value="Cairo">Cairo</option>
      <option value="Paris">Paris</option>
    </select>

    <select id="year">
      <option value="2025">2025</option>
      <option value="2026">2026</option>
    </select>

    <button id="save">Save Selection</button>
  `;
}
