export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2651" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-265-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.visualartmangastudio" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2651" as const;
export const ONTOLOGY_DISPLAY_NAME = "Visual Art & Manga Studio Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent visual art and manga studio where a print-and-scan robot performs physical work under an actor that proposes actions and a Visual Art Governor that gates them." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/visual-art-manga-studio-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MangaStudio": "entityId",
  "Storyboard": "entityId",
  "MangaPage": "entityId",
  "CharacterDesign": "entityId",
  "ArtworkLicense": "entityId",
  "PrintProofRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-storyboard-draft": {
    "objectType": "Storyboard",
    "primaryKey": "entityId"
  },
  "verify-character-reference-license": {
    "objectType": "CharacterDesign",
    "primaryKey": "entityId"
  },
  "dispatch-robot-print-proof": {
    "objectType": "PrintProofRecord",
    "primaryKey": "entityId"
  },
  "activate-artwork-license": {
    "objectType": "ArtworkLicense",
    "primaryKey": "entityId"
  },
  "mark-page-print-ready": {
    "objectType": "MangaPage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
