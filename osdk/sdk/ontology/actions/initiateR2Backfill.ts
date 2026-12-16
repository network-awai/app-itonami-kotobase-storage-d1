import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateR2Backfill {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backfillId: {
      displayName: 'BackfillId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bytesTransferred: {
      displayName: 'BytesTransferred';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    r2ObjectKey: {
      displayName: 'R2ObjectKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceBlockCid: {
      displayName: 'SourceBlockCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Initiates a backfill operation to migrate a block from D1 storage to R2, creating a new backfill record with pending status.
   */
  export interface Params {
    readonly backfillId: ActionParam.PrimitiveType<'string'>;

    readonly bytesTransferred?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly r2ObjectKey: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceBlockCid: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a backfill operation to migrate a block from D1 storage to R2, creating a new backfill record with pending status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateR2Backfill.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateR2Backfill.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a backfill operation to migrate a block from D1 storage to R2, creating a new backfill record with pending status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} backfillId
 * @param {ActionParam.PrimitiveType<"integer">} [bytesTransferred]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} r2ObjectKey
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceBlockCid
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateR2Backfill extends ActionDefinition<initiateR2Backfill.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateR2Backfill';
    description: 'Initiates a backfill operation to migrate a block from D1 storage to R2, creating a new backfill record with pending status.';
    displayName: 'Initiate R2 Backfill';
    modifiedEntities: {
      R2BackfillRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateR2Backfill.ParamsDefinition;
    rid: 'ri.action.initiate-r2-backfill';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-r2-backfill';

    signatures: initiateR2Backfill.Signatures;
  };
  apiName: 'initiateR2Backfill';
  type: 'action';
  unsanitizedApiName: 'initiate-r2-backfill';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateR2Backfill: initiateR2Backfill = {
  apiName: 'initiateR2Backfill',
  type: 'action',
  unsanitizedApiName: 'initiate-r2-backfill',
  osdkMetadata: $osdkMetadata,
};
