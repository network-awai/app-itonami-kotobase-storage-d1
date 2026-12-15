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
  description: "Common governed interface for network-awai/app-itonami-kotobase-storage-d1 under ADR-2608130100 and ADR-0093.",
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

export const objImmutableBlock = defineObject({
  apiName: "ImmutableBlock",
  displayName: "Immutable Block",
  pluralDisplayName: "Immutable Blocks",
  description: "A content-addressed immutable block stored in D1 or R2, identified by its CID and backed by a CACAO-signed authority.",
  primaryKeyPropertyApiName: "blockId",
  titlePropertyApiName: "blockId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blockId: str(),
    contentCid: str(),
    blockSizeBytes: int(),
    storageBackend: str(),
    isRetired: bool(),
    tenantId: str(),
    refId: str(),
    backfillId: str(),
    projectionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMutableRef = defineObject({
  apiName: "MutableRef",
  displayName: "Mutable Reference",
  pluralDisplayName: "Mutable References",
  description: "A mutable pointer that maps a logical key to the current immutable block CID, supporting Datomic-style retraction and successor chains.",
  primaryKeyPropertyApiName: "refId",
  titlePropertyApiName: "refId",
  implementsInterfaces: interfaceMapping,
  properties: {
    refId: str(),
    currentCid: str(),
    previousCid: str(),
    refVersion: int(),
    isActive: bool(),
    tenantId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenantScope = defineObject({
  apiName: "TenantScope",
  displayName: "Tenant Scope",
  pluralDisplayName: "Tenant Scopes",
  description: "A tenant boundary that governs which blocks and references are visible, enforcing deny-by-default capability authorization.",
  primaryKeyPropertyApiName: "tenantId",
  titlePropertyApiName: "tenantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenantId: str(),
    tenantName: str(),
    maxStorageBytes: int(),
    usedStorageBytes: int(),
    isSuspended: bool(),
    provisionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objR2BackfillRecord = defineObject({
  apiName: "R2BackfillRecord",
  displayName: "R2 Backfill Record",
  pluralDisplayName: "R2 Backfill Records",
  description: "A record tracking the migration of blocks from the retired D1 database to R2 object storage, including qualification status.",
  primaryKeyPropertyApiName: "backfillId",
  titlePropertyApiName: "backfillId",
  implementsInterfaces: interfaceMapping,
  properties: {
    backfillId: str(),
    sourceBlockId: str(),
    targetR2Key: str(),
    backfillStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomicProjection = defineObject({
  apiName: "DatomicProjection",
  displayName: "Datomic Projection",
  pluralDisplayName: "Datomic Projections",
  description: "A Datomic-shaped projection layer that indexes immutable blocks and mutable refs into a queryable graph structure.",
  primaryKeyPropertyApiName: "projectionId",
  titlePropertyApiName: "projectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    projectionId: str(),
    schemaVersion: int(),
    entityCount: int(),
    lastTxTimestamp: ts(),
    isConsistent: bool(),
    graphCidIndex: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSloQualification = defineObject({
  apiName: "SloQualification",
  displayName: "SLO Qualification",
  pluralDisplayName: "SLO Qualifications",
  description: "A service-level objective qualification record tracking whether a deployment meets latency, throughput, and availability targets.",
  primaryKeyPropertyApiName: "sloId",
  titlePropertyApiName: "sloId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sloId: str(),
    targetLatencyMs: int(),
    measuredLatencyMs: int(),
    targetAvailability: dbl(),
    measuredAvailability: dbl(),
    qualifiedAt: ts(),
    isQualified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenantOwnsBlock = defineLink({
  apiName: "tenantOwnsBlock",
  one: {
    object: objTenantScope,
    metadata: {
      apiName: "ownedBlocks",
      displayName: "ownedBlocks",
      pluralDisplayName: "ownedBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImmutableBlock,
    metadata: {
      apiName: "owningTenant",
      displayName: "owningTenant",
      pluralDisplayName: "owningTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenantId",
});

export const linkRefPointsToBlock = defineLink({
  apiName: "refPointsToBlock",
  one: {
    object: objMutableRef,
    metadata: {
      apiName: "referencedBlocks",
      displayName: "referencedBlocks",
      pluralDisplayName: "referencedBlocks",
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

export const linkBackfillSourceBlock = defineLink({
  apiName: "backfillSourceBlock",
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
      apiName: "sourceBlock",
      displayName: "sourceBlock",
      pluralDisplayName: "sourceBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "backfillId",
});

export const linkProjectionIndexesBlock = defineLink({
  apiName: "projectionIndexesBlock",
  one: {
    object: objDatomicProjection,
    metadata: {
      apiName: "indexedBlocks",
      displayName: "indexedBlocks",
      pluralDisplayName: "indexedBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImmutableBlock,
    metadata: {
      apiName: "indexingProjection",
      displayName: "indexingProjection",
      pluralDisplayName: "indexingProjection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "projectionId",
});

export const linkTenantScopedRef = defineLink({
  apiName: "tenantScopedRef",
  one: {
    object: objTenantScope,
    metadata: {
      apiName: "scopedRefs",
      displayName: "scopedRefs",
      pluralDisplayName: "scopedRefs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMutableRef,
    metadata: {
      apiName: "scopeTenant",
      displayName: "scopeTenant",
      pluralDisplayName: "scopeTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenantId",
});

export const actionPersistImmutableBlock = defineCreateObjectAction({
  objectType: objImmutableBlock,
  apiName: "persist-immutable-block",
  displayName: "Persist Immutable Block",
  description: "Create a new immutable block with content-addressed CID and CACAO-signed authority, enforcing tenant quota limits.",
  status: "active",
  parameterConfiguration: {
    blockId: reqStr(),
    contentCid: reqStr(),
    blockSizeBytes: reqInt(),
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
  displayName: "Advance Mutable Reference",
  description: "Update a mutable reference to point to a new block CID, recording the previous CID for successor chain tracking.",
  status: "active",
  parameterConfiguration: {
    refId: reqStr(),
    currentCid: reqStr(),
    previousCid: reqStr(),
    refVersion: reqInt(),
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
  description: "Start a backfill operation to migrate blocks from the retired D1 database to R2 object storage.",
  status: "active",
  parameterConfiguration: {
    backfillId: reqStr(),
    sourceBlockId: reqStr(),
    targetR2Key: reqStr(),
    backfillStatus: reqStr(),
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
  description: "Suspend a tenant scope to enforce deny-by-default authorization, blocking all new block and ref operations.",
  status: "active",
  parameterConfiguration: {
    tenantId: reqStr(),
    tenantName: reqStr(),
    maxStorageBytes: reqInt(),
    usedStorageBytes: reqInt(),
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
  description: "Evaluate current deployment metrics against defined SLO targets and record qualification results.",
  status: "active",
  parameterConfiguration: {
    sloId: reqStr(),
    targetLatencyMs: reqInt(),
    measuredLatencyMs: reqInt(),
    targetAvailability: reqDbl(),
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
  description: "Rebuild the Datomic-shaped projection from source blocks, applying the current schema migration version.",
  status: "active",
  parameterConfiguration: {
    projectionId: reqStr(),
    schemaVersion: reqInt(),
    entityCount: reqInt(),
    lastTxTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
