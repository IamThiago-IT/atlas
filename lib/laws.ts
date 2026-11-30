export interface Chapter {
  number: string;
  title: string;
  range: string;
  active?: boolean;
}

export interface LegalArticle {
  source: string;
  numeral: string;
  chapter: string;
  title: string;
}

export interface LegalClause {
  numeral: string;
  title: string;
  description: string;
  tag: string;
}

export interface LegalGround {
  numeral: string;
  basis: string;
  prerequisite: string;
  gdpr: string;
}

export interface StatutorySpec {
  id: string;
  label: string;
  value: string;
  body: string;
  footer: string;
}

export interface StatutoryDiff {
  engine: string;
  fromVersion: string;
  toVersion: string;
  note: string;
  previous: string;
  updated: string;
}

export interface Interoperability {
  status: string;
  title: string;
  note: string;
}

export interface StatutoryCitation {
  name: string;
  type: string;
}

export interface Law {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  artCount: number;
  description: string;
  authority: string;
  territory: string;
  territorialScope: string;
  effectiveDate: string;
  version: string;
  status: string;
  sha256: string;
  consolidatedWith?: string;
  leiNumber: string;
  leiDate: string;
  leiCitation: string;
  gazette: string;
  lastVerified: string;
  signatureStatus: string;
  interop: Interoperability;
  chapters: Chapter[];
  definitions: string[];
  article: LegalArticle;
  clauses: LegalClause[];
  grounds: LegalGround[];
  specs: StatutorySpec[];
  diff: StatutoryDiff;
  citations: StatutoryCitation[];
}

export const LAWS: Law[] = [
  {
    id: "lgpd",
    slug: "lgpd",
    name: "LGPD — Lei Geral de Proteção de Dados",
    shortName: "LGPD",
    artCount: 65,
    description:
      "Document sovereign title, statutory structure, and operational metadata for Lei 13.709/2018 (LGPD).",
    authority: "ANPD (Autoridade Nacional)",
    territory: "Federative Republic of Brazil",
    territorialScope: "Extraterritorial (Art. 3º)",
    effectiveDate: "Aug 2020 / Sanctions Aug 2021",
    version: "2024.3",
    status: "ACTIVE",
    sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    consolidatedWith: "Consolidada com Emenda Res. CD/ANPD nº 19/2024",
    leiNumber: "13709",
    leiDate: "2018-08-14",
    leiCitation: "Lei nº 13.709/2018 (Consolidada com Emenda Res. CD/ANPD nº 19/2024)",
    gazette: "Gazette Issue 157, Section 1",
    lastVerified: "17 Sep 2026",
    signatureStatus: "VALID",
    interop: {
      status: "Pending",
      title: "EU Adequacy Decision",
      note: "Standard Contractual Clauses (CPCs) ANPD aligned under Res. CD/ANPD nº 19/2024, facilitating cross-border equivalence.",
    },
    chapters: [
      { number: "01", title: "General Provisions", range: "1–6" },
      { number: "02", title: "Processing of Personal Data", range: "7–16" },
      { number: "03", title: "Rights of Data Subjects", range: "17–22", active: true },
      { number: "04", title: "Public Administration", range: "23–32" },
      { number: "05", title: "International Data Transfers", range: "33–36" },
      { number: "06", title: "Security & Data Breaches", range: "46–51" },
      { number: "07", title: "Sanctions & Enforcement", range: "52–54" },
      { number: "08", title: "National Authority (ANPD)", range: "55–65" },
    ],
    definitions: ["Controller", "Processor", "DPO / Encarregado", "RIPD (DPIA)"],
    article: {
      source: "LEI-13709-",
      numeral: "18",
      chapter: "III",
      title: "Rights of the data subject (Direitos do Titular)",
    },
    clauses: [
      {
        numeral: "I",
        title: "Confirmation of the existence of processing",
        description:
          "Confirmation must be issued immediately in simplified format, or within 15 days via complete dossier.",
        tag: "Art. 19",
      },
      {
        numeral: "II",
        title: "Access to the data",
        description:
          "Clear and complete access to all personal data points stored and processed by the system.",
        tag: "REST-API",
      },
      {
        numeral: "III",
        title: "Correction of incomplete, inaccurate or out-of-date data",
        description:
          "Mandatory propagation to downstream processors (operadores) within reasonable operational window.",
        tag: "Mutation",
      },
      {
        numeral: "IV",
        title: "Anonymization, blocking or deletion of unnecessary or excessive data",
        description:
          "Enforceable for data processed in non-compliance with the provisions of Lei 13.709/2018.",
        tag: "Purge",
      },
      {
        numeral: "V",
        title: "Portability of the data to another service provider",
        description:
          "Subject to ANPD technical standard regulation, safeguarding commercial and industrial trade secrets.",
        tag: "Interop",
      },
      {
        numeral: "VI",
        title: "Deletion of personal data processed with the consent",
        description:
          "Exceptions preserved under Art. 16 (compliance with statutory obligation, transfer to third party, or exclusive internal research).",
        tag: "Right-to-erase",
      },
      {
        numeral: "VII–IX",
        title: "Information on entities shared with & Revocation of consent",
        description:
          "Mandatory disclosure of all public and private entities with whom the controller shared telemetry.",
        tag: "Audit-trail",
      },
    ],
    grounds: [
      {
        numeral: "I",
        basis: "Consent (Consentimento)",
        prerequisite:
          "Free, informed, unambiguous, and for a specified purpose.",
        gdpr: "Art. 6(1)(a)",
      },
      {
        numeral: "II",
        basis: "Legal or Regulatory Obligation",
        prerequisite:
          "Strict compliance with Brazilian federal, state, or municipal law.",
        gdpr: "Art. 6(1)(c)",
      },
      {
        numeral: "III",
        basis: "Public Administration Directives",
        prerequisite:
          "Execution of public policies provided in statutory enactments.",
        gdpr: "Art. 6(1)(e)",
      },
      {
        numeral: "IV",
        basis: "Research Entities (Estudos)",
        prerequisite: "Anonymization mandated whenever operationally feasible.",
        gdpr: "Art. 89",
      },
      {
        numeral: "V",
        basis: "Contract Performance",
        prerequisite:
          "Direct execution of contract or pre-contractual steps requested.",
        gdpr: "Art. 6(1)(b)",
      },
      {
        numeral: "VI",
        basis: "Defense in Judicial/Arbitral Proceedings",
        prerequisite:
          "Exercise of constitutional rights in administrative or arbitral litigation.",
        gdpr: "Art. 9(2)(f)",
      },
      {
        numeral: "IX",
        basis: "Legitimate Interest (Legítimo Interesse)",
        prerequisite:
          "LIA documentation required; subject to fundamental rights balancing test.",
        gdpr: "Art. 6(1)(f)",
      },
      {
        numeral: "X",
        basis: "Credit Protection (Proteção do Crédito)",
        prerequisite:
          "Specific Brazilian statutory base pursuant to financial solvency code.",
        gdpr: "Sui Generis",
      },
    ],
    specs: [
      {
        id: "response-timeframe",
        label: "Response Timeframe\nParameter",
        value: "Immediate / 15 Days",
        body:
          "Art. 19 dictates an immediate simplified status response, or an exhaustive, structurally certified declaration provided within a maximum window of 15 calendar days.",
        footer: "Method: Electronic or\nPhysical",
      },
      {
        id: "incident-notification",
        label: "Incident Notification\nSLA",
        value: "3 Business Days",
        body:
          "Consolidated benchmark: Notification to the ANPD and data subjects required in a \"reasonable timeframe\", standardized to 3 business days pursuant to ANPD Res. CD/ANPD nº 15/2024.",
        footer: "Applies: Security\nIncidents > Risk Threshold",
      },
      {
        id: "dpo",
        label: "DPO / Encarregado\nArchitecture",
        value: "Mandatory (Art. 41)",
        body:
          "General controllers must appoint a DPO and publicly display contact coordinates. Simplified exemptions apply to designated small-market entities (Startups / Microenterprises) under Res. CD/ANPD nº 2/2022.",
        footer: "Scope: Publicly indexable\nregistry",
      },
      {
        id: "sanction-ceiling",
        label: "Sanction Ceiling (Art.\n52)",
        value: "2% Revenue / Max\nR$ 50M",
        body:
          "Fines of up to 2.0% of corporate group gross billings in Brazil in the preceding financial year, capped at R$ 50,000,000 per single statutory infringement.",
        footer: "Remedies: Daily fine +\nDatabase suspension",
      },
    ],
    diff: {
      engine: "Statutory Diff Engine: ANPD Res. 19/2024 Amendment",
      fromVersion: "v2020.1",
      toVersion: "v2024.1",
      note: "Art. 19 § 3º Procedural Notification Pipeline",
      previous:
        "The request shall be answered within an indefinite operational period according to industry customs.",
      updated:
        "The request shall be answered within up to 15 (fifteen) calendar days from date of verified submission.",
    },
    citations: [
      { name: "Const. Fed. Art. 5º LXXIX", type: "Fundamental Right" },
      { name: "Marco Civil (Lei 12.965)", type: "Internet Rights" },
      { name: "Código do Consumidor (CDC)", type: "Consumer Privacy" },
    ],
  },
];

export function getLaw(id: string): Law | undefined {
  const normalized = id.trim().toLowerCase();
  return LAWS.find((law) => law.id === normalized || law.slug === normalized);
}
