export type Priority = "Critical" | "High" | "Medium" | "Low";

export interface NextBestAction {
  priority: Priority;
  reason: string;
  actionLabel: string;
  destination: string;
  actionable: boolean;
  context?: string;
}

export function determineNextAction(lifecycleStatus: string, businessId: string): NextBestAction {
  switch (lifecycleStatus) {
    case "Referred":
    case "Registration pending":
      return {
        priority: "High",
        reason: "Business has not completed registration.",
        actionLabel: "Contact Business",
        destination: `/dashboard/businesses/${businessId}`,
        actionable: true,
        context: "Follow up to ensure they received the referral link."
      };
    
    case "Registered":
    case "Onboarding incomplete":
      return {
        priority: "Critical",
        reason: "Registration complete, but onboarding not started.",
        actionLabel: "Start Onboarding",
        destination: `/dashboard/onboarding/${businessId}`,
        actionable: true
      };

    case "Onboarding":
    case "Agreement pending":
      return {
        priority: "High",
        reason: "Customer agreement has not been completed.",
        actionLabel: "Complete Agreement",
        destination: `/dashboard/onboarding/${businessId}?step=agreement`,
        actionable: true,
        context: "Waiting on client signature."
      };

    case "Implementation pending":
      return {
        priority: "Medium",
        reason: "Implementation plan incomplete.",
        actionLabel: "Continue Setup",
        destination: `/dashboard/businesses/${businessId}?tab=implementation`,
        actionable: true
      };

    case "Activation pending":
      return {
        priority: "High",
        reason: "System setup complete. Waiting for first transaction.",
        actionLabel: "Follow Up",
        destination: `/dashboard/businesses/${businessId}`,
        actionable: true,
        context: "Ensure hardware/software is running."
      };

    case "Activated":
    case "Subscription pending":
      return {
        priority: "Medium",
        reason: "Business is active but not on a paid tier.",
        actionLabel: "Review Subscription",
        destination: `/dashboard/businesses/${businessId}?tab=subscription`,
        actionable: true
      };

    case "Active":
    case "Subscribed":
      return {
        priority: "Low",
        reason: "Operating normally.",
        actionLabel: "View Profile",
        destination: `/dashboard/businesses/${businessId}`,
        actionable: true,
        context: "No immediate action required."
      };

    case "Follow-up overdue":
      return {
        priority: "Critical",
        reason: "Scheduled follow-up was missed.",
        actionLabel: "Log Visit",
        destination: `/dashboard/visits/new?businessId=${businessId}`,
        actionable: true
      };

    default:
      return {
        priority: "Low",
        reason: "Unknown state.",
        actionLabel: "Review",
        destination: `/dashboard/businesses/${businessId}`,
        actionable: true
      };
  }
}
