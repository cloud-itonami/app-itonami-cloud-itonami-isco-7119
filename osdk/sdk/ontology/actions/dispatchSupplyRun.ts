import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchSupplyRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryDate: {
      displayName: 'DeliveryDate';
      multiplicity: false;
      nullable: true;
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCount: {
      displayName: 'ItemCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    runCode: {
      displayName: 'RunCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCost: {
      displayName: 'TotalCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiate a materials logistics run to a job site, selecting vendor and scheduling delivery.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly runCode: ActionParam.PrimitiveType<'string'>;

    readonly totalCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a materials logistics run to a job site, selecting vendor and scheduling delivery.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchSupplyRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchSupplyRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a materials logistics run to a job site, selecting vendor and scheduling delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveryDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"integer">} [itemCount]
 * @param {ActionParam.PrimitiveType<"string">} runCode
 * @param {ActionParam.PrimitiveType<"double">} totalCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface dispatchSupplyRun extends ActionDefinition<dispatchSupplyRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchSupplyRun';
    description: 'Initiate a materials logistics run to a job site, selecting vendor and scheduling delivery.';
    displayName: 'Dispatch Supply Run';
    modifiedEntities: {
      MaterialSupplyRun: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchSupplyRun.ParamsDefinition;
    rid: 'ri.action.dispatch-supply-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-supply-run';

    signatures: dispatchSupplyRun.Signatures;
  };
  apiName: 'dispatchSupplyRun';
  type: 'action';
  unsanitizedApiName: 'dispatch-supply-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchSupplyRun: dispatchSupplyRun = {
  apiName: 'dispatchSupplyRun',
  type: 'action',
  unsanitizedApiName: 'dispatch-supply-run',
  osdkMetadata: $osdkMetadata,
};
