import type { LimitOffset, IdsCriteria, AddResponse, UpdateResponse, DeleteResponse, AtLeastOne } from './common';
import type { YesNoEnum } from './common';

export type NegativeKeywordSharedSetFieldEnum = 'Id' | 'Name' | 'NegativeKeywords' | 'Associated';

export interface NegativeKeywordSharedSetsSelectionCriteria extends IdsCriteria {}

export interface NegativeKeywordSharedSetsGetParams {
  SelectionCriteria?: NegativeKeywordSharedSetsSelectionCriteria;
  FieldNames: [NegativeKeywordSharedSetFieldEnum, ...NegativeKeywordSharedSetFieldEnum[]];
  Page?: LimitOffset;
}

export interface NegativeKeywordSharedSetGetItem {
  Id?: number;
  Name?: string;
  NegativeKeywords?: string[];
  Associated?: YesNoEnum;
}

export interface NegativeKeywordSharedSetsGetResult {
  NegativeKeywordSharedSets: NegativeKeywordSharedSetGetItem[];
  LimitedBy?: number;
}

export interface NegativeKeywordSharedSetAddItem {
  Name: string;
  NegativeKeywords: [string, ...string[]];
}

export type NegativeKeywordSharedSetsAddParams = {
  NegativeKeywordSharedSets: [NegativeKeywordSharedSetAddItem, ...NegativeKeywordSharedSetAddItem[]];
};

type NegativeKeywordSharedSetUpdateItemBase = {
  Id: number;
  Name?: string;
  NegativeKeywords?: [string, ...string[]];
};

export type NegativeKeywordSharedSetUpdateItem = { Id: number } & AtLeastOne<Omit<NegativeKeywordSharedSetUpdateItemBase, 'Id'>>;

export type NegativeKeywordSharedSetsUpdateParams = {
  NegativeKeywordSharedSets: [NegativeKeywordSharedSetUpdateItem, ...NegativeKeywordSharedSetUpdateItem[]];
};

export type NegativeKeywordSharedSetsDeleteParams = {
  SelectionCriteria: IdsCriteria;
};

// Convenience re-exports
export type NegativeKeywordSharedSetsAddResponse = AddResponse;
export type NegativeKeywordSharedSetsUpdateResponse = UpdateResponse;
export type NegativeKeywordSharedSetsDeleteResponse = DeleteResponse;

