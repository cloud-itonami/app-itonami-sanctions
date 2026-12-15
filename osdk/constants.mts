export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sanctions" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sanctions-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sanctionslistscreening" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSanctions" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sanctions List Screening Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for consolidated sanctions-list reference covering OFAC, EU, UN, JP-MOF, UK, AU, and CA designations with entity matching, fuzzy name resolution, and compliance reporting." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sanctions-list-screening-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SanctionsDesignation": "entityId",
  "ScreeningEntity": "entityId",
  "ComplianceReport": "entityId",
  "ListUpdateEvent": "entityId",
  "FuzzyMatchRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-designation": {
    "objectType": "SanctionsDesignation",
    "primaryKey": "entityId"
  },
  "run-screening": {
    "objectType": "ScreeningEntity",
    "primaryKey": "entityId"
  },
  "generate-compliance-report": {
    "objectType": "ComplianceReport",
    "primaryKey": "entityId"
  },
  "process-list-update": {
    "objectType": "ListUpdateEvent",
    "primaryKey": "entityId"
  },
  "activate-match-rule": {
    "objectType": "FuzzyMatchRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
