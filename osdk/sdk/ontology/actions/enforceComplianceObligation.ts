import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceComplianceObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDays: {
      displayName: 'DeadlineDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isEnforceable: {
      displayName: 'IsEnforceable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationCode: {
      displayName: 'ObligationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    penaltyAmount: {
      displayName: 'PenaltyAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Record an enforcement action against a compliance obligation, updating penalty status and generating an audit ledger entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDays: ActionParam.PrimitiveType<'integer'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforceable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationCode: ActionParam.PrimitiveType<'string'>;

    readonly penaltyAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly reviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an enforcement action against a compliance obligation, updating penalty status and generating an audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceComplianceObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceComplianceObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an enforcement action against a compliance obligation, updating penalty status and generating an audit ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} deadlineDays
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforceable]
 * @param {ActionParam.PrimitiveType<"string">} obligationCode
 * @param {ActionParam.PrimitiveType<"double">} [penaltyAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceComplianceObligation extends ActionDefinition<enforceComplianceObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceComplianceObligation';
    description: 'Record an enforcement action against a compliance obligation, updating penalty status and generating an audit ledger entry.';
    displayName: 'Enforce Compliance Obligation';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceComplianceObligation.ParamsDefinition;
    rid: 'ri.action.enforce-compliance-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-compliance-obligation';

    signatures: enforceComplianceObligation.Signatures;
  };
  apiName: 'enforceComplianceObligation';
  type: 'action';
  unsanitizedApiName: 'enforce-compliance-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceComplianceObligation: enforceComplianceObligation = {
  apiName: 'enforceComplianceObligation',
  type: 'action',
  unsanitizedApiName: 'enforce-compliance-obligation',
  osdkMetadata: $osdkMetadata,
};
