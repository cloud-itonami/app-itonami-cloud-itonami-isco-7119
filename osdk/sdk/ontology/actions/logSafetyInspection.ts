import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSafetyInspection {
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
    hazardCount: {
      displayName: 'HazardCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectorName: {
      displayName: 'InspectorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordCode: {
      displayName: 'RecordCode';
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
   * Record a safety inspection or incident for a work order, capturing compliance status and hazards.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly inspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly inspectorName: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a safety inspection or incident for a work order, capturing compliance status and hazards.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSafetyInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSafetyInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a safety inspection or incident for a work order, capturing compliance status and hazards.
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
 * @param {ActionParam.PrimitiveType<"integer">} [hazardCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"string">} inspectorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} recordCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSafetyInspection extends ActionDefinition<logSafetyInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSafetyInspection';
    description: 'Record a safety inspection or incident for a work order, capturing compliance status and hazards.';
    displayName: 'Log Safety Inspection';
    modifiedEntities: {
      SafetyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logSafetyInspection.ParamsDefinition;
    rid: 'ri.action.log-safety-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-safety-inspection';

    signatures: logSafetyInspection.Signatures;
  };
  apiName: 'logSafetyInspection';
  type: 'action';
  unsanitizedApiName: 'log-safety-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSafetyInspection: logSafetyInspection = {
  apiName: 'logSafetyInspection',
  type: 'action',
  unsanitizedApiName: 'log-safety-inspection',
  osdkMetadata: $osdkMetadata,
};
