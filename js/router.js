import { dashboardView } from "./views/dashboard.js";
import { holidaysView } from "./views/holidays.js";
import { eventsView } from "./views/events.js";
import { weatherView } from "./views/weather.js";
import { plansView } from "./views/plans.js";
import { currencyView } from "./views/currency.js";

export function router() {
  const app = document.getElementById("app");

  switch (location.pathname) {
    case "/":
      app.innerHTML = dashboardView();
      break;
    case "/holidays":
      app.innerHTML = holidaysView();
      break;
    case "/events":
      app.innerHTML = eventsView();
      break;
    case "/weather":
      app.innerHTML = weatherView();
      break;
    case "/plans":
      app.innerHTML = plansView();
      break;
    case "/currency":
      app.innerHTML = currencyView();
      break;
    default:
      app.innerHTML = "<h2>404 - Page Not Found</h2>";
  }
}
