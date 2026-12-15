import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ScreeningEntity } from './ScreeningEntity.js';
import type { ListUpdateEvent } from './ListUpdateEvent.js';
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

export namespace SanctionsDesignation {
  export type PropertyKeys =
    | 'alternateNames'
    | 'authorityCode'
    | 'createdAt'
    | 'designationDate'
    | 'designationId'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'listedName'
    | 'sanctionsProgram'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectingUpdate: $SingleLinkAccessor<ListUpdateEvent>;
    readonly screeningEntities: ScreeningEntity.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlternateNames'
     */
    readonly alternateNames: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorityCode'
     */
    readonly authorityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignationDate'
     */
    readonly designationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignationId'
     */
    readonly designationId: $PropType['string'] | undefined;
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
     *   display name: 'ListedName'
     */
    readonly listedName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SanctionsProgram'
     */
    readonly sanctionsProgram: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SanctionsDesignation, SanctionsDesignation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SanctionsDesignation.Props = keyof SanctionsDesignation.Props,
  > = $Osdk.Instance<SanctionsDesignation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SanctionsDesignation.Props = keyof SanctionsDesignation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SanctionsDesignation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SanctionsDesignation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SanctionsDesignation.ObjectSet;
    props: SanctionsDesignation.Props;
    linksType: SanctionsDesignation.Links;
    strictProps: SanctionsDesignation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SanctionsDesignation';
    description: 'A single sanctions listing entry from any of the supported authorities (OFAC, EU, UN, JP-MOF, UK, AU, CA).';
    displayName: 'Sanctions Designation';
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
      affectingUpdate: $ObjectMetadata.Link<ListUpdateEvent, false>;
      screeningEntities: $ObjectMetadata.Link<ScreeningEntity, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlternateNames'
       */
      alternateNames: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorityCode'
       */
      authorityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignationDate'
       */
      designationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignationId'
       */
      designationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ListedName'
       */
      listedName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SanctionsProgram'
       */
      sanctionsProgram: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SanctionsDesignation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SanctionsDesignation = {
  type: 'object',
  apiName: 'SanctionsDesignation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SanctionsDesignation',
  },
} satisfies SanctionsDesignation & { internalDoNotUseMetadata: { rid: string } } as SanctionsDesignation;
