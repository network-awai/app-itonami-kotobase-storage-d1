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

export namespace R2BackfillRecord {
  export type PropertyKeys =
    | 'backfillId'
    | 'backfillStatus'
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'sourceBlockId'
    | 'startedAt'
    | 'targetR2Key'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly backfilledBlocks: ImmutableBlock.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BackfillId'
     */
    readonly backfillId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BackfillStatus'
     */
    readonly backfillStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'SourceBlockId'
     */
    readonly sourceBlockId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetR2Key'
     */
    readonly targetR2Key: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<R2BackfillRecord, R2BackfillRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof R2BackfillRecord.Props = keyof R2BackfillRecord.Props,
  > = $Osdk.Instance<R2BackfillRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof R2BackfillRecord.Props = keyof R2BackfillRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface R2BackfillRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'R2BackfillRecord';
  primaryKeyApiName: 'backfillId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: R2BackfillRecord.ObjectSet;
    props: R2BackfillRecord.Props;
    linksType: R2BackfillRecord.Links;
    strictProps: R2BackfillRecord.StrictProps;
    requiredProps: 'backfillId';
    apiName: 'R2BackfillRecord';
    description: 'A record tracking the migration of blocks from the retired D1 database to R2 object storage, including qualification status.';
    displayName: 'R2 Backfill Record';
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
      backfilledBlocks: $ObjectMetadata.Link<ImmutableBlock, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'backfillId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BackfillId'
       */
      backfillId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BackfillStatus'
       */
      backfillStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'SourceBlockId'
       */
      sourceBlockId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetR2Key'
       */
      targetR2Key: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.R2BackfillRecord';
    status: 'ACTIVE';
    titleProperty: 'backfillId';
    type: 'object';
    visibility: undefined;
  };
}

export const R2BackfillRecord = {
  type: 'object',
  apiName: 'R2BackfillRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'backfillId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.R2BackfillRecord',
  },
} satisfies R2BackfillRecord & { internalDoNotUseMetadata: { rid: string } } as R2BackfillRecord;
