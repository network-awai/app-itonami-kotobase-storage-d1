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
      nullable: true;
      type: 'boolean';
    };
    maxStorageBytes: {
      displayName: 'MaxStorageBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    provisionedAt: {
      displayName: 'ProvisionedAt';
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
    usedStorageBytes: {
      displayName: 'UsedStorageBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Suspend a tenant scope to enforce deny-by-default authorization, blocking all new block and ref operations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuspended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxStorageBytes: ActionParam.PrimitiveType<'integer'>;

    readonly provisionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tenantId: ActionParam.PrimitiveType<'string'>;

    readonly tenantName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usedStorageBytes: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suspend a tenant scope to enforce deny-by-default authorization, blocking all new block and ref operations.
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
 * Suspend a tenant scope to enforce deny-by-default authorization, blocking all new block and ref operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuspended]
 * @param {ActionParam.PrimitiveType<"integer">} maxStorageBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [provisionedAt]
 * @param {ActionParam.PrimitiveType<"string">} tenantId
 * @param {ActionParam.PrimitiveType<"string">} tenantName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} usedStorageBytes
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendTenantScope extends ActionDefinition<suspendTenantScope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendTenantScope';
    description: 'Suspend a tenant scope to enforce deny-by-default authorization, blocking all new block and ref operations.';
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
