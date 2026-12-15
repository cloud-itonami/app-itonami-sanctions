import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateComplianceReport {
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    highConfidenceHits: {
      displayName: 'HighConfidenceHits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportStatus: {
      displayName: 'ReportStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportTitle: {
      displayName: 'ReportTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalHits: {
      displayName: 'TotalHits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Produce a compliance report summarizing recent screening results and hits.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly highConfidenceHits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportTitle: ActionParam.PrimitiveType<'string'>;

    readonly totalHits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a compliance report summarizing recent screening results and hits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateComplianceReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateComplianceReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce a compliance report summarizing recent screening results and hits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [highConfidenceHits]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} [reportStatus]
 * @param {ActionParam.PrimitiveType<"string">} reportTitle
 * @param {ActionParam.PrimitiveType<"integer">} [totalHits]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateComplianceReport extends ActionDefinition<generateComplianceReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateComplianceReport';
    description: 'Produce a compliance report summarizing recent screening results and hits.';
    displayName: 'Generate Compliance Report';
    modifiedEntities: {
      ComplianceReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateComplianceReport.ParamsDefinition;
    rid: 'ri.action.generate-compliance-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-compliance-report';

    signatures: generateComplianceReport.Signatures;
  };
  apiName: 'generateComplianceReport';
  type: 'action';
  unsanitizedApiName: 'generate-compliance-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateComplianceReport: generateComplianceReport = {
  apiName: 'generateComplianceReport',
  type: 'action',
  unsanitizedApiName: 'generate-compliance-report',
  osdkMetadata: $osdkMetadata,
};
