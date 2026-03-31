export function currencyView() {
  setTimeout(() => {
    document.getElementById("convert").onclick = () => {
      const amount = document.getElementById("amount").value;
      document.getElementById("result").innerText =
        amount * 30 + " EGP";
    };
  });

  return `
    <h2>Currency Converter</h2>
    <input id="amount" type="number" placeholder="USD" />
    <button id="convert">Convert</button>
    <p id="result"></p>
  `;
}
