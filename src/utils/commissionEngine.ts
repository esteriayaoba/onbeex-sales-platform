import { COMMISSION_RATES } from "../data/mockDatabase";

export function calculateSpecialistEarnings(specialistId: string, commissions: any[], businesses: any[]) {
  // Find all businesses owned by this specialist
  const myBusinessIds = businesses.filter(b => b.specialistId === specialistId).map(b => b.id);
  
  // Find all commissions associated with those businesses
  const myCommissions = commissions.filter(c => c.businessId && myBusinessIds.includes(c.businessId));
  
  // Calculate earnings based on explicit commission logic, not flat UI multipliers
  // In a real app, the commission record itself would store the specialist's cut,
  // but for the mock we compute it based on the commission type.
  return myCommissions.reduce((total, comm) => {
    if (comm.type === "Wallet Opening") {
      return total + COMMISSION_RATES.salesRep;
    }
    // Handle other future types like subscriptions here
    return total;
  }, 0);
}
