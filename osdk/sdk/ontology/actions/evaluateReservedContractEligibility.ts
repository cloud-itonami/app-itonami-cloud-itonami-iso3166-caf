import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateReservedContractEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: false;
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
    isEligibleForReservedContract: {
      displayName: 'IsEligibleForReservedContract';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taxRegistrationStatus: {
      displayName: 'TaxRegistrationStatus';
      multiplicity: false;
      nullable: true;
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
   * Evaluates whether a ProcurementActor meets the Marché réservé eligibility gate under the Code de la Commande Publique.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligibleForReservedContract: ActionParam.PrimitiveType<'boolean'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly provisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly taxRegistrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates whether a ProcurementActor meets the Marché réservé eligibility gate under the Code de la Commande Publique.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateReservedContractEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateReservedContractEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates whether a ProcurementActor meets the Marché réservé eligibility gate under the Code de la Commande Publique.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEligibleForReservedContract
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} [provisionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} [taxRegistrationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateReservedContractEligibility extends ActionDefinition<evaluateReservedContractEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateReservedContractEligibility';
    description: 'Evaluates whether a ProcurementActor meets the Marché réservé eligibility gate under the Code de la Commande Publique.';
    displayName: 'Evaluate Reserved-Contract Eligibility';
    modifiedEntities: {
      ProcurementActor: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateReservedContractEligibility.ParamsDefinition;
    rid: 'ri.action.evaluate-reserved-contract-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-reserved-contract-eligibility';

    signatures: evaluateReservedContractEligibility.Signatures;
  };
  apiName: 'evaluateReservedContractEligibility';
  type: 'action';
  unsanitizedApiName: 'evaluate-reserved-contract-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateReservedContractEligibility: evaluateReservedContractEligibility = {
  apiName: 'evaluateReservedContractEligibility',
  type: 'action',
  unsanitizedApiName: 'evaluate-reserved-contract-eligibility',
  osdkMetadata: $osdkMetadata,
};
