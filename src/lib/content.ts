// All words on the Stefto5 site. Facts only: the five services, the ACCA lead, UK hours and the group figures.

export const EMAIL = "enquiries@stefto.co.uk";

export interface Service {
  id: string;
  name: string;
  line: string;
  send: string[];
  work: string[];
  get: string[];
}

export const SERVICES: Service[] = [
  {
    id: "bookkeeping",
    name: "Bookkeeping and bank reconciliations",
    line: "Sales, purchases and bank feeds matched, and every account reconciled.",
    send: ["Sales and purchase invoices", "Receipts, as photos or scans", "Bank feeds or statements"],
    work: ["Post and code each entry", "Reconcile each bank and card account", "Chase the entries that don't match", "Have a second person check the file"],
    get: ["Books that are up to date", "Reconciled bank and card balances", "A short list of queries"],
  },
  {
    id: "payables",
    name: "Accounts payable and receivable",
    line: "Supplier bills and customer invoices recorded, matched and kept current.",
    send: ["Supplier bills and statements", "Sales invoices and remittances", "Your payment run dates"],
    work: ["Record and code each bill and invoice", "Match payments and receipts to them", "Reconcile supplier statements", "Have a second person check the ledgers"],
    get: ["Aged creditor and debtor lists", "A payment run ready to approve", "A list of overdue customer invoices"],
  },
  {
    id: "vat",
    name: "VAT support",
    line: "Returns prepared for filing under Making Tax Digital.",
    send: ["Access to your bookkeeping software", "Sales and purchase records for the quarter", "Your VAT scheme"],
    work: ["Check the VAT code on each entry", "Look for missing invoices", "Agree the return to the ledger", "Have a second person review it"],
    get: ["A return ready for your approval", "The figures behind each box", "A list of items to confirm"],
  },
  {
    id: "month-end",
    name: "Month-end accounting",
    line: "Accruals, prepayments and reconciliations, closed every month.",
    send: ["Access to your ledger", "Bank, card and loan statements", "Your month-end timetable"],
    work: ["Post accruals, prepayments and recurring entries", "Reconcile the balance sheet accounts", "Update the supporting schedules", "Work through the close checklist"],
    get: ["A closed month to review", "Profit and loss and balance sheet", "Queries listed in one place"],
  },
  {
    id: "year-end",
    name: "Year-end accounts preparation",
    line: "Statutory accounts and working papers, ready to review.",
    send: ["The closing trial balance", "Bank, loan and stock balances at year end", "Last year's accounts"],
    work: ["Post accruals, prepayments and depreciation", "Agree each balance to its support", "Draft the statutory accounts", "Review the file before you see it"],
    get: ["Draft statutory accounts", "Working papers behind each figure", "Queries listed in one place"],
  },
];

export const STEPS = [
  { title: "You send", text: "Share receipts, statements or a login to Xero, QuickBooks or Sage." },
  { title: "We prepare", text: "A bookkeeper or accountant on our team does the work." },
  { title: "We check", text: "A second person reviews every file and lists any queries." },
  { title: "You approve", text: "Nothing is filed until you approve it." },
];

export const PROMISES = [
  { title: "Led by an ACCA professional", text: "Five years of UK accounting experience at the head of the team." },
  { title: "Two pairs of eyes", text: "One person prepares, a second person checks every file." },
  { title: "Your software", text: "We work in Xero, QuickBooks and Sage, so your books stay yours." },
  { title: "NDA first", text: "We sign an NDA before we see any of your data." },
];

export const TEAM = [
  { name: "Rajnish Datta", role: "Co-founder and Director", photo: "/images/team/rajnish-datta.webp" },
  { name: "Parvesh Paul Sood", role: "Director, based in Belfast", photo: "/images/team/parvesh-paul-sood.webp" },
  { name: "Dharmendra Kalra", role: "Chief Executive Officer" },
  { name: "Rachna Saxena", role: "Chief Compliance Officer and Head of Human Capital Management", photo: "/images/team/rachna-saxena.webp" },
  { name: "Meghna Khosla", role: "Chief Financial Officer" },
];

export const FAQS = [
  ["What hours do you work?", "UK office hours, 09:00 to 17:30 UK time, so we are online when you are."],
  ["Who does the work?", "A bookkeeper or accountant on our team prepares it. A second person reviews every file before it reaches you."],
  ["Which software do you use?", "Yours. We work in Xero, QuickBooks and Sage, so you share a login and keep your own books."],
  ["Do you file returns for us?", "We prepare them. Nothing is filed until you approve it."],
  ["How do you protect our data?", "We sign an NDA before we see any of your data."],
  ["Can we try you first?", "Yes. Send us one month, the messier the better, and judge the result before you commit."],
] as const;
