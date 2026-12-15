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
    backfillStatus: {
      displayName: 'BackfillStatus';
      multiplicity: false;
      nullable: false;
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
    sourceBlockId: {
      displayName: 'SourceBlockId';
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
    targetR2Key: {
      displayName: 'TargetR2Key';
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
   * Start a backfill operation to migrate blocks from the retired D1 database to R2 object storage.
   */
  export interface Params {
    readonly backfillId: ActionParam.PrimitiveType<'string'>;

    readonly backfillStatus: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceBlockId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetR2Key: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a backfill operation to migrate blocks from the retired D1 database to R2 object storage.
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
 * Start a backfill operation to migrate blocks from the retired D1 database to R2 object storage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} backfillId
 * @param {ActionParam.PrimitiveType<"string">} backfillStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sourceBlockId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} targetR2Key
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateR2Backfill extends ActionDefinition<initiateR2Backfill.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateR2Backfill';
    description: 'Start a backfill operation to migrate blocks from the retired D1 database to R2 object storage.';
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
