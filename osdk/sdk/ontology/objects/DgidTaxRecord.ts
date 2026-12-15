import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementActor } from './ProcurementActor.js';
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

export namespace DgidTaxRecord {
  export type PropertyKeys =
    | 'actorEntityId'
    | 'complianceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastFilingDate'
    | 'numContribuable'
    | 'taxRecordId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly taxpayerActor: $SingleLinkAccessor<ProcurementActor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorEntityId'
     */
    readonly actorEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceScore'
     */
    readonly complianceScore: $PropType['integer'] | undefined;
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
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'LastFilingDate'
     */
    readonly lastFilingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NumContribuable'
     */
    readonly numContribuable: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxRecordId'
     */
    readonly taxRecordId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<DgidTaxRecord, DgidTaxRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DgidTaxRecord.Props = keyof DgidTaxRecord.Props,
  > = $Osdk.Instance<DgidTaxRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DgidTaxRecord.Props = keyof DgidTaxRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DgidTaxRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DgidTaxRecord';
  primaryKeyApiName: 'taxRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DgidTaxRecord.ObjectSet;
    props: DgidTaxRecord.Props;
    linksType: DgidTaxRecord.Links;
    strictProps: DgidTaxRecord.StrictProps;
    requiredProps: 'taxRecordId';
    apiName: 'DgidTaxRecord';
    description: 'A tax registration record held with the Direction Générale des Impôts et Domaines (DGID) of the Central African Republic.';
    displayName: 'DGID Tax Record';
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
      taxpayerActor: $ObjectMetadata.Link<ProcurementActor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'taxRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorEntityId'
       */
      actorEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceScore'
       */
      complianceScore: $PropertyDef<'integer', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastFilingDate'
       */
      lastFilingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NumContribuable'
       */
      numContribuable: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxRecordId'
       */
      taxRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.DgidTaxRecord';
    status: 'ACTIVE';
    titleProperty: 'taxRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const DgidTaxRecord = {
  type: 'object',
  apiName: 'DgidTaxRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'taxRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DgidTaxRecord',
  },
} satisfies DgidTaxRecord & { internalDoNotUseMetadata: { rid: string } } as DgidTaxRecord;
