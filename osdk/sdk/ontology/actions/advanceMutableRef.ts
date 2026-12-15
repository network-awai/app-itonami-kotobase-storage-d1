import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceMutableRef {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentCid: {
      displayName: 'CurrentCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    previousCid: {
      displayName: 'PreviousCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refId: {
      displayName: 'RefId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refVersion: {
      displayName: 'RefVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Update a mutable reference to point to a new block CID, recording the previous CID for successor chain tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentCid: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly previousCid: ActionParam.PrimitiveType<'string'>;

    readonly refId: ActionParam.PrimitiveType<'string'>;

    readonly refVersion: ActionParam.PrimitiveType<'integer'>;

    readonly tenantId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update a mutable reference to point to a new block CID, recording the previous CID for successor chain tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceMutableRef.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceMutableRef.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update a mutable reference to point to a new block CID, recording the previous CID for successor chain tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentCid
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} previousCid
 * @param {ActionParam.PrimitiveType<"string">} refId
 * @param {ActionParam.PrimitiveType<"integer">} refVersion
 * @param {ActionParam.PrimitiveType<"string">} [tenantId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceMutableRef extends ActionDefinition<advanceMutableRef.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceMutableRef';
    description: 'Update a mutable reference to point to a new block CID, recording the previous CID for successor chain tracking.';
    displayName: 'Advance Mutable Reference';
    modifiedEntities: {
      MutableRef: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceMutableRef.ParamsDefinition;
    rid: 'ri.action.advance-mutable-ref';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-mutable-ref';

    signatures: advanceMutableRef.Signatures;
  };
  apiName: 'advanceMutableRef';
  type: 'action';
  unsanitizedApiName: 'advance-mutable-ref';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceMutableRef: advanceMutableRef = {
  apiName: 'advanceMutableRef',
  type: 'action',
  unsanitizedApiName: 'advance-mutable-ref',
  osdkMetadata: $osdkMetadata,
};
