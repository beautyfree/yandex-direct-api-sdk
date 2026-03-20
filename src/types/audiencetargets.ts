import type { ExceptionNotification, LimitOffset, IdsCriteria, AtLeastOne } from './common';
import type { PriorityEnum } from './common';

export type AudienceTargetStateEnum = 'ON' | 'SUSPENDED' | 'UNKNOWN';

export type AudienceTargetFieldEnum =
  | 'Id'
  | 'AdGroupId'
  | 'CampaignId'
  | 'RetargetingListId'
  | 'InterestId'
  | 'ContextBid'
  | 'StrategyPriority'
  | 'State';

type AudienceTargetsSelectionCriteriaBase = {
  Ids?: [number, ...number[]];
  AdGroupIds?: [number, ...number[]];
  CampaignIds?: [number, ...number[]];
  RetargetingListIds?: [number, ...number[]];
  InterestIds?: [number, ...number[]];
  States?: [AudienceTargetStateEnum, ...AudienceTargetStateEnum[]];
};

type AudienceTargetsSelectionRequiredKey =
  | 'Ids'
  | 'AdGroupIds'
  | 'CampaignIds'
  | 'RetargetingListIds'
  | 'InterestIds';

type AudienceTargetsSelectionRequiredPart = Pick<AudienceTargetsSelectionCriteriaBase, AudienceTargetsSelectionRequiredKey>;
export type AudienceTargetsSelectionCriteria = AtLeastOne<AudienceTargetsSelectionRequiredPart> &
  Partial<Omit<AudienceTargetsSelectionCriteriaBase, AudienceTargetsSelectionRequiredKey>>;

export interface AudienceTargetsGetParams {
  SelectionCriteria: AudienceTargetsSelectionCriteria;
  FieldNames: [AudienceTargetFieldEnum, ...AudienceTargetFieldEnum[]];
  Page?: LimitOffset;
}

export interface AudienceTargetGetItem {
  Id: number;
  AdGroupId: number;
  CampaignId: number;
  RetargetingListId?: number | null;
  InterestId?: number | null;
  State: AudienceTargetStateEnum;
  ContextBid: number;
  StrategyPriority?: PriorityEnum;
}

export interface AudienceTargetsGetResult {
  AudienceTargets: AudienceTargetGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// add
// ---------------------------------------------------------------------------

export type AudienceTargetAddRef =
  | {
      RetargetingListId: number;
      InterestId?: never;
    }
  | {
      RetargetingListId?: never;
      InterestId: number;
    };

export type AudienceTargetAddItem = AudienceTargetAddRef & {
  AdGroupId: number;
  ContextBid?: number;
  StrategyPriority?: PriorityEnum;
};

export interface AudienceTargetsAddParams {
  AudienceTargets: [AudienceTargetAddItem, ...AudienceTargetAddItem[]];
}

export interface AudienceTargetsActionResult {
  Id: number;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export interface AudienceTargetsAddResult {
  AddResults: [AudienceTargetsActionResult, ...AudienceTargetsActionResult[]];
}

// ---------------------------------------------------------------------------
// delete
// ---------------------------------------------------------------------------

export type AudienceTargetsDeleteParams = {
  SelectionCriteria: IdsCriteria;
};

export interface AudienceTargetsDeleteResult {
  DeleteResults: [AudienceTargetsActionResult, ...AudienceTargetsActionResult[]];
}

// ---------------------------------------------------------------------------
// suspend / resume
// ---------------------------------------------------------------------------

export type AudienceTargetsSuspendParams = {
  SelectionCriteria: IdsCriteria;
};

export interface AudienceTargetsSuspendResult {
  SuspendResults: [AudienceTargetsActionResult, ...AudienceTargetsActionResult[]];
}

export type AudienceTargetsResumeParams = {
  SelectionCriteria: IdsCriteria;
};

export interface AudienceTargetsResumeResult {
  ResumeResults: [AudienceTargetsActionResult, ...AudienceTargetsActionResult[]];
}

// ---------------------------------------------------------------------------
// setBids
// ---------------------------------------------------------------------------

export type AudienceTargetSetBidsRef =
  | {
      Id: number;
      AdGroupId?: never;
      CampaignId?: never;
    }
  | {
      Id?: never;
      AdGroupId: number;
      CampaignId?: never;
    }
  | {
      Id?: never;
      AdGroupId?: never;
      CampaignId: number;
    };

export type AudienceTargetSetBidsPayload =
  | {
      ContextBid: number;
      StrategyPriority?: PriorityEnum;
    }
  | {
      ContextBid?: number;
      StrategyPriority: PriorityEnum;
    };

export type AudienceTargetSetBidsItem = AudienceTargetSetBidsRef & AudienceTargetSetBidsPayload;

export interface AudienceTargetSetBidsActionResult {
  Id?: number;
  AdGroupId?: number;
  CampaignId?: number;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export interface AudienceTargetsSetBidsParams {
  Bids: [AudienceTargetSetBidsItem, ...AudienceTargetSetBidsItem[]];
}

export interface AudienceTargetsSetBidsResult {
  SetBidsResults: [AudienceTargetSetBidsActionResult, ...AudienceTargetSetBidsActionResult[]];
}

