import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ImmutableBlock } from './ImmutableBlock.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DatomicProjection {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphCidIndex'
    | 'isConsistent'
    | 'lastTxTimestamp'
    | 'projectionId'
    | 'schemaVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly indexedBlocks: ImmutableBlock.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityCount'
     */
    readonly entityCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GraphCidIndex'
     */
    readonly graphCidIndex: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConsistent'
     */
    readonly isConsistent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTxTimestamp'
     */
    readonly lastTxTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectionId'
     */
    readonly projectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SchemaVersion'
     */
    readonly schemaVersion: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DatomicProjection, DatomicProjection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DatomicProjection.Props = keyof DatomicProjection.Props,
  > = $Osdk.Instance<DatomicProjection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DatomicProjection.Props = keyof DatomicProjection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DatomicProjection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DatomicProjection';
  primaryKeyApiName: 'projectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DatomicProjection.ObjectSet;
    props: DatomicProjection.Props;
    linksType: DatomicProjection.Links;
    strictProps: DatomicProjection.StrictProps;
    requiredProps: 'projectionId';
    apiName: 'DatomicProjection';
    description: 'A Datomic-shaped projection layer that indexes immutable blocks and mutable refs into a queryable graph structure.';
    displayName: 'Datomic Projection';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      indexedBlocks: $ObjectMetadata.Link<ImmutableBlock, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'projectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityCount'
       */
      entityCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GraphCidIndex'
       */
      graphCidIndex: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConsistent'
       */
      isConsistent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTxTimestamp'
       */
      lastTxTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectionId'
       */
      projectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaVersion'
       */
      schemaVersion: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DatomicProjection';
    status: 'ACTIVE';
    titleProperty: 'projectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const DatomicProjection = {
  type: 'object',
  apiName: 'DatomicProjection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'projectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DatomicProjection',
  },
} satisfies DatomicProjection & { internalDoNotUseMetadata: { rid: string } } as DatomicProjection;
