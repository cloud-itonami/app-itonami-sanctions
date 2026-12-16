<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sanctions — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sanctions-v1`
- **Display Name**: Sanctions List Screening Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sanctionsScreeningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sanctionsScreeningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `SanctionsDesignation` (PK: `entityId`) — A single sanctions designation entry from a consolidated list (OFAC, EU, UN, JP-MOF, UK, AU, CA).
- `ScreeningEntity` (PK: `entityId`) — An entity subject to sanctions screening against consolidated lists.
- `FuzzyMatchRule` (PK: `ruleId`) — A configurable rule governing fuzzy name resolution and threshold-based matching between screening entities and designations.
- `ListUpdateEvent` (PK: `eventId`) — An event representing a change to a sanctions list, triggering re-screening of affected entities.
- `ComplianceReport` (PK: `reportId`) — A generated report summarizing screening results, match findings, and compliance posture for a defined scope.
