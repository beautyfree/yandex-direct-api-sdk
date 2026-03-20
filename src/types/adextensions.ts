import type { LimitOffset, IdsCriteria, YesNoEnum, ActionResult } from './common';

export type AdExtensionTypeEnum = 'CALLOUT' | 'UNKNOWN';
export type AdExtensionStateEnum = 'ON' | 'DELETED' | 'UNKNOWN';
export type ExtensionStatusEnum = 'ACCEPTED' | 'DRAFT' | 'MODERATION' | 'REJECTED' | 'UNKNOWN';

export type AdExtensionFieldEnum = 'Id' | 'Type' | 'Status' | 'StatusClarification' | 'Associated';
export type CalloutFieldEnum = 'CalloutText';

type AdExtensionsSelectionCriteriaBase = {
  Ids?: [number, ...number[]];
  Types?: [AdExtensionTypeEnum, ...AdExtensionTypeEnum[]];
  States?: [AdExtensionStateEnum, ...AdExtensionStateEnum[]];
  Statuses?: [ExtensionStatusEnum, ...ExtensionStatusEnum[]];
  ModifiedSince?: string;
};

export type AdExtensionsSelectionCriteria = AdExtensionsSelectionCriteriaBase;

export interface AdExtensionCallout {
  CalloutText: string;
}

export interface AdExtensionGetItem {
  Id?: number;
  Associated?: YesNoEnum;
  Type?: AdExtensionTypeEnum;
  Callout?: AdExtensionCallout;
  State?: AdExtensionStateEnum;
  Status?: ExtensionStatusEnum;
  StatusClarification?: string;
}

export interface AdExtensionsGetParams {
  SelectionCriteria: AdExtensionsSelectionCriteria;
  FieldNames: [AdExtensionFieldEnum, ...AdExtensionFieldEnum[]];
  CalloutFieldNames?: [CalloutFieldEnum, ...CalloutFieldEnum[]];
  Page?: LimitOffset;
}

export interface AdExtensionsGetResult {
  AdExtensions: AdExtensionGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// add
// ---------------------------------------------------------------------------

export interface CalloutAdd {
  CalloutText: string;
}

export interface AdExtensionAddItem {
  Callout: CalloutAdd;
}

export interface AdExtensionsAddParams {
  AdExtensions: [AdExtensionAddItem, ...AdExtensionAddItem[]];
}

export interface AdExtensionsAddResult {
  AddResults: [ActionResult, ...ActionResult[]];
}

// ---------------------------------------------------------------------------
// delete
// ---------------------------------------------------------------------------

export interface AdExtensionsDeleteParams {
  SelectionCriteria: IdsCriteria;
}

export interface AdExtensionsDeleteResult {
  DeleteResults: [ActionResult, ...ActionResult[]];
}

