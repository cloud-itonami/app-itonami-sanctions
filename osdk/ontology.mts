import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSanctionsDesignation = defineObject({
  apiName: "SanctionsDesignation",
  displayName: "Sanctions Designation",
  pluralDisplayName: "Sanctions Designations",
  description: "A single sanctions designation entry from a consolidated list (OFAC, EU, UN, JP-MOF, UK, AU, CA).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceList: str(),
    designationDate: ts(),
    sanctionsProgram: str(),
    isActive: bool(),
    eventId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    legalName: str(),
    jurisdiction: str(),
    screeningScore: dbl(),
    lastScreenedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFuzzyMatchRule = defineObject({
  apiName: "FuzzyMatchRule",
  displayName: "Fuzzy Match Rule",
  pluralDisplayName: "Fuzzy Match Rules",
  description: "A configurable rule governing fuzzy name resolution and threshold-based matching between screening entities and designations.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    algorithm: str(),
    threshold: dbl(),
    isActive: bool(),
    entityId: str(),
    eventId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objListUpdateEvent = defineObject({
  apiName: "ListUpdateEvent",
  displayName: "List Update Event",
  pluralDisplayName: "List Update Events",
  description: "An event representing a change to a sanctions list, triggering re-screening of affected entities.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    sourceList: str(),
    changeType: str(),
    occurredAt: ts(),
    affectedEntityCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceReport = defineObject({
  apiName: "ComplianceReport",
  displayName: "Compliance Report",
  pluralDisplayName: "Compliance Reports",
  description: "A generated report summarizing screening results, match findings, and compliance posture for a defined scope.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    generatedAt: ts(),
    totalEntitiesScreened: int(),
    matchCount: int(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignatedEntity = defineLink({
  apiName: "designatedEntity",
  one: {
    object: objScreeningEntity,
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
      apiName: "screenedEntities",
      displayName: "screenedEntities",
      pluralDisplayName: "screenedEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppliedMatchRule = defineLink({
  apiName: "appliedMatchRule",
  one: {
    object: objScreeningEntity,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuzzyMatchRule,
    metadata: {
      apiName: "screenedEntities",
      displayName: "screenedEntities",
      pluralDisplayName: "screenedEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggeredUpdate = defineLink({
  apiName: "triggeredUpdate",
  one: {
    object: objListUpdateEvent,
    metadata: {
      apiName: "affectedDesignations",
      displayName: "affectedDesignations",
      pluralDisplayName: "affectedDesignations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionsDesignation,
    metadata: {
      apiName: "triggeringEvents",
      displayName: "triggeringEvents",
      pluralDisplayName: "triggeringEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkProducedReport = defineLink({
  apiName: "producedReport",
  one: {
    object: objScreeningEntity,
    metadata: {
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceReport,
    metadata: {
      apiName: "screenedEntities",
      displayName: "screenedEntities",
      pluralDisplayName: "screenedEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedRule = defineLink({
  apiName: "governedRule",
  one: {
    object: objListUpdateEvent,
    metadata: {
      apiName: "governedRules",
      displayName: "governedRules",
      pluralDisplayName: "governedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuzzyMatchRule,
    metadata: {
      apiName: "triggeringEvents",
      displayName: "triggeringEvents",
      pluralDisplayName: "triggeringEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sanctionsScreeningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sanctionsScreeningGovernedRecords",
      displayName: "sanctionsScreeningGovernedRecords",
      pluralDisplayName: "sanctionsScreeningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionsDesignation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sanctionsScreeningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sanctionsScreeningDomainItems",
      displayName: "sanctionsScreeningDomainItems",
      pluralDisplayName: "sanctionsScreeningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionsDesignation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestDesignation = defineCreateObjectAction({
  objectType: objSanctionsDesignation,
  apiName: "ingest-designation",
  displayName: "Ingest Designation",
  description: "Import a new sanctions designation from a source list into the ontology with validation digest computation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceList: reqStr(),
    designationDate: reqTs(),
    sanctionsProgram: reqStr(),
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
  description: "Execute a screening pass against all active designations using configured fuzzy match rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    jurisdiction: reqStr(),
    screeningScore: reqDbl(),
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
  description: "Apply a detected sanctions list change and trigger re-screening of affected entities.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    sourceList: reqStr(),
    changeType: reqStr(),
    occurredAt: reqTs(),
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
  description: "Produce a compliance report summarizing screening results, match findings, and egress posture for a defined entity scope.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    generatedAt: reqTs(),
    totalEntitiesScreened: reqInt(),
    matchCount: reqInt(),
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
  description: "Enable a fuzzy match rule for use in subsequent screening runs, transitioning from VALIDATE_ONLY to VALIDATE_AND_EXECUTE.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    algorithm: reqStr(),
    threshold: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
