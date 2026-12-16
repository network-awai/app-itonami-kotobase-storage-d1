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
    advanceCount: {
      displayName: 'AdvanceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    blockId: {
      displayName: 'BlockId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentBlockCid: {
      displayName: 'CurrentBlockCid';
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
    lastAdvancedAt: {
      displayName: 'LastAdvancedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    previousBlockCid: {
      displayName: 'PreviousBlockCid';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Advances a mutable reference to point to a new immutable block, incrementing the advance count and recording the previous block CID.
   */
  export interface Params {
    readonly advanceCount: ActionParam.PrimitiveType<'integer'>;

    readonly blockId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentBlockCid: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAdvancedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly previousBlockCid: ActionParam.PrimitiveType<'string'>;

    readonly refId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances a mutable reference to point to a new immutable block, incrementing the advance count and recording the previous block CID.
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
 * Advances a mutable reference to point to a new immutable block, incrementing the advance count and recording the previous block CID.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} advanceCount
 * @param {ActionParam.PrimitiveType<"string">} [blockId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentBlockCid
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAdvancedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} previousBlockCid
 * @param {ActionParam.PrimitiveType<"string">} refId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceMutableRef extends ActionDefinition<advanceMutableRef.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceMutableRef';
    description: 'Advances a mutable reference to point to a new immutable block, incrementing the advance count and recording the previous block CID.';
    displayName: 'Advance Mutable Ref';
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
