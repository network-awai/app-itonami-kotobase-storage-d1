export const REPO_FULL_NAME = "network-awai/app-itonami-kotobase-storage-d1" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-itonami-kotobase-storage-d1-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kotobasestoraged1ontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppItonamiKotobaseStorageD1" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotobase D1 Storage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kotobase immutable-block/mutable-ref storage layer with Datomic-shaped projections, R2 backfill records, SLO qualification, and tenant-scoped access control." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaseStorageD1OntologyToRepositoryAnchor",
    "fromObject": "ImmutableBlock",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaseStorageD1OntologyToCanonicalParent",
    "fromObject": "ImmutableBlock",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotobase-storage-d1-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ImmutableBlock": "blockId",
  "MutableRef": "refId",
  "DatomicProjection": "projectionId",
  "R2BackfillRecord": "backfillId",
  "SloQualification": "qualificationId",
  "TenantScope": "tenantId"
} as const;
export const ACTION_BINDINGS = {
  "persist-immutable-block": {
    "objectType": "ImmutableBlock",
    "primaryKey": "blockId"
  },
  "advance-mutable-ref": {
    "objectType": "MutableRef",
    "primaryKey": "refId"
  },
  "initiate-r2-backfill": {
    "objectType": "R2BackfillRecord",
    "primaryKey": "backfillId"
  },
  "rebuild-datomic-projection": {
    "objectType": "DatomicProjection",
    "primaryKey": "projectionId"
  },
  "run-slo-qualification": {
    "objectType": "SloQualification",
    "primaryKey": "qualificationId"
  },
  "suspend-tenant-scope": {
    "objectType": "TenantScope",
    "primaryKey": "tenantId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
