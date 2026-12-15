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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7119 under ADR-2608130100 and ADR-0093.",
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

export const objWorkOrder = defineObject({
  apiName: "WorkOrder",
  displayName: "Work Order",
  pluralDisplayName: "Work Orders",
  description: "A job-site work order assigned to the framing crew, tracking scope, schedule, and completion status for building-frame tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    siteAddress: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    crewSize: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSupplyRun = defineObject({
  apiName: "MaterialSupplyRun",
  displayName: "Material Supply Run",
  pluralDisplayName: "Material Supply Runs",
  description: "A logistics run to procure and deliver building-frame materials to a job site, tracked from order placement through delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runCode: str(),
    vendorName: str(),
    totalCost: dbl(),
    deliveryDate: ts(),
    isDelivered: bool(),
    itemCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyRecord = defineObject({
  apiName: "SafetyRecord",
  displayName: "Safety Record",
  pluralDisplayName: "Safety Records",
  description: "A safety inspection or incident record maintained by the crew, ensuring compliance with building-frame trade safety standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordCode: str(),
    inspectionType: str(),
    inspectorName: str(),
    inspectionDate: ts(),
    isCompliant: bool(),
    hazardCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual worker in the independent framing crew, with identity, certification, and assignment tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    role: str(),
    certificationLevel: int(),
    hireDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the FramingCrewGovernor actor, gating actions through the itonami actor pattern (intake → advise → govern → decide → commit).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    decisionState: str(),
    governorTimestamp: ts(),
    isApproved: bool(),
    confidenceScore: dbl(),
    requiresHumanReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJobSite = defineObject({
  apiName: "JobSite",
  displayName: "Job Site",
  pluralDisplayName: "Job Sites",
  description: "A physical building-frame construction site where work orders are executed and materials are delivered.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    siteName: str(),
    address: str(),
    squareFootage: dbl(),
    phase: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkOrderAssignedToSite = defineLink({
  apiName: "workOrderAssignedToSite",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "siteWorkOrders",
      displayName: "siteWorkOrders",
      pluralDisplayName: "siteWorkOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobSite,
    metadata: {
      apiName: "assignedWorkOrders",
      displayName: "assignedWorkOrders",
      pluralDisplayName: "assignedWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyRunDeliveredToSite = defineLink({
  apiName: "supplyRunDeliveredToSite",
  one: {
    object: objMaterialSupplyRun,
    metadata: {
      apiName: "siteSupplyRuns",
      displayName: "siteSupplyRuns",
      pluralDisplayName: "siteSupplyRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobSite,
    metadata: {
      apiName: "deliveredSupplyRuns",
      displayName: "deliveredSupplyRuns",
      pluralDisplayName: "deliveredSupplyRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyRecordForWorkOrder = defineLink({
  apiName: "safetyRecordForWorkOrder",
  one: {
    object: objSafetyRecord,
    metadata: {
      apiName: "workOrderSafetyRecords",
      displayName: "workOrderSafetyRecords",
      pluralDisplayName: "workOrderSafetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "associatedSafetyRecords",
      displayName: "associatedSafetyRecords",
      pluralDisplayName: "associatedSafetyRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewMemberAssignedToWorkOrder = defineLink({
  apiName: "crewMemberAssignedToWorkOrder",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "workOrderCrewMembers",
      displayName: "workOrderCrewMembers",
      pluralDisplayName: "workOrderCrewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "assignedWorkOrders",
      displayName: "assignedWorkOrders",
      pluralDisplayName: "assignedWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGatesWorkOrder = defineLink({
  apiName: "governorDecisionGatesWorkOrder",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "workOrderGovernorDecisions",
      displayName: "workOrderGovernorDecisions",
      pluralDisplayName: "workOrderGovernorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "gatingWorkOrders",
      displayName: "gatingWorkOrders",
      pluralDisplayName: "gatingWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateWorkOrder = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "create-work-order",
  displayName: "Create Work Order",
  description: "Create a new job-site work order for the framing crew, assigning scope, schedule, and site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    siteAddress: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSupplyRun = defineCreateObjectAction({
  objectType: objMaterialSupplyRun,
  apiName: "dispatch-supply-run",
  displayName: "Dispatch Supply Run",
  description: "Initiate a materials logistics run to a job site, selecting vendor and scheduling delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runCode: reqStr(),
    vendorName: reqStr(),
    totalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyInspection = defineCreateObjectAction({
  objectType: objSafetyRecord,
  apiName: "log-safety-inspection",
  displayName: "Log Safety Inspection",
  description: "Record a safety inspection or incident for a work order, capturing compliance status and hazards.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordCode: reqStr(),
    inspectionType: reqStr(),
    inspectorName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Human-in-the-loop approval of a governor decision that requires escalation review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    decisionState: reqStr(),
    governorTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToWorkOrder = defineCreateObjectAction({
  objectType: objCrewMember,
  apiName: "assign-crew-to-work-order",
  displayName: "Assign Crew to Work Order",
  description: "Assign a crew member to an active work order based on role and certification requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    role: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
