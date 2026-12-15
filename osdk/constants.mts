export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7119" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-711-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.framingcrewcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7119" as const;
export const ONTOLOGY_DISPLAY_NAME = "Framing Crew Scheduling & Logistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 7119 domain ontology for an independent building-frame crew: work orders, material supply runs, safety records, and governor-gated actor decisions coordinated by a scheduling and logistics rob" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/framing-crew-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkOrder": "entityId",
  "MaterialSupplyRun": "entityId",
  "SafetyRecord": "entityId",
  "CrewMember": "entityId",
  "GovernorDecision": "entityId",
  "JobSite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-work-order": {
    "objectType": "WorkOrder",
    "primaryKey": "entityId"
  },
  "dispatch-supply-run": {
    "objectType": "MaterialSupplyRun",
    "primaryKey": "entityId"
  },
  "log-safety-inspection": {
    "objectType": "SafetyRecord",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "assign-crew-to-work-order": {
    "objectType": "CrewMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
