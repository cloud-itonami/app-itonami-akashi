export const REPO_FULL_NAME = "cloud-itonami/app-itonami-akashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-akashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.akashiaddisclosuretransparency" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAkashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Akashi Ad-Disclosure Transparency Ontology" as const;
export const ONTOLOGY_SUMMARY = "Source-cited EAVT graph ontology for ingesting public advertising transparency disclosures from platform ad libraries into verifiable, cross-linkable evidence records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/akashi-ad-disclosure-transparency-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PlatformSourcePolicySnapshot": "entityId",
  "AdvertiserIdentity": "entityId",
  "CreativeDisclosure": "entityId",
  "DeliveryDisclosure": "entityId",
  "LandingEvidence": "entityId",
  "SourcePolicyApproval": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-platform-ad-library": {
    "objectType": "PlatformSourcePolicySnapshot",
    "primaryKey": "entityId"
  },
  "approve-source-policy": {
    "objectType": "SourcePolicyApproval",
    "primaryKey": "entityId"
  },
  "capture-landing-evidence": {
    "objectType": "LandingEvidence",
    "primaryKey": "entityId"
  },
  "register-advertiser-identity": {
    "objectType": "AdvertiserIdentity",
    "primaryKey": "entityId"
  },
  "validate-creative-disclosure": {
    "objectType": "CreativeDisclosure",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
