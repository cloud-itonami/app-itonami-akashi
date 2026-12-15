import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdvertiserIdentity } from './AdvertiserIdentity.js';
import type { DeliveryDisclosure } from './DeliveryDisclosure.js';
import type { LandingEvidence } from './LandingEvidence.js';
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

export namespace CreativeDisclosure {
  export type PropertyKeys =
    | 'createdAt'
    | 'creativeFormat'
    | 'creativeMediaHash'
    | 'creativeTextHash'
    | 'disclosedAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasLandingUrl'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advertiserIdentity: $SingleLinkAccessor<AdvertiserIdentity>;
    readonly deliveryDisclosures: DeliveryDisclosure.ObjectSet;
    readonly landingEvidences: LandingEvidence.ObjectSet;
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
     *   display name: 'CreativeFormat'
     */
    readonly creativeFormat: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreativeMediaHash'
     */
    readonly creativeMediaHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreativeTextHash'
     */
    readonly creativeTextHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosedAt'
     */
    readonly disclosedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'HasLandingUrl'
     */
    readonly hasLandingUrl: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CreativeDisclosure, CreativeDisclosure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CreativeDisclosure.Props = keyof CreativeDisclosure.Props,
  > = $Osdk.Instance<CreativeDisclosure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CreativeDisclosure.Props = keyof CreativeDisclosure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CreativeDisclosure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CreativeDisclosure';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CreativeDisclosure.ObjectSet;
    props: CreativeDisclosure.Props;
    linksType: CreativeDisclosure.Links;
    strictProps: CreativeDisclosure.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CreativeDisclosure';
    description: 'Text and media hash evidence for individual ad creatives as disclosed in platform ad libraries.';
    displayName: 'Creative Disclosure';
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
      advertiserIdentity: $ObjectMetadata.Link<AdvertiserIdentity, false>;
      deliveryDisclosures: $ObjectMetadata.Link<DeliveryDisclosure, true>;
      landingEvidences: $ObjectMetadata.Link<LandingEvidence, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'CreativeFormat'
       */
      creativeFormat: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreativeMediaHash'
       */
      creativeMediaHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreativeTextHash'
       */
      creativeTextHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosedAt'
       */
      disclosedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'HasLandingUrl'
       */
      hasLandingUrl: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.CreativeDisclosure';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CreativeDisclosure = {
  type: 'object',
  apiName: 'CreativeDisclosure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CreativeDisclosure',
  },
} satisfies CreativeDisclosure & { internalDoNotUseMetadata: { rid: string } } as CreativeDisclosure;
