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
      nullable: true;
      type: 'boolean';
    };
    measuredAvailability: {
      displayName: 'MeasuredAvailability';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    measuredLatencyMs: {
      displayName: 'MeasuredLatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    qualifiedAt: {
      displayName: 'QualifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sloId: {
      displayName: 'SloId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetAvailability: {
      displayName: 'TargetAvailability';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    targetLatencyMs: {
      displayName: 'TargetLatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Evaluate current deployment metrics against defined SLO targets and record qualification results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAvailability?: ActionParam.PrimitiveType<'double'> | null;

    readonly measuredLatencyMs: ActionParam.PrimitiveType<'integer'>;

    readonly qualifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sloId: ActionParam.PrimitiveType<'string'>;

    readonly targetAvailability: ActionParam.PrimitiveType<'double'>;

    readonly targetLatencyMs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate current deployment metrics against defined SLO targets and record qualification results.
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
 * Evaluate current deployment metrics against defined SLO targets and record qualification results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualified]
 * @param {ActionParam.PrimitiveType<"double">} [measuredAvailability]
 * @param {ActionParam.PrimitiveType<"integer">} measuredLatencyMs
 * @param {ActionParam.PrimitiveType<"timestamp">} [qualifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} sloId
 * @param {ActionParam.PrimitiveType<"double">} targetAvailability
 * @param {ActionParam.PrimitiveType<"integer">} targetLatencyMs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runSloQualification extends ActionDefinition<runSloQualification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSloQualification';
    description: 'Evaluate current deployment metrics against defined SLO targets and record qualification results.';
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
