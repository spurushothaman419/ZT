import { Section } from './types';

export const BOOK_TITLE = "Practical Zero Trust Architecture: A Hands-On Guide for Modern Cybersecurity";

export const TABLE_OF_CONTENTS: Section[] = [
  {
    id: 'part-1',
    title: 'PART I — Foundations of Zero Trust',
    items: [
      { id: 'ch-1', title: 'Chapter 1 — Why Zero Trust is Mandatory Today', type: 'chapter' },
      { id: 'ch-2', title: 'Chapter 2 — NIST 800-207: The Core Logical Components', type: 'chapter' },
      { id: 'ch-3', title: 'Chapter 3 — CISA Zero Trust Maturity Model 2.0', type: 'chapter' },
      { id: 'ch-4', title: 'Chapter 4 — Designing Trust Algorithms, Policies & Telemetry Sources', type: 'chapter' },
    ]
  },
  {
    id: 'part-2',
    title: 'PART II — Identity Zero Trust (Identity ZT)',
    items: [
      { id: 'ch-5', title: 'Chapter 5 — Modern IAM Foundations (PingOne, Azure AD, AWS IAM)', type: 'chapter' },
      { id: 'ch-6', title: 'Chapter 6 — MFA, FIDO2, Passwordless Methods', type: 'chapter' },
      { id: 'ch-7', title: 'Chapter 7 — Just-in-Time Access, Least Privilege, Privileged Access Security', type: 'chapter' },
      { id: 'ch-8', title: 'Chapter 8 — Identity Governance, Segregation of Duties, Behavioral Biometrics', type: 'chapter' },
      { id: 'lab-1', title: 'Lab: PingOne SSO + MFA', type: 'lab' },
      { id: 'lab-2', title: 'Lab: Azure Conditional Access Rules', type: 'lab' },
      { id: 'lab-3', title: 'Lab: Zero Trust Identity Lab using OAuth/OIDC', type: 'lab' },
    ]
  },
  {
    id: 'part-3',
    title: 'PART III — Network Zero Trust (Network ZT)',
    items: [
      { id: 'ch-9', title: 'Chapter 9 — Micro-Segmentation vs Macro-Segmentation', type: 'chapter' },
      { id: 'ch-10', title: 'Chapter 10 — NAC with Cisco ISE, FortiNAC, Zero Trust Network Access', type: 'chapter' },
      { id: 'ch-11', title: 'Chapter 11 — SD-WAN + SASE Design Patterns', type: 'chapter' },
      { id: 'ch-12', title: 'Chapter 12 — Firewall Zero Trust Controls (Palo Alto, Fortinet, Cisco FTD)', type: 'chapter' },
      { id: 'ch-13', title: 'Chapter 13 — TLS Inspection, DNS Security, Egress Controls', type: 'chapter' },
      { id: 'lab-4', title: 'Lab: Cisco ISE 802.1X policy', type: 'lab' },
      { id: 'lab-5', title: 'Lab: Palo Alto dynamic segmentation', type: 'lab' },
      { id: 'lab-6', title: 'Lab: FortiGate + SD-WAN + SASE tunnel', type: 'lab' },
      { id: 'lab-7', title: 'Lab: Zero Trust Firewall App-ID mapping', type: 'lab' },
    ]
  },
  {
    id: 'part-4',
    title: 'PART IV — Workload Zero Trust (Workload ZT)',
    items: [
      { id: 'ch-14', title: 'Chapter 14 — Securing Modern Workloads (VMs, Containers, Serverless)', type: 'chapter' },
      { id: 'ch-15', title: 'Chapter 15 — Kubernetes Zero Trust (Istio mTLS, Kyverno, Falco)', type: 'chapter' },
      { id: 'ch-16', title: 'Chapter 16 — Cloud ZT for AWS & Azure (Landing Zones)', type: 'chapter' },
      { id: 'ch-17', title: 'Chapter 17 — API Zero Trust & Microgateway Architecture', type: 'chapter' },
      { id: 'lab-8', title: 'Lab: Kubernetes mTLS + Istio injection', type: 'lab' },
      { id: 'lab-9', title: 'Lab: AWS Zero Trust VPC segmentation', type: 'lab' },
      { id: 'lab-10', title: 'Lab: Azure Policy for workload lockdown', type: 'lab' },
      { id: 'lab-11', title: 'Lab: API Gateway + WAF rule authoring', type: 'lab' },
    ]
  },
  {
    id: 'part-5',
    title: 'PART V — Data Zero Trust (Data ZT)',
    items: [
      { id: 'ch-18', title: 'Chapter 18 — Classifying Sensitive Data (PII, PHI, PCI, FTI)', type: 'chapter' },
      { id: 'ch-19', title: 'Chapter 19 — DSPM frameworks (Varonis, BigID, Securiti.ai)', type: 'chapter' },
      { id: 'ch-20', title: 'Chapter 20 — Encryption, Tokenization, Key Management (HSM, KMS)', type: 'chapter' },
      { id: 'ch-21', title: 'Chapter 21 — Data Access Governance Policies', type: 'chapter' },
      { id: 'lab-12', title: 'Lab: ELK + DSPM integration', type: 'lab' },
      { id: 'lab-13', title: 'Lab: Azure Purview or BigID sample', type: 'lab' },
      { id: 'lab-14', title: 'Lab: KMS key rotation automation', type: 'lab' },
      { id: 'lab-15', title: 'Lab: DLP rules with CASB', type: 'lab' },
    ]
  },
  {
    id: 'part-6',
    title: 'PART VI — SOC Automation & Zero Trust',
    items: [
      { id: 'ch-22', title: 'Chapter 22 — Building a Zero Trust SOC', type: 'chapter' },
      { id: 'ch-23', title: 'Chapter 23 — Zero Trust Logging Architecture (Elastic Stack)', type: 'chapter' },
      { id: 'ch-24', title: 'Chapter 24 — XDR-Driven Threat Detection (Cortex XDR, CrowdStrike)', type: 'chapter' },
      { id: 'ch-25', title: 'Chapter 25 — SIEM Correlation Rules for Zero Trust Events', type: 'chapter' },
      { id: 'ch-26', title: 'Chapter 26 — SOAR Playbooks (XSOAR Automation)', type: 'chapter' },
      { id: 'ch-27', title: 'Chapter 27 — MITRE ATT&CK Zero Trust Use Cases', type: 'chapter' },
      { id: 'lab-16', title: 'Lab: Elastic Agent + XDR telemetry ingestion', type: 'lab' },
      { id: 'lab-17', title: 'Lab: XSOAR playbook for identity-risk automation', type: 'lab' },
      { id: 'lab-18', title: 'Lab: Zero Trust SIEM correlation with sample logs', type: 'lab' },
      { id: 'lab-19', title: 'Lab: MITRE ATT&CK mapping in ELK', type: 'lab' },
    ]
  },
  {
    id: 'part-7',
    title: 'PART VII — Implementation Blueprints',
    items: [
      { id: 'ch-28', title: 'Chapter 28 — Enterprise ZT Architecture (Full Design)', type: 'chapter' },
      { id: 'ch-29', title: 'Chapter 29 — SLED Government Zero Trust Blueprint', type: 'chapter' },
      { id: 'ch-30', title: 'Chapter 30 — Healthcare ZT (HIPAA, HITECH)', type: 'chapter' },
      { id: 'ch-31', title: 'Chapter 31 — Cloud Zero Trust (AWS/Azure)', type: 'chapter' },
    ]
  },
  {
    id: 'part-8',
    title: 'PART VIII — Assessments, Governance & Templates',
    items: [
      { id: 'ch-32', title: 'Chapter 32 — Zero Trust Maturity Assessment (ZTA + CISA ZTMM)', type: 'chapter' },
      { id: 'ch-33', title: 'Chapter 33 — Reference Architectures & Policy Templates', type: 'chapter' },
      { id: 'ch-34', title: 'Chapter 34 — Security KPIs, Dashboards & Continuous Monitoring', type: 'chapter' },
      { id: 'ch-35', title: 'Chapter 35 — Governance, Risk and Compliance (NIST 800-53, ISO 27001)', type: 'chapter' },
    ]
  },
  {
    id: 'part-9',
    title: 'PART IX — Final Section',
    items: [
      { id: 'ch-36', title: 'Chapter 36 — 10 Zero Trust Case Studies', type: 'chapter' },
      { id: 'ch-37', title: 'Chapter 37 — Common Failure Patterns', type: 'chapter' },
      { id: 'ch-38', title: 'Chapter 38 — SLED IT Inc. Zero Trust Framework 2025', type: 'chapter' },
      { id: 'ch-39', title: 'Chapter 39 — Tools, Roadmaps & Implementation Checklist', type: 'chapter' },
      { id: 'ch-40', title: 'Chapter 40 — Conclusion: Future of Zero Trust (AI, GenAI, Quantum)', type: 'chapter' },
    ]
  },
];
