import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TenantScope } from './TenantScope.js';
import type { MutableRef } from './MutableRef.js';
import type { R2BackfillRecord } from './R2BackfillRecord.js';
import type { DatomicProjection } from './DatomicProjection.js';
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

export namespace ImmutableBlock {
  export type PropertyKeys =
    | 'backfillId'
    | 'blockId'
    | 'blockSizeBytes'
    | 'contentCid'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRetired'
    | 'projectionId'
    | 'refId'
    | 'storageBackend'
    | 'tenantId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly indexingProjection: $SingleLinkAccessor<DatomicProjection>;
    readonly owningTenant: $SingleLinkAccessor<TenantScope>;
    readonly referencingRef: $SingleLinkAccessor<MutableRef>;
    readonly sourceBlock: $SingleLinkAccessor<R2BackfillRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BackfillId'
     */
    readonly backfillId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BlockId'
     */
    readonly blockId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BlockSizeBytes'
     */
    readonly blockSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentCid'
     */
    readonly contentCid: $PropType['string'] | undefined;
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
     *   display name: 'IsRetired'
     */
    readonly isRetired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectionId'
     */
    readonly projectionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefId'
     */
    readonly refId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageBackend'
     */
    readonly storageBackend: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenantId'
     */
    readonly tenantId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ImmutableBlock, ImmutableBlock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ImmutableBlock.Props = keyof ImmutableBlock.Props,
  > = $Osdk.Instance<ImmutableBlock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ImmutableBlock.Props = keyof ImmutableBlock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ImmutableBlock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ImmutableBlock';
  primaryKeyApiName: 'blockId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ImmutableBlock.ObjectSet;
    props: ImmutableBlock.Props;
    linksType: ImmutableBlock.Links;
    strictProps: ImmutableBlock.StrictProps;
    requiredProps: 'blockId';
    apiName: 'ImmutableBlock';
    description: 'A content-addressed immutable block stored in D1 or R2, identified by its CID and backed by a CACAO-signed authority.';
    displayName: 'Immutable Block';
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
      indexingProjection: $ObjectMetadata.Link<DatomicProjection, false>;
      owningTenant: $ObjectMetadata.Link<TenantScope, false>;
      referencingRef: $ObjectMetadata.Link<MutableRef, false>;
      sourceBlock: $ObjectMetadata.Link<R2BackfillRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'blockId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BackfillId'
       */
      backfillId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlockId'
       */
      blockId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlockSizeBytes'
       */
      blockSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentCid'
       */
      contentCid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsRetired'
       */
      isRetired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectionId'
       */
      projectionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefId'
       */
      refId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageBackend'
       */
      storageBackend: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenantId'
       */
      tenantId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ImmutableBlock';
    status: 'ACTIVE';
    titleProperty: 'blockId';
    type: 'object';
    visibility: undefined;
  };
}

export const ImmutableBlock = {
  type: 'object',
  apiName: 'ImmutableBlock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'blockId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ImmutableBlock',
  },
} satisfies ImmutableBlock & { internalDoNotUseMetadata: { rid: string } } as ImmutableBlock;
