const KEY = "wanderlust_plans";

export function getPlans() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function addPlan(plan) {
  const plans = getPlans();
  plans.push(plan);
  localStorage.setItem(KEY, JSON.stringify(plans));
}

export function deletePlan(id) {
  const plans = getPlans().filter(p => p.id != id);
  localStorage.setItem(KEY, JSON.stringify(plans));
}
