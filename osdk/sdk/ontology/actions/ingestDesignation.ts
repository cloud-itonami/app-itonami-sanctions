import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestDesignation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alternateNames: {
      displayName: 'AlternateNames';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    authorityCode: {
      displayName: 'AuthorityCode';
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
    designationDate: {
      displayName: 'DesignationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    designationId: {
      displayName: 'DesignationId';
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
    listedName: {
      displayName: 'ListedName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionsProgram: {
      displayName: 'SanctionsProgram';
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
   * Create or update a sanctions designation record from an authority feed.
   */
  export interface Params {
    readonly alternateNames?: ActionParam.PrimitiveType<'string'> | null;

    readonly authorityCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly designationId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly listedName: ActionParam.PrimitiveType<'string'>;

    readonly sanctionsProgram?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a sanctions designation record from an authority feed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestDesignation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestDesignation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a sanctions designation record from an authority feed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [alternateNames]
 * @param {ActionParam.PrimitiveType<"string">} authorityCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [designationDate]
 * @param {ActionParam.PrimitiveType<"string">} designationId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} listedName
 * @param {ActionParam.PrimitiveType<"string">} [sanctionsProgram]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestDesignation extends ActionDefinition<ingestDesignation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestDesignation';
    description: 'Create or update a sanctions designation record from an authority feed.';
    displayName: 'Ingest Designation';
    modifiedEntities: {
      SanctionsDesignation: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestDesignation.ParamsDefinition;
    rid: 'ri.action.ingest-designation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-designation';

    signatures: ingestDesignation.Signatures;
  };
  apiName: 'ingestDesignation';
  type: 'action';
  unsanitizedApiName: 'ingest-designation';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestDesignation: ingestDesignation = {
  apiName: 'ingestDesignation',
  type: 'action',
  unsanitizedApiName: 'ingest-designation',
  osdkMetadata: $osdkMetadata,
};
