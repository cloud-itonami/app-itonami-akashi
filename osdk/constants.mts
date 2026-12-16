export const REPO_FULL_NAME = "cloud-itonami/app-itonami-akashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-akashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.akashiaddisclosuretransparency" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAkashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Akashi Ad-Disclosure Transparency Ontology" as const;
export const ONTOLOGY_SUMMARY = "A source-cited EAVT graph ontology for ingesting public advertising transparency disclosures from platform ad libraries into validated, auditable records." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "akashiAdDisclosureTransparencyToRepositoryAnchor",
    "fromObject": "AdvertiserIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "akashiAdDisclosureTransparencyToCanonicalParent",
    "fromObject": "AdvertiserIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 11 as const;
export const SDK_PACKAGE_NAME = "@itonami/akashi-ad-disclosure-transparency-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdvertiserIdentity": "entityId",
  "CreativeDisclosure": "entityId",
  "DeliveryDisclosure": "entityId",
  "LandingEvidence": "entityId",
  "SourcePolicySnapshot": "entityId",
  "SourcePolicyApproval": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-advertiser-identity": {
    "objectType": "AdvertiserIdentity",
    "primaryKey": "entityId"
  },
  "ingest-platform-ad-library": {
    "objectType": "CreativeDisclosure",
    "primaryKey": "entityId"
  },
  "capture-landing-evidence": {
    "objectType": "LandingEvidence",
    "primaryKey": "entityId"
  },
  "validate-creative-disclosure": {
    "objectType": "CreativeDisclosure",
    "primaryKey": "entityId"
  },
  "approve-source-policy": {
    "objectType": "SourcePolicyApproval",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
