export const REPO_FULL_NAME = "network-awai/app-itonami-kotobase-storage-d1" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-itonami-kotobase-storage-d1-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kotobasestoraged1adapter" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppItonamiKotobaseStorageD1" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotobase D1 Storage Adapter Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Cloudflare D1-backed Kotobase immutable-block storage adapter, covering block lifecycle, tenant-scoped authorization, R2 backfill provenance, and Datomic projection semantics." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kotobase-storage-d1-adapter-osdk/1" as const;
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
  "TenantScope": "tenantId",
  "R2BackfillRecord": "backfillId",
  "DatomicProjection": "projectionId",
  "SloQualification": "sloId"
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
  "suspend-tenant-scope": {
    "objectType": "TenantScope",
    "primaryKey": "tenantId"
  },
  "run-slo-qualification": {
    "objectType": "SloQualification",
    "primaryKey": "sloId"
  },
  "rebuild-datomic-projection": {
    "objectType": "DatomicProjection",
    "primaryKey": "projectionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
