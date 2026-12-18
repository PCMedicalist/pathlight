export type ContentStatus = {
  path: string;
  title: string;
  status:
    | "Pending clinical review"
    | "Draft translation"
    | "Technical review only"
    | "Refresh and verify"
    | "Pending legal review"
  note: string;
};

export const contentStatus: ContentStatus[] = [
  {
    path: "/",
    title: "Home and chat",
    status: "Pending clinical review",
    note: "General coping and de-escalation guidance. Not a substitute for emergency care or professional treatment.",
  },
  {
    path: "/coping",
    title: "Coping toolkit",
    status: "Pending clinical review",
    note: "English exercises are general coping skills. Clinical and lived-experience review is pending.",
  },
  {
    path: "/coping/es",
    title: "Coping toolkit (Spanish)",
    status: "Draft translation",
    note: "Working Spanish translation. Pending clinical and lived-experience review.",
  },
  {
    path: "/safety-plan",
    title: "Safety plan",
    status: "Technical review only",
    note: "Encryption, storage, and delete behavior were reviewed. The guidance language still needs clinical review.",
  },
  {
    path: "/safety-plan/es",
    title: "Safety plan (Spanish)",
    status: "Draft translation",
    note: "Working Spanish translation of the safety-plan form. Pending clinical and lived-experience review.",
  },
  {
    path: "/resources/es",
    title: "Local resources (Spanish)",
    status: "Pending clinical review",
    note: "Working Spanish translation of the local resources page. Pending clinical and plain-language review.",
  },
  {
    path: "/resources",
    title: "Local resources",
    status: "Refresh and verify",
    note: "State/territory data comes from a published directory. Municipal guidance is general. Contact details and links need periodic verification.",
  },
  {
    path: "/resources/municipalities/es",
    title: "Municipal pilot (Spanish)",
    status: "Pending clinical review",
    note: "Working Spanish translation of the municipal pilot. Pending clinical, plain-language, and verification review.",
  },
  {
    path: "/resources/municipalities",
    title: "Municipal resource pilot",
    status: "Refresh and verify",
    note: "Eighteen official public health agency pages and general contact lines. The pilot is not exhaustive and needs periodic verification.",
  },
  {
    path: "/offline",
    title: "Offline page",
    status: "Technical review only",
    note: "Offline behavior and cached-page guidance were reviewed for technical accuracy. Clinical review is not applicable to this utility page.",
  },
  {
    path: "/privacy/es",
    title: "Privacy (Spanish)",
    status: "Pending legal review",
    note: "Working Spanish translation of the privacy page. Pending legal and plain-language review.",
  },
  {
    path: "/offline/es",
    title: "Offline (Spanish)",
    status: "Draft translation",
    note: "Working Spanish translation of the offline page. Pending plain-language and accessibility review.",
  },
  {
    path: "/privacy",
    title: "Privacy",
    status: "Pending legal review",
    note: "General privacy information. Legal review is pending.",
  },
];