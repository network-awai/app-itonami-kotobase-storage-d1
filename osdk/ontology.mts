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

export const objImmutableBlock = defineObject({
  apiName: "ImmutableBlock",
  displayName: "Immutable Block",
  pluralDisplayName: "Immutable Blocks",
  description: "A content-addressed immutable block persisted through the D1 or R2 storage backend, identified by its CID.",
  primaryKeyPropertyApiName: "blockId",
  titlePropertyApiName: "blockId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blockId: str(),
    contentCid: str(),
    payloadSizeBytes: int(),
    storageBackend: str(),
    isReplicated: bool(),
    refId: str(),
    projectionId: str(),
    backfillId: str(),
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

export const objMutableRef = defineObject({
  apiName: "MutableRef",
  displayName: "Mutable Reference",
  pluralDisplayName: "Mutable References",
  description: "A mutable pointer that references an ImmutableBlock and can be advanced to point to a new block, enabling content-addressed versioning.",
  primaryKeyPropertyApiName: "refId",
  titlePropertyApiName: "refId",
  implementsInterfaces: interfaceMapping,
  properties: {
    refId: str(),
    currentBlockCid: str(),
    previousBlockCid: str(),
    advanceCount: int(),
    lastAdvancedAt: ts(),
    isActive: bool(),
    blockId: str(),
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

export const objDatomicProjection = defineObject({
  apiName: "DatomicProjection",
  displayName: "Datomic Projection",
  pluralDisplayName: "Datomic Projections",
  description: "A Datomic-shaped projection derived from immutable blocks, used for query-time graph traversal and temporal indexing.",
  primaryKeyPropertyApiName: "projectionId",
  titlePropertyApiName: "projectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    projectionId: str(),
    sourceBlockCid: str(),
    txCount: int(),
    lastProjectedAt: ts(),
    isConsistent: bool(),
    schemaVersion: str(),
    tenantId: str(),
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

export const objR2BackfillRecord = defineObject({
  apiName: "R2BackfillRecord",
  displayName: "R2 Backfill Record",
  pluralDisplayName: "R2 Backfill Records",
  description: "A record tracking the migration of blocks from D1 to R2 storage, including authority cutover status.",
  primaryKeyPropertyApiName: "backfillId",
  titlePropertyApiName: "backfillId",
  implementsInterfaces: interfaceMapping,
  properties: {
    backfillId: str(),
    sourceBlockCid: str(),
    r2ObjectKey: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    bytesTransferred: int(),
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

export const objSloQualification = defineObject({
  apiName: "SloQualification",
  displayName: "SLO Qualification",
  pluralDisplayName: "SLO Qualifications",
  description: "A qualification record validating that storage operations meet defined service-level objectives for latency, throughput, and availability.",
  primaryKeyPropertyApiName: "qualificationId",
  titlePropertyApiName: "qualificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    qualificationId: str(),
    targetLatencyMs: dbl(),
    measuredLatencyMs: dbl(),
    isQualified: bool(),
    sampleCount: int(),
    qualifiedAt: ts(),
    sloTier: str(),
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

export const objTenantScope = defineObject({
  apiName: "TenantScope",
  displayName: "Tenant Scope",
  pluralDisplayName: "Tenant Scopes",
  description: "A tenant-scoped access boundary that governs which blocks, refs, and projections a tenant can read or write, with deny-by-default authorization.",
  primaryKeyPropertyApiName: "tenantId",
  titlePropertyApiName: "tenantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenantId: str(),
    tenantName: str(),
    isSuspended: bool(),
    allowedCapabilities: str(),
    suspendedAt: ts(),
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

export const linkBlockHasMutableRef = defineLink({
  apiName: "blockHasMutableRef",
  one: {
    object: objImmutableBlock,
    metadata: {
      apiName: "mutableRefs",
      displayName: "mutableRefs",
      pluralDisplayName: "mutableRefs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMutableRef,
    metadata: {
      apiName: "sourceBlock",
      displayName: "sourceBlock",
      pluralDisplayName: "sourceBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockId",
});

export const linkMutableRefPointsToBlock = defineLink({
  apiName: "mutableRefPointsToBlock",
  one: {
    object: objMutableRef,
    metadata: {
      apiName: "pointedBlocks",
      displayName: "pointedBlocks",
      pluralDisplayName: "pointedBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImmutableBlock,
    metadata: {
      apiName: "referencingRef",
      displayName: "referencingRef",
      pluralDisplayName: "referencingRef",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "refId",
});

export const linkProjectionDerivedFromBlock = defineLink({
  apiName: "projectionDerivedFromBlock",
  one: {
    object: objDatomicProjection,
    metadata: {
      apiName: "sourceBlocks",
      displayName: "sourceBlocks",
      pluralDisplayName: "sourceBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImmutableBlock,
    metadata: {
      apiName: "derivedProjection",
      displayName: "derivedProjection",
      pluralDisplayName: "derivedProjection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "projectionId",
});

export const linkBackfillTargetsBlock = defineLink({
  apiName: "backfillTargetsBlock",
  one: {
    object: objR2BackfillRecord,
    metadata: {
      apiName: "backfilledBlocks",
      displayName: "backfilledBlocks",
      pluralDisplayName: "backfilledBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImmutableBlock,
    metadata: {
      apiName: "backfillRecord",
      displayName: "backfillRecord",
      pluralDisplayName: "backfillRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "backfillId",
});

export const linkTenantGovernsProjection = defineLink({
  apiName: "tenantGovernsProjection",
  one: {
    object: objTenantScope,
    metadata: {
      apiName: "governedProjections",
      displayName: "governedProjections",
      pluralDisplayName: "governedProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomicProjection,
    metadata: {
      apiName: "governingTenant",
      displayName: "governingTenant",
      pluralDisplayName: "governingTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenantId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaseStorageD1OntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaseStorageD1OntologyGovernedRecords",
      displayName: "kotobaseStorageD1OntologyGovernedRecords",
      pluralDisplayName: "kotobaseStorageD1OntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImmutableBlock,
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
  apiName: "kotobaseStorageD1OntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaseStorageD1OntologyDomainItems",
      displayName: "kotobaseStorageD1OntologyDomainItems",
      pluralDisplayName: "kotobaseStorageD1OntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImmutableBlock,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPersistImmutableBlock = defineCreateObjectAction({
  objectType: objImmutableBlock,
  apiName: "persist-immutable-block",
  displayName: "Persist Immutable Block",
  description: "Creates a new immutable block record with content-addressed CID and records the storage backend used for persistence.",
  status: "active",
  parameterConfiguration: {
    blockId: reqStr(),
    contentCid: reqStr(),
    payloadSizeBytes: reqInt(),
    storageBackend: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMutableRef = defineCreateObjectAction({
  objectType: objMutableRef,
  apiName: "advance-mutable-ref",
  displayName: "Advance Mutable Ref",
  description: "Advances a mutable reference to point to a new immutable block, incrementing the advance count and recording the previous block CID.",
  status: "active",
  parameterConfiguration: {
    refId: reqStr(),
    currentBlockCid: reqStr(),
    previousBlockCid: reqStr(),
    advanceCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateR2Backfill = defineCreateObjectAction({
  objectType: objR2BackfillRecord,
  apiName: "initiate-r2-backfill",
  displayName: "Initiate R2 Backfill",
  description: "Initiates a backfill operation to migrate a block from D1 storage to R2, creating a new backfill record with pending status.",
  status: "active",
  parameterConfiguration: {
    backfillId: reqStr(),
    sourceBlockCid: reqStr(),
    r2ObjectKey: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRebuildDatomicProjection = defineCreateObjectAction({
  objectType: objDatomicProjection,
  apiName: "rebuild-datomic-projection",
  displayName: "Rebuild Datomic Projection",
  description: "Triggers a full rebuild of the Datomic projection from source blocks, resetting transaction count and marking consistency as pending.",
  status: "active",
  parameterConfiguration: {
    projectionId: reqStr(),
    sourceBlockCid: reqStr(),
    txCount: reqInt(),
    lastProjectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSloQualification = defineCreateObjectAction({
  objectType: objSloQualification,
  apiName: "run-slo-qualification",
  displayName: "Run SLO Qualification",
  description: "Executes an SLO qualification run against storage operations, measuring latency and determining pass/fail against the target threshold.",
  status: "active",
  parameterConfiguration: {
    qualificationId: reqStr(),
    targetLatencyMs: reqDbl(),
    measuredLatencyMs: reqDbl(),
    isQualified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendTenantScope = defineCreateObjectAction({
  objectType: objTenantScope,
  apiName: "suspend-tenant-scope",
  displayName: "Suspend Tenant Scope",
  description: "Suspends a tenant scope, revoking all read and write capabilities and recording the suspension timestamp.",
  status: "active",
  parameterConfiguration: {
    tenantId: reqStr(),
    tenantName: reqStr(),
    isSuspended: reqBool(),
    allowedCapabilities: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
