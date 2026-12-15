import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateDgidTaxStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorEntityId: {
      displayName: 'ActorEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    lastFilingDate: {
      displayName: 'LastFilingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    numContribuable: {
      displayName: 'NumContribuable';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxRecordId: {
      displayName: 'TaxRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Updates the compliance score and last filing date for a DGID tax record.
   */
  export interface Params {
    readonly actorEntityId: ActionParam.PrimitiveType<'string'>;

    readonly complianceScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastFilingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly numContribuable: ActionParam.PrimitiveType<'string'>;

    readonly taxRecordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the compliance score and last filing date for a DGID tax record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateDgidTaxStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateDgidTaxStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the compliance score and last filing date for a DGID tax record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorEntityId
 * @param {ActionParam.PrimitiveType<"integer">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastFilingDate
 * @param {ActionParam.PrimitiveType<"string">} numContribuable
 * @param {ActionParam.PrimitiveType<"string">} taxRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateDgidTaxStatus extends ActionDefinition<updateDgidTaxStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateDgidTaxStatus';
    description: 'Updates the compliance score and last filing date for a DGID tax record.';
    displayName: 'Update DGID Tax Status';
    modifiedEntities: {
      DgidTaxRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateDgidTaxStatus.ParamsDefinition;
    rid: 'ri.action.update-dgid-tax-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-dgid-tax-status';

    signatures: updateDgidTaxStatus.Signatures;
  };
  apiName: 'updateDgidTaxStatus';
  type: 'action';
  unsanitizedApiName: 'update-dgid-tax-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateDgidTaxStatus: updateDgidTaxStatus = {
  apiName: 'updateDgidTaxStatus',
  type: 'action',
  unsanitizedApiName: 'update-dgid-tax-status',
  osdkMetadata: $osdkMetadata,
};
