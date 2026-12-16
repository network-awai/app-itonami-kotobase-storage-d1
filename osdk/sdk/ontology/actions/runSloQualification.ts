import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSloQualification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isQualified: {
      displayName: 'IsQualified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measuredLatencyMs: {
      displayName: 'MeasuredLatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualificationId: {
      displayName: 'QualificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualifiedAt: {
      displayName: 'QualifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleCount: {
      displayName: 'SampleCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sloTier: {
      displayName: 'SloTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetLatencyMs: {
      displayName: 'TargetLatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Executes an SLO qualification run against storage operations, measuring latency and determining pass/fail against the target threshold.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualified: ActionParam.PrimitiveType<'boolean'>;

    readonly measuredLatencyMs: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualificationId: ActionParam.PrimitiveType<'string'>;

    readonly qualifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sloTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetLatencyMs: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes an SLO qualification run against storage operations, measuring latency and determining pass/fail against the target threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSloQualification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSloQualification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes an SLO qualification run against storage operations, measuring latency and determining pass/fail against the target threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isQualified
 * @param {ActionParam.PrimitiveType<"double">} measuredLatencyMs
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} qualificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [qualifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [sampleCount]
 * @param {ActionParam.PrimitiveType<"string">} [sloTier]
 * @param {ActionParam.PrimitiveType<"double">} targetLatencyMs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runSloQualification extends ActionDefinition<runSloQualification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSloQualification';
    description: 'Executes an SLO qualification run against storage operations, measuring latency and determining pass/fail against the target threshold.';
    displayName: 'Run SLO Qualification';
    modifiedEntities: {
      SloQualification: {
        created: true;
        modified: false;
      };
    };
    parameters: runSloQualification.ParamsDefinition;
    rid: 'ri.action.run-slo-qualification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-slo-qualification';

    signatures: runSloQualification.Signatures;
  };
  apiName: 'runSloQualification';
  type: 'action';
  unsanitizedApiName: 'run-slo-qualification';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSloQualification: runSloQualification = {
  apiName: 'runSloQualification',
  type: 'action',
  unsanitizedApiName: 'run-slo-qualification',
  osdkMetadata: $osdkMetadata,
};
