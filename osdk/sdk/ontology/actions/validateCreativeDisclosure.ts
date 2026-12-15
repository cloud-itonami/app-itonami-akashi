import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateCreativeDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creativeFormat: {
      displayName: 'CreativeFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    creativeMediaHash: {
      displayName: 'CreativeMediaHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    creativeTextHash: {
      displayName: 'CreativeTextHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disclosedAt: {
      displayName: 'DisclosedAt';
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
    hasLandingUrl: {
      displayName: 'HasLandingUrl';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Run lexicon shape validation on a CreativeDisclosure record to ensure required hashes and format fields are present and well-formed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creativeFormat: ActionParam.PrimitiveType<'string'>;

    readonly creativeMediaHash: ActionParam.PrimitiveType<'string'>;

    readonly creativeTextHash: ActionParam.PrimitiveType<'string'>;

    readonly disclosedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasLandingUrl?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run lexicon shape validation on a CreativeDisclosure record to ensure required hashes and format fields are present and well-formed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateCreativeDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateCreativeDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run lexicon shape validation on a CreativeDisclosure record to ensure required hashes and format fields are present and well-formed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} creativeFormat
 * @param {ActionParam.PrimitiveType<"string">} creativeMediaHash
 * @param {ActionParam.PrimitiveType<"string">} creativeTextHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [disclosedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasLandingUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateCreativeDisclosure extends ActionDefinition<validateCreativeDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateCreativeDisclosure';
    description: 'Run lexicon shape validation on a CreativeDisclosure record to ensure required hashes and format fields are present and well-formed.';
    displayName: 'Validate Creative Disclosure';
    modifiedEntities: {
      CreativeDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: validateCreativeDisclosure.ParamsDefinition;
    rid: 'ri.action.validate-creative-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-creative-disclosure';

    signatures: validateCreativeDisclosure.Signatures;
  };
  apiName: 'validateCreativeDisclosure';
  type: 'action';
  unsanitizedApiName: 'validate-creative-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateCreativeDisclosure: validateCreativeDisclosure = {
  apiName: 'validateCreativeDisclosure',
  type: 'action',
  unsanitizedApiName: 'validate-creative-disclosure',
  osdkMetadata: $osdkMetadata,
};
