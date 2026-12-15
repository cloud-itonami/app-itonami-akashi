import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdvertiserIdentity } from './AdvertiserIdentity.js';
import type { SourcePolicyApproval } from './SourcePolicyApproval.js';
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

export namespace PlatformSourcePolicySnapshot {
  export type PropertyKeys =
    | 'capturedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'platformName'
    | 'policyUrl'
    | 'policyVersionHash'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advertiserIdentities: AdvertiserIdentity.ObjectSet;
    readonly approvals: SourcePolicyApproval.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapturedAt'
     */
    readonly capturedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlatformName'
     */
    readonly platformName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyUrl'
     */
    readonly policyUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyVersionHash'
     */
    readonly policyVersionHash: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PlatformSourcePolicySnapshot, PlatformSourcePolicySnapshot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlatformSourcePolicySnapshot.Props = keyof PlatformSourcePolicySnapshot.Props,
  > = $Osdk.Instance<PlatformSourcePolicySnapshot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlatformSourcePolicySnapshot.Props = keyof PlatformSourcePolicySnapshot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlatformSourcePolicySnapshot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlatformSourcePolicySnapshot';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlatformSourcePolicySnapshot.ObjectSet;
    props: PlatformSourcePolicySnapshot.Props;
    linksType: PlatformSourcePolicySnapshot.Links;
    strictProps: PlatformSourcePolicySnapshot.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PlatformSourcePolicySnapshot';
    description: "Immutable snapshot of a platform's advertising disclosure policy at a point in time, captured from public policy pages.";
    displayName: 'Platform Source Policy Snapshot';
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
      advertiserIdentities: $ObjectMetadata.Link<AdvertiserIdentity, true>;
      approvals: $ObjectMetadata.Link<SourcePolicyApproval, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapturedAt'
       */
      capturedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlatformName'
       */
      platformName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyUrl'
       */
      policyUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyVersionHash'
       */
      policyVersionHash: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PlatformSourcePolicySnapshot';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlatformSourcePolicySnapshot = {
  type: 'object',
  apiName: 'PlatformSourcePolicySnapshot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlatformSourcePolicySnapshot',
  },
} satisfies PlatformSourcePolicySnapshot & {
  internalDoNotUseMetadata: { rid: string };
} as PlatformSourcePolicySnapshot;
