import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestPlatformAdLibrary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    platformName: {
      displayName: 'PlatformName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyUrl: {
      displayName: 'PolicyUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyVersionHash: {
      displayName: 'PolicyVersionHash';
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
   * Parse a platform ad library fixture and create or update PlatformSourcePolicySnapshot records with captured policy metadata.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly platformName: ActionParam.PrimitiveType<'string'>;

    readonly policyUrl: ActionParam.PrimitiveType<'string'>;

    readonly policyVersionHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Parse a platform ad library fixture and create or update PlatformSourcePolicySnapshot records with captured policy metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestPlatformAdLibrary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestPlatformAdLibrary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Parse a platform ad library fixture and create or update PlatformSourcePolicySnapshot records with captured policy metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} platformName
 * @param {ActionParam.PrimitiveType<"string">} policyUrl
 * @param {ActionParam.PrimitiveType<"string">} [policyVersionHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestPlatformAdLibrary extends ActionDefinition<ingestPlatformAdLibrary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestPlatformAdLibrary';
    description: 'Parse a platform ad library fixture and create or update PlatformSourcePolicySnapshot records with captured policy metadata.';
    displayName: 'Ingest Platform Ad Library';
    modifiedEntities: {
      PlatformSourcePolicySnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestPlatformAdLibrary.ParamsDefinition;
    rid: 'ri.action.ingest-platform-ad-library';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-platform-ad-library';

    signatures: ingestPlatformAdLibrary.Signatures;
  };
  apiName: 'ingestPlatformAdLibrary';
  type: 'action';
  unsanitizedApiName: 'ingest-platform-ad-library';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestPlatformAdLibrary: ingestPlatformAdLibrary = {
  apiName: 'ingestPlatformAdLibrary',
  type: 'action',
  unsanitizedApiName: 'ingest-platform-ad-library',
  osdkMetadata: $osdkMetadata,
};
