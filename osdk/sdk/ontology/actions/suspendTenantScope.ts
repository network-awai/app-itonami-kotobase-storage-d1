import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendTenantScope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedCapabilities: {
      displayName: 'AllowedCapabilities';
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
    isSuspended: {
      displayName: 'IsSuspended';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
    suspendedAt: {
      displayName: 'SuspendedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tenantId: {
      displayName: 'TenantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenantName: {
      displayName: 'TenantName';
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
   * Suspends a tenant scope, revoking all read and write capabilities and recording the suspension timestamp.
   */
  export interface Params {
    readonly allowedCapabilities: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuspended: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly suspendedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tenantId: ActionParam.PrimitiveType<'string'>;

    readonly tenantName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suspends a tenant scope, revoking all read and write capabilities and recording the suspension timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendTenantScope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendTenantScope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Suspends a tenant scope, revoking all read and write capabilities and recording the suspension timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedCapabilities
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSuspended
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [suspendedAt]
 * @param {ActionParam.PrimitiveType<"string">} tenantId
 * @param {ActionParam.PrimitiveType<"string">} tenantName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendTenantScope extends ActionDefinition<suspendTenantScope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendTenantScope';
    description: 'Suspends a tenant scope, revoking all read and write capabilities and recording the suspension timestamp.';
    displayName: 'Suspend Tenant Scope';
    modifiedEntities: {
      TenantScope: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendTenantScope.ParamsDefinition;
    rid: 'ri.action.suspend-tenant-scope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-tenant-scope';

    signatures: suspendTenantScope.Signatures;
  };
  apiName: 'suspendTenantScope';
  type: 'action';
  unsanitizedApiName: 'suspend-tenant-scope';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendTenantScope: suspendTenantScope = {
  apiName: 'suspendTenantScope',
  type: 'action',
  unsanitizedApiName: 'suspend-tenant-scope',
  osdkMetadata: $osdkMetadata,
};
