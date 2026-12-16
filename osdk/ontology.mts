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

export const objAdvertiserIdentity = defineObject({
  apiName: "AdvertiserIdentity",
  displayName: "Advertiser Identity",
  pluralDisplayName: "Advertiser Identitys",
  description: "An advertiser identity as disclosed by a source platform's ad library, including legal name, registration details, and verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosedLegalName: str(),
    registrationCountry: str(),
    verificationStatus: str(),
    firstSeenTimestamp: ts(),
    isActive: bool(),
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

export const objCreativeDisclosure = defineObject({
  apiName: "CreativeDisclosure",
  displayName: "Creative Disclosure",
  pluralDisplayName: "Creative Disclosures",
  description: "A creative asset disclosure record containing text, media hashes, and targeting summaries as published in a platform ad library.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    creativeTextHash: str(),
    mediaHash: str(),
    targetingSummary: str(),
    platformAdLibraryId: str(),
    ingestedAt: ts(),
    validationPassed: bool(),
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

export const objDeliveryDisclosure = defineObject({
  apiName: "DeliveryDisclosure",
  displayName: "Delivery Disclosure",
  pluralDisplayName: "Delivery Disclosures",
  description: "A delivery disclosure record capturing period, region, spend range, and impression range as published by a platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deliveryStart: ts(),
    deliveryEnd: ts(),
    regionCode: str(),
    spendRangeLow: dbl(),
    spendRangeHigh: dbl(),
    impressionRangeLow: int(),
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

export const objLandingEvidence = defineObject({
  apiName: "LandingEvidence",
  displayName: "Landing Evidence",
  pluralDisplayName: "Landing Evidences",
  description: "Evidence captured from an ad's landing URL including domain, redirect chain, and content hash.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    landingUrl: str(),
    resolvedDomain: str(),
    contentHash: str(),
    redirectChainLength: int(),
    capturedAt: ts(),
    malakFlagged: bool(),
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

export const objSourcePolicySnapshot = defineObject({
  apiName: "SourcePolicySnapshot",
  displayName: "Source Policy Snapshot",
  pluralDisplayName: "Source Policy Snapshots",
  description: "A point-in-time snapshot of a platform's advertising source policy, including disclosure requirements and enforcement posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platformName: str(),
    policyVersion: str(),
    disclosureRequired: bool(),
    snapshotTakenAt: ts(),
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

export const objSourcePolicyApproval = defineObject({
  apiName: "SourcePolicyApproval",
  displayName: "Source Policy Approval",
  pluralDisplayName: "Source Policy Approvals",
  description: "An approval record for a source policy snapshot, documenting who approved it and under what governance gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverId: str(),
    approvalTimestamp: ts(),
    governanceGate: str(),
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

export const linkSourcePolicySnapshotApprovedByApproval = defineLink({
  apiName: "sourcePolicySnapshotApprovedByApproval",
  one: {
    object: objSourcePolicySnapshot,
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

export const linkSourcePolicySnapshotGovernsAdvertiserIdentity = defineLink({
  apiName: "sourcePolicySnapshotGovernsAdvertiserIdentity",
  one: {
    object: objSourcePolicySnapshot,
    metadata: {
      apiName: "governedAdvertiserIdentities",
      displayName: "governedAdvertiserIdentities",
      pluralDisplayName: "governedAdvertiserIdentities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvertiserIdentity,
    metadata: {
      apiName: "governingSourcePolicySnapshot",
      displayName: "governingSourcePolicySnapshot",
      pluralDisplayName: "governingSourcePolicySnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "akashiAdDisclosureTransparencyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "akashiAdDisclosureTransparencyGovernedRecords",
      displayName: "akashiAdDisclosureTransparencyGovernedRecords",
      pluralDisplayName: "akashiAdDisclosureTransparencyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvertiserIdentity,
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
  apiName: "akashiAdDisclosureTransparencyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "akashiAdDisclosureTransparencyDomainItems",
      displayName: "akashiAdDisclosureTransparencyDomainItems",
      pluralDisplayName: "akashiAdDisclosureTransparencyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvertiserIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAdvertiserIdentity = defineCreateObjectAction({
  objectType: objAdvertiserIdentity,
  apiName: "register-advertiser-identity",
  displayName: "Register Advertiser Identity",
  description: "Registers a new advertiser identity extracted from a platform ad library disclosure into the EAVT graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosedLegalName: reqStr(),
    registrationCountry: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestPlatformAdLibrary = defineCreateObjectAction({
  objectType: objCreativeDisclosure,
  apiName: "ingest-platform-ad-library",
  displayName: "Ingest Platform Ad Library",
  description: "Parses and ingests a platform ad library fixture or live capture into creative disclosure records with lexicon shape validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    creativeTextHash: reqStr(),
    mediaHash: reqStr(),
    targetingSummary: reqStr(),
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
  description: "Captures landing URL, redirect chain, and content hash evidence for a creative disclosure, flagging malak candidates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    landingUrl: reqStr(),
    resolvedDomain: reqStr(),
    contentHash: reqStr(),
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
  description: "Runs lexicon shape validation on a creative disclosure record and sets the validationPassed flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    creativeTextHash: reqStr(),
    mediaHash: reqStr(),
    targetingSummary: reqStr(),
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
  description: "Creates a governance approval record for a source policy snapshot, binding validation digest to execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverId: reqStr(),
    approvalTimestamp: reqTs(),
    governanceGate: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
