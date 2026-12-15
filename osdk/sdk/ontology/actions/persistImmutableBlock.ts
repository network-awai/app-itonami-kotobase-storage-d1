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
    blockSizeBytes: {
      displayName: 'BlockSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isRetired: {
      displayName: 'IsRetired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    storageBackend: {
      displayName: 'StorageBackend';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenantId: {
      displayName: 'TenantId';
      multiplicity: false;
      nullable: true;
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
   * Create a new immutable block with content-addressed CID and CACAO-signed authority, enforcing tenant quota limits.
   */
  export interface Params {
    readonly backfillId?: ActionParam.PrimitiveType<'string'> | null;

    readonly blockId: ActionParam.PrimitiveType<'string'>;

    readonly blockSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly contentCid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRetired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly refId?: ActionParam.PrimitiveType<'string'> | null;

    readonly storageBackend: ActionParam.PrimitiveType<'string'>;

    readonly tenantId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new immutable block with content-addressed CID and CACAO-signed authority, enforcing tenant quota limits.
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
 * Create a new immutable block with content-addressed CID and CACAO-signed authority, enforcing tenant quota limits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [backfillId]
 * @param {ActionParam.PrimitiveType<"string">} blockId
 * @param {ActionParam.PrimitiveType<"integer">} blockSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} contentCid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRetired]
 * @param {ActionParam.PrimitiveType<"string">} [projectionId]
 * @param {ActionParam.PrimitiveType<"string">} [refId]
 * @param {ActionParam.PrimitiveType<"string">} storageBackend
 * @param {ActionParam.PrimitiveType<"string">} [tenantId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface persistImmutableBlock extends ActionDefinition<persistImmutableBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'persistImmutableBlock';
    description: 'Create a new immutable block with content-addressed CID and CACAO-signed authority, enforcing tenant quota limits.';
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
