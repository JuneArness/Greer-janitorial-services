/* ============================================================
   GREER JANITORIAL SERVICE: everything that changes lives here.
   Edit the text between the quotes. Leave a field "" to hide it.
   Nothing on this site is made up: empty fields stay hidden.
   ============================================================ */
window.GREER = {
  businessName: "Greer Janitorial Service",
  shortName: "Greer Janitorial",
  owner: "",            // e.g. "Owner Name"
  phone: "",            // e.g. "616-555-0100"
  email: "",            // forms send to this address. Until it's filled in, forms show "coming soon".
  serviceArea: "",      // e.g. "Grand Rapids and West Michigan"
  address: "",          // leave "" to show no address
  hours: "",            // e.g. "Crews work nights and weekends"
  facebook: "",
  instagram: "",
  linkedin: "",

  // What Greer cleans today. Add one line per service. Only list what they really do.
  services: [
    { name: "Commercial janitorial cleaning", detail: "" }
  ],

  // Building types they serve (optional). Example: "Offices", "Medical offices", "Churches"
  buildingTypes: [],

  // Contract work. Both tracks are independent contractor (1099) roles.
  tracks: {
    general: {
      title: "General Cleaning Tech",
      who: "No certification needed. Start with general labor and cleaning work.",
      bullets: [
        "Independent contractor (1099)",
        "No certification required to apply",
        "Every role has a path to certification"
      ]
    },
    certified: {
      title: "Certified Cleaning Technician",
      who: "Already hold a CMI Certified Cleaning Technician (formerly Certified Custodial Technician) credential, or working toward one.",
      bullets: [
        "Independent contractor (1099)",
        "Bring your CMI certification level: Basic, Advanced or Expert",
        "Tell us your level when you apply"
      ]
    }
  },

  // Facts about the certification. Source: cmi.issa.com (checked Dec 7, 2026).
  cert: {
    name: "Certified Cleaning Technician",
    formerly: "Certified Custodial Technician",
    issuer: "ISSA Cleaning Management Institute (CMI)",
    url: "https://cmi.issa.com/facility-professionals/certified-cleaning-technician/",
    levels: [
      { level: "Basic", covers: "Daily maintenance: the chemistry of cleaning, basic cleaning and customer service. Seven modules.", needs: "No prerequisite. Pass with 80%.", format: "Online course or handbook plus online exam" },
      { level: "Advanced", covers: "Project-style work: advanced cleaning and advanced disinfection. Four modules.", needs: "Basic certification. Pass the exam with 80%.", format: "Online course or handbook plus online exam" },
      { level: "Expert", covers: "Hands-on training.", needs: "Basic and Advanced certifications.", format: "At least 20 hours of classroom time at a verified training center" }
    ],
    validity: "Each CMI certification is valid for two years."
  },

  siteUrl: "",          // fill in once the domain is live (full address starting with https://)
  developerCredit: "Website by SAP Development Solutions, LLC"
};
