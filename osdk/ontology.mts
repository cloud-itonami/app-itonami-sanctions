import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sanctions under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSanctionsDesignation = defineObject({
  apiName: "SanctionsDesignation",
  displayName: "Sanctions Designation",
  pluralDisplayName: "Sanctions Designations",
  description: "A single sanctions listing entry from any of the supported authorities (OFAC, EU, UN, JP-MOF, UK, AU, CA).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    designationId: str(),
    authorityCode: str(),
    listedName: str(),
    alternateNames: str(),
    designationDate: ts(),
    sanctionsProgram: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScreeningEntity = defineObject({
  apiName: "ScreeningEntity",
  displayName: "Screening Entity",
  pluralDisplayName: "Screening Entitys",
  description: "An entity subject to sanctions screening against consolidated lists.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningEntityId: str(),
    entityName: str(),
    jurisdiction: str(),
    matchScore: dbl(),
    screeningTimestamp: ts(),
    isCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceReport = defineObject({
  apiName: "ComplianceReport",
  displayName: "Compliance Report",
  pluralDisplayName: "Compliance Reports",
  description: "A generated compliance report summarizing screening results and potential matches.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    reportTitle: str(),
    generatedAt: ts(),
    totalHits: int(),
    highConfidenceHits: int(),
    reportStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objListUpdateEvent = defineObject({
  apiName: "ListUpdateEvent",
  displayName: "List Update Event",
  pluralDisplayName: "List Update Events",
  description: "An event capturing a change to a sanctions list (addition, removal, or modification).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventId: str(),
    changeType: str(),
    sourceAuthority: str(),
    eventTimestamp: ts(),
    affectedDesignationIds: str(),
    isProcessed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFuzzyMatchRule = defineObject({
  apiName: "FuzzyMatchRule",
  displayName: "Fuzzy Match Rule",
  pluralDisplayName: "Fuzzy Match Rules",
  description: "A configuration rule governing fuzzy name resolution and matching thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleId: str(),
    algorithmName: str(),
    thresholdScore: dbl(),
    normalizationLevel: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignationOfEntity = defineLink({
  apiName: "designationOfEntity",
  one: {
    object: objSanctionsDesignation,
    metadata: {
      apiName: "screeningEntities",
      displayName: "screeningEntities",
      pluralDisplayName: "screeningEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScreeningEntity,
    metadata: {
      apiName: "designation",
      displayName: "designation",
      pluralDisplayName: "designation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportCoversScreening = defineLink({
  apiName: "reportCoversScreening",
  one: {
    object: objComplianceReport,
    metadata: {
      apiName: "screeningEntities",
      displayName: "screeningEntities",
      pluralDisplayName: "screeningEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScreeningEntity,
    metadata: {
      apiName: "coveringReport",
      displayName: "coveringReport",
      pluralDisplayName: "coveringReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUpdateAffectsDesignation = defineLink({
  apiName: "updateAffectsDesignation",
  one: {
    object: objListUpdateEvent,
    metadata: {
      apiName: "designations",
      displayName: "designations",
      pluralDisplayName: "designations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionsDesignation,
    metadata: {
      apiName: "affectingUpdate",
      displayName: "affectingUpdate",
      pluralDisplayName: "affectingUpdate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleAppliedToScreening = defineLink({
  apiName: "ruleAppliedToScreening",
  one: {
    object: objFuzzyMatchRule,
    metadata: {
      apiName: "screeningEntities",
      displayName: "screeningEntities",
      pluralDisplayName: "screeningEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScreeningEntity,
    metadata: {
      apiName: "appliedRule",
      displayName: "appliedRule",
      pluralDisplayName: "appliedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportSummarizesUpdates = defineLink({
  apiName: "reportSummarizesUpdates",
  one: {
    object: objComplianceReport,
    metadata: {
      apiName: "updateEvents",
      displayName: "updateEvents",
      pluralDisplayName: "updateEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListUpdateEvent,
    metadata: {
      apiName: "summarizingReport",
      displayName: "summarizingReport",
      pluralDisplayName: "summarizingReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestDesignation = defineCreateObjectAction({
  objectType: objSanctionsDesignation,
  apiName: "ingest-designation",
  displayName: "Ingest Designation",
  description: "Create or update a sanctions designation record from an authority feed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    designationId: reqStr(),
    authorityCode: reqStr(),
    listedName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunScreening = defineCreateObjectAction({
  objectType: objScreeningEntity,
  apiName: "run-screening",
  displayName: "Run Screening",
  description: "Execute a screening pass against consolidated sanctions lists for an entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningEntityId: reqStr(),
    entityName: reqStr(),
    jurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateComplianceReport = defineCreateObjectAction({
  objectType: objComplianceReport,
  apiName: "generate-compliance-report",
  displayName: "Generate Compliance Report",
  description: "Produce a compliance report summarizing recent screening results and hits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    reportTitle: reqStr(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessListUpdate = defineCreateObjectAction({
  objectType: objListUpdateEvent,
  apiName: "process-list-update",
  displayName: "Process List Update",
  description: "Mark a list update event as processed and propagate changes to designations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventId: reqStr(),
    changeType: reqStr(),
    sourceAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMatchRule = defineCreateObjectAction({
  objectType: objFuzzyMatchRule,
  apiName: "activate-match-rule",
  displayName: "Activate Match Rule",
  description: "Enable or disable a fuzzy matching rule for use in screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleId: reqStr(),
    algorithmName: reqStr(),
    thresholdScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
