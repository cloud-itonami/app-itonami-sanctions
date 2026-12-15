import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMatchRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    algorithmName: {
      displayName: 'AlgorithmName';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    normalizationLevel: {
      displayName: 'NormalizationLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdScore: {
      displayName: 'ThresholdScore';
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
  };

  /**
   * Enable or disable a fuzzy matching rule for use in screening.
   */
  export interface Params {
    readonly algorithmName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly normalizationLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly thresholdScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enable or disable a fuzzy matching rule for use in screening.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMatchRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMatchRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enable or disable a fuzzy matching rule for use in screening.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} algorithmName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [normalizationLevel]
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"double">} thresholdScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateMatchRule extends ActionDefinition<activateMatchRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMatchRule';
    description: 'Enable or disable a fuzzy matching rule for use in screening.';
    displayName: 'Activate Match Rule';
    modifiedEntities: {
      FuzzyMatchRule: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMatchRule.ParamsDefinition;
    rid: 'ri.action.activate-match-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-match-rule';

    signatures: activateMatchRule.Signatures;
  };
  apiName: 'activateMatchRule';
  type: 'action';
  unsanitizedApiName: 'activate-match-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMatchRule: activateMatchRule = {
  apiName: 'activateMatchRule',
  type: 'action',
  unsanitizedApiName: 'activate-match-rule',
  osdkMetadata: $osdkMetadata,
};
