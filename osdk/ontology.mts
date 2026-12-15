import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2651 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMangaStudio = defineObject({
  apiName: "MangaStudio",
  displayName: "Manga Studio",
  pluralDisplayName: "Manga Studios",
  description: "An independent visual art or manga studio entity that owns storyboards, pages, characters, and licensing records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    studioName: str(),
    iscoCode: str(),
    licenseType: str(),
    roboticsEnabled: bool(),
    foundedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoryboard = defineObject({
  apiName: "Storyboard",
  displayName: "Storyboard",
  pluralDisplayName: "Storyboards",
  description: "A narrative planning document containing ordered scenes and panel layouts for a manga or illustration project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    sceneCount: int(),
    draftStatus: str(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangaPage = defineObject({
  apiName: "MangaPage",
  displayName: "Manga Page",
  pluralDisplayName: "Manga Pages",
  description: "A single page of manga artwork containing panels, speech bubbles, and rendered art.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageNumber: int(),
    panelCount: int(),
    renderEngine: str(),
    isPrintReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharacterDesign = defineObject({
  apiName: "CharacterDesign",
  displayName: "Character Design",
  pluralDisplayName: "Character Designs",
  description: "A character sheet or design record for a manga or illustration character.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    designVersion: str(),
    referenceLicenseVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArtworkLicense = defineObject({
  apiName: "ArtworkLicense",
  displayName: "Artwork License",
  pluralDisplayName: "Artwork Licenses",
  description: "A licensing record governing the use, reproduction, or distribution of an artwork or page.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseId: str(),
    licenseScope: str(),
    expiryDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrintProofRecord = defineObject({
  apiName: "PrintProofRecord",
  displayName: "Print Proof Record",
  pluralDisplayName: "Print Proof Records",
  description: "A record of a physical proof print or original-art scan performed by the studio robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proofType: str(),
    robotId: str(),
    qualityScore: dbl(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStudioOwnsStoryboard = defineLink({
  apiName: "studioOwnsStoryboard",
  one: {
    object: objMangaStudio,
    metadata: {
      apiName: "storyboards",
      displayName: "storyboards",
      pluralDisplayName: "storyboards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoryboard,
    metadata: {
      apiName: "owningStudio",
      displayName: "owningStudio",
      pluralDisplayName: "owningStudio",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoryboardContainsPage = defineLink({
  apiName: "storyboardContainsPage",
  one: {
    object: objStoryboard,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaPage,
    metadata: {
      apiName: "parentStoryboard",
      displayName: "parentStoryboard",
      pluralDisplayName: "parentStoryboard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPageFeaturesCharacter = defineLink({
  apiName: "pageFeaturesCharacter",
  one: {
    object: objMangaPage,
    metadata: {
      apiName: "featuredCharacters",
      displayName: "featuredCharacters",
      pluralDisplayName: "featuredCharacters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharacterDesign,
    metadata: {
      apiName: "appearingOnPage",
      displayName: "appearingOnPage",
      pluralDisplayName: "appearingOnPage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPageCoveredByLicense = defineLink({
  apiName: "pageCoveredByLicense",
  one: {
    object: objMangaPage,
    metadata: {
      apiName: "applicableLicenses",
      displayName: "applicableLicenses",
      pluralDisplayName: "applicableLicenses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtworkLicense,
    metadata: {
      apiName: "coveredPage",
      displayName: "coveredPage",
      pluralDisplayName: "coveredPage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudioProducesProof = defineLink({
  apiName: "studioProducesProof",
  one: {
    object: objMangaStudio,
    metadata: {
      apiName: "proofRecords",
      displayName: "proofRecords",
      pluralDisplayName: "proofRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintProofRecord,
    metadata: {
      apiName: "producingStudio",
      displayName: "producingStudio",
      pluralDisplayName: "producingStudio",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveStoryboardDraft = defineCreateObjectAction({
  objectType: objStoryboard,
  apiName: "approve-storyboard-draft",
  displayName: "Approve Storyboard Draft",
  description: "Moves a storyboard from draft status to review or approved, gated by the Visual Art Governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    sceneCount: reqInt(),
    draftStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCharacterReferenceLicense = defineCreateObjectAction({
  objectType: objCharacterDesign,
  apiName: "verify-character-reference-license",
  displayName: "Verify Character Reference License",
  description: "Sets referenceLicenseVerified to true after confirming that copyrighted references are properly licensed. Requires human sign-off for safety-critical cases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    designVersion: reqStr(),
    referenceLicenseVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotPrintProof = defineCreateObjectAction({
  objectType: objPrintProofRecord,
  apiName: "dispatch-robot-print-proof",
  displayName: "Dispatch Robot Print Proof",
  description: "Creates a new print proof record and dispatches the print-and-scan robot to produce a physical proof.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proofType: reqStr(),
    robotId: reqStr(),
    qualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateArtworkLicense = defineCreateObjectAction({
  objectType: objArtworkLicense,
  apiName: "activate-artwork-license",
  displayName: "Activate Artwork License",
  description: "Marks an artwork license as active, enabling use of the associated page or character design.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseId: reqStr(),
    licenseScope: reqStr(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkPagePrintReady = defineCreateObjectAction({
  objectType: objMangaPage,
  apiName: "mark-page-print-ready",
  displayName: "Mark Page Print Ready",
  description: "Flags a manga page as print-ready after governor validation of panel layout and render quality.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pageNumber: reqInt(),
    panelCount: reqInt(),
    renderEngine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
