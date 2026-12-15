import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncFederatedFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrReference: {
      displayName: 'AdrReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factAxis: {
      displayName: 'FactAxis';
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
    isConsistent: {
      displayName: 'IsConsistent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceRepoId: {
      displayName: 'SourceRepoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    syncTimestamp: {
      displayName: 'SyncTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetRepoId: {
      displayName: 'TargetRepoId';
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
   * Trigger or record a synchronization event between this association repository and a peer fact repository in the federation.
   */
  export interface Params {
    readonly adrReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factAxis: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsistent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceRepoId: ActionParam.PrimitiveType<'string'>;

    readonly syncTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetRepoId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger or record a synchronization event between this association repository and a peer fact repository in the federation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncFederatedFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncFederatedFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger or record a synchronization event between this association repository and a peer fact repository in the federation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adrReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factAxis
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsistent]
 * @param {ActionParam.PrimitiveType<"string">} sourceRepoId
 * @param {ActionParam.PrimitiveType<"timestamp">} [syncTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} targetRepoId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncFederatedFact extends ActionDefinition<syncFederatedFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncFederatedFact';
    description: 'Trigger or record a synchronization event between this association repository and a peer fact repository in the federation.';
    displayName: 'Sync Federated Fact';
    modifiedEntities: {
      FederatedFactRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: syncFederatedFact.ParamsDefinition;
    rid: 'ri.action.sync-federated-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-federated-fact';

    signatures: syncFederatedFact.Signatures;
  };
  apiName: 'syncFederatedFact';
  type: 'action';
  unsanitizedApiName: 'sync-federated-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncFederatedFact: syncFederatedFact = {
  apiName: 'syncFederatedFact',
  type: 'action',
  unsanitizedApiName: 'sync-federated-fact',
  osdkMetadata: $osdkMetadata,
};
