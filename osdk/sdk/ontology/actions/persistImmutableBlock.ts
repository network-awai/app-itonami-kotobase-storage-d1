import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace persistImmutableBlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backfillId: {
      displayName: 'BackfillId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    blockId: {
      displayName: 'BlockId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contentCid: {
      displayName: 'ContentCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReplicated: {
      displayName: 'IsReplicated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    projectionId: {
      displayName: 'ProjectionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    refId: {
      displayName: 'RefId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    storageBackend: {
      displayName: 'StorageBackend';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new immutable block record with content-addressed CID and records the storage backend used for persistence.
   */
  export interface Params {
    readonly backfillId?: ActionParam.PrimitiveType<'string'> | null;

    readonly blockId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contentCid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReplicated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly payloadSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly projectionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly refId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly storageBackend: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new immutable block record with content-addressed CID and records the storage backend used for persistence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: persistImmutableBlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<persistImmutableBlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new immutable block record with content-addressed CID and records the storage backend used for persistence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [backfillId]
 * @param {ActionParam.PrimitiveType<"string">} blockId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contentCid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReplicated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} payloadSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} [projectionId]
 * @param {ActionParam.PrimitiveType<"string">} [refId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} storageBackend
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface persistImmutableBlock extends ActionDefinition<persistImmutableBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'persistImmutableBlock';
    description: 'Creates a new immutable block record with content-addressed CID and records the storage backend used for persistence.';
    displayName: 'Persist Immutable Block';
    modifiedEntities: {
      ImmutableBlock: {
        created: true;
        modified: false;
      };
    };
    parameters: persistImmutableBlock.ParamsDefinition;
    rid: 'ri.action.persist-immutable-block';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'persist-immutable-block';

    signatures: persistImmutableBlock.Signatures;
  };
  apiName: 'persistImmutableBlock';
  type: 'action';
  unsanitizedApiName: 'persist-immutable-block';
  osdkMetadata: typeof $osdkMetadata;
}

export const persistImmutableBlock: persistImmutableBlock = {
  apiName: 'persistImmutableBlock',
  type: 'action',
  unsanitizedApiName: 'persist-immutable-block',
  osdkMetadata: $osdkMetadata,
};
