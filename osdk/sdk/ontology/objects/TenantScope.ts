import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ImmutableBlock } from './ImmutableBlock.js';
import type { MutableRef } from './MutableRef.js';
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

export namespace TenantScope {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSuspended'
    | 'maxStorageBytes'
    | 'provisionedAt'
    | 'tenantId'
    | 'tenantName'
    | 'updatedAt'
    | 'usedStorageBytes'
    | 'validationDigest';

  export interface Links {
    readonly ownedBlocks: ImmutableBlock.ObjectSet;
    readonly scopedRefs: MutableRef.ObjectSet;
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
     *   display name: 'IsSuspended'
     */
    readonly isSuspended: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxStorageBytes'
     */
    readonly maxStorageBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvisionedAt'
     */
    readonly provisionedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenantId'
     */
    readonly tenantId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TenantName'
     */
    readonly tenantName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UsedStorageBytes'
     */
    readonly usedStorageBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TenantScope, TenantScope.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenantScope.Props = keyof TenantScope.Props,
  > = $Osdk.Instance<TenantScope, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenantScope.Props = keyof TenantScope.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenantScope extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenantScope';
  primaryKeyApiName: 'tenantId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenantScope.ObjectSet;
    props: TenantScope.Props;
    linksType: TenantScope.Links;
    strictProps: TenantScope.StrictProps;
    requiredProps: 'tenantId';
    apiName: 'TenantScope';
    description: 'A tenant boundary that governs which blocks and references are visible, enforcing deny-by-default capability authorization.';
    displayName: 'Tenant Scope';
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
      ownedBlocks: $ObjectMetadata.Link<ImmutableBlock, true>;
      scopedRefs: $ObjectMetadata.Link<MutableRef, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tenantId';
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
       *   display name: 'IsSuspended'
       */
      isSuspended: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxStorageBytes'
       */
      maxStorageBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionedAt'
       */
      provisionedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenantId'
       */
      tenantId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenantName'
       */
      tenantName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UsedStorageBytes'
       */
      usedStorageBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TenantScope';
    status: 'ACTIVE';
    titleProperty: 'tenantId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenantScope = {
  type: 'object',
  apiName: 'TenantScope',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tenantId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenantScope',
  },
} satisfies TenantScope & { internalDoNotUseMetadata: { rid: string } } as TenantScope;
