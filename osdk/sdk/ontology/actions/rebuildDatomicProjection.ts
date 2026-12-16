import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rebuildDatomicProjection {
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
    isConsistent: {
      displayName: 'IsConsistent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastProjectedAt: {
      displayName: 'LastProjectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    projectionId: {
      displayName: 'ProjectionId';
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
    schemaVersion: {
      displayName: 'SchemaVersion';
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
    tenantId: {
      displayName: 'TenantId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    txCount: {
      displayName: 'TxCount';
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
   * Triggers a full rebuild of the Datomic projection from source blocks, resetting transaction count and marking consistency as pending.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsistent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastProjectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectionId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly schemaVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceBlockCid: ActionParam.PrimitiveType<'string'>;

    readonly tenantId?: ActionParam.PrimitiveType<'string'> | null;

    readonly txCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a full rebuild of the Datomic projection from source blocks, resetting transaction count and marking consistency as pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rebuildDatomicProjection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rebuildDatomicProjection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a full rebuild of the Datomic projection from source blocks, resetting transaction count and marking consistency as pending.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsistent]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastProjectedAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} projectionId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [schemaVersion]
 * @param {ActionParam.PrimitiveType<"string">} sourceBlockCid
 * @param {ActionParam.PrimitiveType<"string">} [tenantId]
 * @param {ActionParam.PrimitiveType<"integer">} txCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rebuildDatomicProjection extends ActionDefinition<rebuildDatomicProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildDatomicProjection';
    description: 'Triggers a full rebuild of the Datomic projection from source blocks, resetting transaction count and marking consistency as pending.';
    displayName: 'Rebuild Datomic Projection';
    modifiedEntities: {
      DatomicProjection: {
        created: true;
        modified: false;
      };
    };
    parameters: rebuildDatomicProjection.ParamsDefinition;
    rid: 'ri.action.rebuild-datomic-projection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rebuild-datomic-projection';

    signatures: rebuildDatomicProjection.Signatures;
  };
  apiName: 'rebuildDatomicProjection';
  type: 'action';
  unsanitizedApiName: 'rebuild-datomic-projection';
  osdkMetadata: typeof $osdkMetadata;
}

export const rebuildDatomicProjection: rebuildDatomicProjection = {
  apiName: 'rebuildDatomicProjection',
  type: 'action',
  unsanitizedApiName: 'rebuild-datomic-projection',
  osdkMetadata: $osdkMetadata,
};
