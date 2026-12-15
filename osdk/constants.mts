export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-caf" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cafmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Caf" as const;
export const ONTOLOGY_DISPLAY_NAME = "CAF Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Central African Republic public-procurement compliance actors, covering RCCM/OHADA business registration, DGID tax registration, and Code de la Commande Publique (Loi N° 25.016) reserved-" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/caf-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementActor": "entityId",
  "RccmRegistration": "registrationId",
  "DgidTaxRecord": "taxRecordId",
  "ProcurementPhase": "phaseId",
  "RegulatoryBody": "bodyId",
  "StatuteProvision": "provisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-rccm-actor": {
    "objectType": "ProcurementActor",
    "primaryKey": "entityId"
  },
  "update-dgid-tax-status": {
    "objectType": "DgidTaxRecord",
    "primaryKey": "taxRecordId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "evaluate-reserved-contract-eligibility": {
    "objectType": "ProcurementActor",
    "primaryKey": "entityId"
  },
  "deactivate-regulatory-body": {
    "objectType": "RegulatoryBody",
    "primaryKey": "bodyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
