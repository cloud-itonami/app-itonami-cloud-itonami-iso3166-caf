import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-caf under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementActor = defineObject({
  apiName: "ProcurementActor",
  displayName: "Procurement Actor",
  pluralDisplayName: "Procurement Actors",
  description: "A registered entity (natural or legal person) participating in CAF public-sector procurement under the Code de la Commande Publique.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationDate: ts(),
    isEligibleForReservedContract: bool(),
    taxRegistrationStatus: str(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRccmRegistration = defineObject({
  apiName: "RccmRegistration",
  displayName: "RCCM Registration",
  pluralDisplayName: "RCCM Registrations",
  description: "A business registration record filed with the RCCM (Registre du Commerce et du Crédit Mobilier) under OHADA AUDCG company law.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    actorEntityId: str(),
    filingDate: ts(),
    capitalAmount: dbl(),
    isActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDgidTaxRecord = defineObject({
  apiName: "DgidTaxRecord",
  displayName: "DGID Tax Record",
  pluralDisplayName: "DGID Tax Records",
  description: "A tax registration record held with the Direction Générale des Impôts et Domaines (DGID) of the Central African Republic.",
  primaryKeyPropertyApiName: "taxRecordId",
  titlePropertyApiName: "taxRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRecordId: str(),
    actorEntityId: str(),
    numContribuable: str(),
    lastFilingDate: ts(),
    complianceScore: int(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A phase in the public-procurement lifecycle as defined by the Code de la Commande Publique (Loi N° 25.016 du 23 décembre 2025).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseCode: str(),
    startedAt: ts(),
    completedAt: ts(),
    isReserved: bool(),
    entityId: str(),
    bodyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryBody = defineObject({
  apiName: "RegulatoryBody",
  displayName: "Regulatory Body",
  pluralDisplayName: "Regulatory Bodys",
  description: "A CAF public-procurement regulatory body per the three-body split: A.R.C.O.P, D.G.C.O.P, or U.G.C.O.P.",
  primaryKeyPropertyApiName: "bodyId",
  titlePropertyApiName: "bodyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bodyId: str(),
    bodyCode: str(),
    jurisdictionLevel: str(),
    establishedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A legal provision from the Code de la Commande Publique or related OHADA instruments, cataloged for compliance evaluation.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    articleNumber: str(),
    sourceInstrument: str(),
    effectiveDate: ts(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasRccmRegistration = defineLink({
  apiName: "hasRccmRegistration",
  one: {
    object: objProcurementActor,
    metadata: {
      apiName: "rccmRegistrations",
      displayName: "rccmRegistrations",
      pluralDisplayName: "rccmRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRccmRegistration,
    metadata: {
      apiName: "registeredActor",
      displayName: "registeredActor",
      pluralDisplayName: "registeredActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasDgidTaxRecord = defineLink({
  apiName: "hasDgidTaxRecord",
  one: {
    object: objProcurementActor,
    metadata: {
      apiName: "dgidTaxRecords",
      displayName: "dgidTaxRecords",
      pluralDisplayName: "dgidTaxRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDgidTaxRecord,
    metadata: {
      apiName: "taxpayerActor",
      displayName: "taxpayerActor",
      pluralDisplayName: "taxpayerActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipatesInPhase = defineLink({
  apiName: "participatesInPhase",
  one: {
    object: objProcurementActor,
    metadata: {
      apiName: "participatedPhases",
      displayName: "participatedPhases",
      pluralDisplayName: "participatedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "participatingActor",
      displayName: "participatingActor",
      pluralDisplayName: "participatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOverseesPhase = defineLink({
  apiName: "overseesPhase",
  one: {
    object: objRegulatoryBody,
    metadata: {
      apiName: "overseenPhases",
      displayName: "overseenPhases",
      pluralDisplayName: "overseenPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "overseeingBody",
      displayName: "overseeingBody",
      pluralDisplayName: "overseeingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bodyId",
});

export const linkGovernsActor = defineLink({
  apiName: "governsActor",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementActor,
    metadata: {
      apiName: "governingProvision",
      displayName: "governingProvision",
      pluralDisplayName: "governingProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const actionRegisterRccmActor = defineCreateObjectAction({
  objectType: objProcurementActor,
  apiName: "register-rccm-actor",
  displayName: "Register RCCM Actor",
  description: "Creates a new ProcurementActor and initiates its RCCM registration under OHADA AUDCG.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    isEligibleForReservedContract: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateDgidTaxStatus = defineCreateObjectAction({
  objectType: objDgidTaxRecord,
  apiName: "update-dgid-tax-status",
  displayName: "Update DGID Tax Status",
  description: "Updates the compliance score and last filing date for a DGID tax record.",
  status: "active",
  parameterConfiguration: {
    taxRecordId: reqStr(),
    actorEntityId: reqStr(),
    numContribuable: reqStr(),
    lastFilingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions a procurement phase from in-progress to completed and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseCode: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateReservedContractEligibility = defineCreateObjectAction({
  objectType: objProcurementActor,
  apiName: "evaluate-reserved-contract-eligibility",
  displayName: "Evaluate Reserved-Contract Eligibility",
  description: "Evaluates whether a ProcurementActor meets the Marché réservé eligibility gate under the Code de la Commande Publique.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    isEligibleForReservedContract: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRegulatoryBody = defineCreateObjectAction({
  objectType: objRegulatoryBody,
  apiName: "deactivate-regulatory-body",
  displayName: "Deactivate Regulatory Body",
  description: "Marks a RegulatoryBody as inactive, halting oversight of any in-progress procurement phases.",
  status: "active",
  parameterConfiguration: {
    bodyId: reqStr(),
    bodyCode: reqStr(),
    jurisdictionLevel: reqStr(),
    establishedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
