import type { LimitOffset, IdsCriteria, AddResponse, UpdateResponse, DeleteResponse, YesNoEnum, AtLeastOne } from './common';

export type RetargetingListTypeEnum = 'RETARGETING' | 'AUDIENCE';
export type RetargetingListScopeEnum = 'FOR_TARGETS_AND_ADJUSTMENTS' | 'FOR_ADJUSTMENTS_ONLY' | 'FOR_TARGETS_ONLY';
export type RetargetingListFieldEnum =
  | 'Type'
  | 'Id'
  | 'Name'
  | 'Description'
  | 'Rules'
  | 'IsAvailable'
  | 'Scope'
  | 'AvailableForTargetsInAdGroupTypes';
export type RetargetingListAdGroupTypeEnum =
  | 'TEXT_AD_GROUP'
  | 'MOBILE_APP_AD_GROUP'
  | 'DYNAMIC_TEXT_AD_GROUP'
  | 'CPM_BANNER_AD_GROUP'
  | 'CPM_VIDEO_AD_GROUP'
  | 'CONTENT_PROMOTION_AD_GROUP'
  | 'SMART_AD_GROUP';

type RetargetingListSelectionCriteriaBase = {
  Ids?: [number, ...number[]];
  Types?: [RetargetingListTypeEnum, ...RetargetingListTypeEnum[]];
};

export type RetargetingListSelectionCriteria = AtLeastOne<RetargetingListSelectionCriteriaBase>;

export interface RetargetingListsGetParams {
  SelectionCriteria?: RetargetingListSelectionCriteria;
  FieldNames: [RetargetingListFieldEnum, ...RetargetingListFieldEnum[]];
  Page?: LimitOffset;
}

export interface RetargetingListAvailableForTargetsInAdGroupTypesArray {
  Items: RetargetingListAdGroupTypeEnum[];
}

export interface RetargetingListGetItem {
  Type?: RetargetingListTypeEnum;
  Id?: number;
  IsAvailable?: YesNoEnum;
  Name?: string;
  Description?: string;
  Rules?: RetargetingListRuleItem[];
  Scope?: RetargetingListScopeEnum;
  AvailableForTargetsInAdGroupTypes?: RetargetingListAvailableForTargetsInAdGroupTypesArray | null;
}

export interface RetargetingListsGetResult {
  RetargetingLists: RetargetingListGetItem[];
  LimitedBy?: number;
}

export interface RetargetingListRuleItemArgument {
  MembershipLifeSpan?: number;
  ExternalId: number;
}

export interface RetargetingListRuleItem {
  Arguments: [RetargetingListRuleItemArgument, ...RetargetingListRuleItemArgument[]];
  Operator: 'ALL' | 'ANY' | 'NONE';
}

export interface RetargetingListAddItem {
  Type?: RetargetingListTypeEnum;
  Name: string;
  Description?: string;
  Rules: [RetargetingListRuleItem, ...RetargetingListRuleItem[]];
}

export type RetargetingListsAddParams = {
  RetargetingLists: [RetargetingListAddItem, ...RetargetingListAddItem[]];
};

type RetargetingListUpdateItemBase = {
  Id: number;
  Name?: string;
  Description?: string;
  Rules?: [RetargetingListRuleItem, ...RetargetingListRuleItem[]];
};

export type RetargetingListUpdateItem = { Id: number } & AtLeastOne<Omit<RetargetingListUpdateItemBase, 'Id'>>;

export type RetargetingListsUpdateParams = {
  RetargetingLists: [RetargetingListUpdateItem, ...RetargetingListUpdateItem[]];
};

export type RetargetingListsDeleteParams = {
  SelectionCriteria: IdsCriteria;
};

export type RetargetingListsAddResponse = AddResponse;
export type RetargetingListsUpdateResponse = UpdateResponse;
export type RetargetingListsDeleteResponse = DeleteResponse;

