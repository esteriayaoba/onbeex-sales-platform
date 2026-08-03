export const COMMISSION_RATES = {
  walletOpeningTotal: 1000,
  salesRep: 400,
  teamLead: 50,
  manager: 20,
  company: 530,
};

export const MOCK_BUSINESSES = [
  { id: "B1", name: "Apex Solutions", status: "Active", lifecycleStatus: "Activated", industry: "Technology", onbDate: "2026-10-12", specialistId: "S1", acquisitionSource: "Referral", referredByUserId: "S1", referralCode: "ESTHER01" },
  { id: "B2", name: "Metro Retail", status: "Onboarding", lifecycleStatus: "Onboarding", industry: "Retail", onbDate: "2026-10-24", specialistId: "S1", acquisitionSource: "Referral", referredByUserId: "S1", referralCode: "ESTHER01" },
  { id: "B3", name: "Zenith Corp", status: "Dormant", lifecycleStatus: "Registered", industry: "Manufacturing", onbDate: "2026-09-05", specialistId: "S1", acquisitionSource: "Referral", referredByUserId: "S1", referralCode: "ESTHER01" },
  { id: "B4", name: "Global Tech Ltd", status: "Active", lifecycleStatus: "Subscribed", industry: "Technology", onbDate: "2026-11-01", specialistId: "S1", acquisitionSource: "Referral", referredByUserId: "S1", referralCode: "ESTHER01" },
  { id: "B5", name: "Prime Logistics", status: "Active", lifecycleStatus: "Activated", industry: "Logistics", onbDate: "2026-11-15", specialistId: "S2", acquisitionSource: "Referral", referredByUserId: "S2", referralCode: "JACOB01" },
  { id: "B6", name: "Nova Supermarket", status: "Active", lifecycleStatus: "Activated", industry: "Retail", onbDate: "2026-11-20", specialistId: "S3", acquisitionSource: "Direct", referredByUserId: null, referralCode: null },
];

export const MOCK_USERS = {
  specialists: [
    { id: "S1", name: "Esther Howard", teamLeadId: "TL1", target: 110000, totalBusinesses: 4, referralCode: "ESTHER01" },
    { id: "S2", name: "Jacob Jones", teamLeadId: "TL1", target: 110000, totalBusinesses: 1, referralCode: "JACOB01" },
    { id: "S3", name: "Bessie Cooper", teamLeadId: "TL2", target: 110000, totalBusinesses: 1, referralCode: "BESSIE01" },
  ],
  teamLeads: [
    { id: "TL1", name: "Wade Warren", managerId: "M1" },
    { id: "TL2", name: "Guy Hawkins", managerId: "M1" },
  ],
  managers: [
    { id: "M1", name: "Robert Fox", adminId: "A1" },
  ],
  admins: [
    { id: "A1", name: "Eleanor Pena" }
  ]
};

export const MOCK_COMMISSIONS = [
  { id: "C1", businessId: "B1", type: "Wallet Opening", date: "2026-10-15", amount: COMMISSION_RATES.walletOpeningTotal },
  { id: "C2", businessId: "B4", type: "Wallet Opening", date: "2026-11-05", amount: COMMISSION_RATES.walletOpeningTotal },
  { id: "C3", businessId: "B5", type: "Wallet Opening", date: "2026-11-18", amount: COMMISSION_RATES.walletOpeningTotal },
  { id: "C4", businessId: "B6", type: "Wallet Opening", date: "2026-11-22", amount: COMMISSION_RATES.walletOpeningTotal },
];
