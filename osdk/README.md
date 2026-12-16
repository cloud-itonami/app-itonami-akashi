<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-akashi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-akashi-v1`
- **Display Name**: Akashi Ad-Disclosure Transparency Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `akashiAdDisclosureTransparencyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `akashiAdDisclosureTransparencyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 11 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AdvertiserIdentity` (PK: `entityId`) — An advertiser identity as disclosed by a source platform's ad library, including legal name, registration details, and verification status.
- `CreativeDisclosure` (PK: `entityId`) — A creative asset disclosure record containing text, media hashes, and targeting summaries as published in a platform ad library.
- `DeliveryDisclosure` (PK: `entityId`) — A delivery disclosure record capturing period, region, spend range, and impression range as published by a platform.
- `LandingEvidence` (PK: `entityId`) — Evidence captured from an ad's landing URL including domain, redirect chain, and content hash.
- `SourcePolicySnapshot` (PK: `entityId`) — A point-in-time snapshot of a platform's advertising source policy, including disclosure requirements and enforcement posture.
- `SourcePolicyApproval` (PK: `entityId`) — An approval record for a source policy snapshot, documenting who approved it and under what governance gates.
