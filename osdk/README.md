<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-itonami-kotobase-storage-d1 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-itonami-kotobase-storage-d1-v1`
- **Display Name**: Kotobase D1 Storage Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaseStorageD1OntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaseStorageD1OntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ImmutableBlock` (PK: `blockId`) — A content-addressed immutable block persisted through the D1 or R2 storage backend, identified by its CID.
- `MutableRef` (PK: `refId`) — A mutable pointer that references an ImmutableBlock and can be advanced to point to a new block, enabling content-addressed versioning.
- `DatomicProjection` (PK: `projectionId`) — A Datomic-shaped projection derived from immutable blocks, used for query-time graph traversal and temporal indexing.
- `R2BackfillRecord` (PK: `backfillId`) — A record tracking the migration of blocks from D1 to R2 storage, including authority cutover status.
- `SloQualification` (PK: `qualificationId`) — A qualification record validating that storage operations meet defined service-level objectives for latency, throughput, and availability.
- `TenantScope` (PK: `tenantId`) — A tenant-scoped access boundary that governs which blocks, refs, and projections a tenant can read or write, with deny-by-default authorization.
