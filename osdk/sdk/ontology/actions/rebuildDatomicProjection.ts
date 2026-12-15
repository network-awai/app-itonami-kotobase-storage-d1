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
    entityCount: {
      displayName: 'EntityCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    graphCidIndex: {
      displayName: 'GraphCidIndex';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isConsistent: {
      displayName: 'IsConsistent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastTxTimestamp: {
      displayName: 'LastTxTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    projectionId: {
      displayName: 'ProjectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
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
   * Rebuild the Datomic-shaped projection from source blocks, applying the current schema migration version.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphCidIndex?: ActionParam.PrimitiveType<'string'> | null;

    readonly isConsistent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTxTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly projectionId: ActionParam.PrimitiveType<'string'>;

    readonly schemaVersion: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rebuild the Datomic-shaped projection from source blocks, applying the current schema migration version.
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
 * Rebuild the Datomic-shaped projection from source blocks, applying the current schema migration version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entityCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [graphCidIndex]
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsistent]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastTxTimestamp
 * @param {ActionParam.PrimitiveType<"string">} projectionId
 * @param {ActionParam.PrimitiveType<"integer">} schemaVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rebuildDatomicProjection extends ActionDefinition<rebuildDatomicProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildDatomicProjection';
    description: 'Rebuild the Datomic-shaped projection from source blocks, applying the current schema migration version.';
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
