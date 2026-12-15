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
  description: "Common governed interface for cloud-itonami/app-itonami-akashi under ADR-2608130100 and ADR-0093.",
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

export const objPlatformSourcePolicySnapshot = defineObject({
  apiName: "PlatformSourcePolicySnapshot",
  displayName: "Platform Source Policy Snapshot",
  pluralDisplayName: "Platform Source Policy Snapshots",
  description: "Immutable snapshot of a platform's advertising disclosure policy at a point in time, captured from public policy pages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platformName: str(),
    policyUrl: str(),
    capturedAt: ts(),
    policyVersionHash: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvertiserIdentity = defineObject({
  apiName: "AdvertiserIdentity",
  displayName: "Advertiser Identity",
  pluralDisplayName: "Advertiser Identitys",
  description: "Advertiser identity as disclosed by source platforms in their ad libraries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosedName: str(),
    disclosedDomain: str(),
    registrationCountry: str(),
    firstSeenAt: ts(),
    lastSeenAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCreativeDisclosure = defineObject({
  apiName: "CreativeDisclosure",
  displayName: "Creative Disclosure",
  pluralDisplayName: "Creative Disclosures",
  description: "Text and media hash evidence for individual ad creatives as disclosed in platform ad libraries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    creativeTextHash: str(),
    creativeMediaHash: str(),
    creativeFormat: str(),
    disclosedAt: ts(),
    hasLandingUrl: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryDisclosure = defineObject({
  apiName: "DeliveryDisclosure",
  displayName: "Delivery Disclosure",
  pluralDisplayName: "Delivery Disclosures",
  description: "Delivery period, region, spend range, and impression range data as disclosed by platforms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deliveryStart: ts(),
    deliveryEnd: ts(),
    targetRegion: str(),
    spendRangeLow: dbl(),
    spendRangeHigh: dbl(),
    impressionRangeLow: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandingEvidence = defineObject({
  apiName: "LandingEvidence",
  displayName: "Landing Evidence",
  pluralDisplayName: "Landing Evidences",
  description: "Landing URL, domain, redirect chain, and content hash evidence captured from ad creatives.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    landingUrl: str(),
    landingDomain: str(),
    redirectChainLength: int(),
    contentHash: str(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourcePolicyApproval = defineObject({
  apiName: "SourcePolicyApproval",
  displayName: "Source Policy Approval",
  pluralDisplayName: "Source Policy Approvals",
  description: "Approval record for a source policy snapshot, tracking review status and approver identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverId: str(),
    approvalStatus: str(),
    approvedAt: ts(),
    reviewNotes: str(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlatformSourcePolicyHasAdvertiser = defineLink({
  apiName: "platformSourcePolicyHasAdvertiser",
  one: {
    object: objPlatformSourcePolicySnapshot,
    metadata: {
      apiName: "advertiserIdentities",
      displayName: "advertiserIdentities",
      pluralDisplayName: "advertiserIdentities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvertiserIdentity,
    metadata: {
      apiName: "sourcePolicySnapshots",
      displayName: "sourcePolicySnapshots",
      pluralDisplayName: "sourcePolicySnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvertiserIdentityHasCreativeDisclosure = defineLink({
  apiName: "advertiserIdentityHasCreativeDisclosure",
  one: {
    object: objAdvertiserIdentity,
    metadata: {
      apiName: "creativeDisclosures",
      displayName: "creativeDisclosures",
      pluralDisplayName: "creativeDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreativeDisclosure,
    metadata: {
      apiName: "advertiserIdentity",
      displayName: "advertiserIdentity",
      pluralDisplayName: "advertiserIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCreativeDisclosureHasDeliveryDisclosure = defineLink({
  apiName: "creativeDisclosureHasDeliveryDisclosure",
  one: {
    object: objCreativeDisclosure,
    metadata: {
      apiName: "deliveryDisclosures",
      displayName: "deliveryDisclosures",
      pluralDisplayName: "deliveryDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryDisclosure,
    metadata: {
      apiName: "creativeDisclosure",
      displayName: "creativeDisclosure",
      pluralDisplayName: "creativeDisclosure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCreativeDisclosureHasLandingEvidence = defineLink({
  apiName: "creativeDisclosureHasLandingEvidence",
  one: {
    object: objCreativeDisclosure,
    metadata: {
      apiName: "landingEvidences",
      displayName: "landingEvidences",
      pluralDisplayName: "landingEvidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandingEvidence,
    metadata: {
      apiName: "creativeDisclosure",
      displayName: "creativeDisclosure",
      pluralDisplayName: "creativeDisclosure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlatformSourcePolicyHasApproval = defineLink({
  apiName: "platformSourcePolicyHasApproval",
  one: {
    object: objPlatformSourcePolicySnapshot,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourcePolicyApproval,
    metadata: {
      apiName: "sourcePolicySnapshot",
      displayName: "sourcePolicySnapshot",
      pluralDisplayName: "sourcePolicySnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestPlatformAdLibrary = defineCreateObjectAction({
  objectType: objPlatformSourcePolicySnapshot,
  apiName: "ingest-platform-ad-library",
  displayName: "Ingest Platform Ad Library",
  description: "Parse a platform ad library fixture and create or update PlatformSourcePolicySnapshot records with captured policy metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platformName: reqStr(),
    policyUrl: reqStr(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSourcePolicy = defineCreateObjectAction({
  objectType: objSourcePolicyApproval,
  apiName: "approve-source-policy",
  displayName: "Approve Source Policy",
  description: "Create a SourcePolicyApproval record linking a PlatformSourcePolicySnapshot to a reviewer with approval status and notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverId: reqStr(),
    approvalStatus: reqStr(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureLandingEvidence = defineCreateObjectAction({
  objectType: objLandingEvidence,
  apiName: "capture-landing-evidence",
  displayName: "Capture Landing Evidence",
  description: "Record landing URL, domain extraction, redirect chain length, and content hash for a creative disclosure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    landingUrl: reqStr(),
    landingDomain: reqStr(),
    redirectChainLength: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAdvertiserIdentity = defineCreateObjectAction({
  objectType: objAdvertiserIdentity,
  apiName: "register-advertiser-identity",
  displayName: "Register Advertiser Identity",
  description: "Create or upsert an AdvertiserIdentity record from disclosed platform data, tracking first and last seen timestamps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosedName: reqStr(),
    disclosedDomain: reqStr(),
    registrationCountry: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateCreativeDisclosure = defineCreateObjectAction({
  objectType: objCreativeDisclosure,
  apiName: "validate-creative-disclosure",
  displayName: "Validate Creative Disclosure",
  description: "Run lexicon shape validation on a CreativeDisclosure record to ensure required hashes and format fields are present and well-formed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    creativeTextHash: reqStr(),
    creativeMediaHash: reqStr(),
    creativeFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
