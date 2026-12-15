import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace SloQualification {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isQualified'
    | 'measuredAvailability'
    | 'measuredLatencyMs'
    | 'qualifiedAt'
    | 'sloId'
    | 'targetAvailability'
    | 'targetLatencyMs'
    | 'updatedAt'
    | 'validationDigest';

  export type Links = {};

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
     *   display name: 'IsQualified'
     */
    readonly isQualified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredAvailability'
     */
    readonly measuredAvailability: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredLatencyMs'
     */
    readonly measuredLatencyMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualifiedAt'
     */
    readonly qualifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SloId'
     */
    readonly sloId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TargetAvailability'
     */
    readonly targetAvailability: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetLatencyMs'
     */
    readonly targetLatencyMs: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SloQualification, SloQualification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SloQualification.Props = keyof SloQualification.Props,
  > = $Osdk.Instance<SloQualification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SloQualification.Props = keyof SloQualification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SloQualification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SloQualification';
  primaryKeyApiName: 'sloId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SloQualification.ObjectSet;
    props: SloQualification.Props;
    linksType: SloQualification.Links;
    strictProps: SloQualification.StrictProps;
    requiredProps: 'sloId';
    apiName: 'SloQualification';
    description: 'A service-level objective qualification record tracking whether a deployment meets latency, throughput, and availability targets.';
    displayName: 'SLO Qualification';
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
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'sloId';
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
       *   display name: 'IsQualified'
       */
      isQualified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredAvailability'
       */
      measuredAvailability: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredLatencyMs'
       */
      measuredLatencyMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualifiedAt'
       */
      qualifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SloId'
       */
      sloId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetAvailability'
       */
      targetAvailability: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetLatencyMs'
       */
      targetLatencyMs: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SloQualification';
    status: 'ACTIVE';
    titleProperty: 'sloId';
    type: 'object';
    visibility: undefined;
  };
}

export const SloQualification = {
  type: 'object',
  apiName: 'SloQualification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sloId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SloQualification',
  },
} satisfies SloQualification & { internalDoNotUseMetadata: { rid: string } } as SloQualification;
