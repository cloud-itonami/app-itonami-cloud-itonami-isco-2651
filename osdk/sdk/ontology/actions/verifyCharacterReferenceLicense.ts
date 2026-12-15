import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCharacterReferenceLicense {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    characterName: {
      displayName: 'CharacterName';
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
    designVersion: {
      displayName: 'DesignVersion';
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
    referenceLicenseVerified: {
      displayName: 'ReferenceLicenseVerified';
      multiplicity: false;
      nullable: false;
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
   * Sets referenceLicenseVerified to true after confirming that copyrighted references are properly licensed. Requires human sign-off for safety-critical cases.
   */
  export interface Params {
    readonly characterName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designVersion: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly referenceLicenseVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets referenceLicenseVerified to true after confirming that copyrighted references are properly licensed. Requires human sign-off for safety-critical cases.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCharacterReferenceLicense.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCharacterReferenceLicense.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets referenceLicenseVerified to true after confirming that copyrighted references are properly licensed. Requires human sign-off for safety-critical cases.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} characterName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} designVersion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} referenceLicenseVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCharacterReferenceLicense extends ActionDefinition<verifyCharacterReferenceLicense.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCharacterReferenceLicense';
    description: 'Sets referenceLicenseVerified to true after confirming that copyrighted references are properly licensed. Requires human sign-off for safety-critical cases.';
    displayName: 'Verify Character Reference License';
    modifiedEntities: {
      CharacterDesign: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCharacterReferenceLicense.ParamsDefinition;
    rid: 'ri.action.verify-character-reference-license';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-character-reference-license';

    signatures: verifyCharacterReferenceLicense.Signatures;
  };
  apiName: 'verifyCharacterReferenceLicense';
  type: 'action';
  unsanitizedApiName: 'verify-character-reference-license';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCharacterReferenceLicense: verifyCharacterReferenceLicense = {
  apiName: 'verifyCharacterReferenceLicense',
  type: 'action',
  unsanitizedApiName: 'verify-character-reference-license',
  osdkMetadata: $osdkMetadata,
};
