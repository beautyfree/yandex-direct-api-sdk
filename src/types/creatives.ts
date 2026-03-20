import type { LimitOffset, YesNoEnum, AddResponse, AtLeastOne } from './common';

export type CreativeTypeEnum =
  | 'IMAGE_CREATIVE'
  | 'HTML5_CREATIVE'
  | 'VIDEO_EXTENSION_CREATIVE'
  | 'CPC_VIDEO_CREATIVE'
  | 'CPM_VIDEO_CREATIVE'
  | 'SMART_CREATIVE';

export type CreativeBusinessTypeEnum =
  | 'RETAIL'
  | 'HOTELS'
  | 'REALTY'
  | 'AUTOMOBILES'
  | 'FLIGHTS'
  | 'CLOTHES'
  | 'OTHER';

export type CreativeFieldEnum =
  | 'Id'
  | 'Type'
  | 'Name'
  | 'PreviewUrl'
  | 'Width'
  | 'Height'
  | 'ThumbnailUrl'
  | 'Associated'
  | 'IsAdaptive';

export type VideoExtensionCreativeFieldEnum = 'Duration';
export type CpcVideoCreativeFieldEnum = 'Duration';
export type CpmVideoCreativeFieldEnum = 'Duration';
export type SmartCreativeFieldEnum = 'CreativeGroupId' | 'CreativeGroupName' | 'BusinessType';

type CreativesSelectionCriteriaBase = {
  Ids?: [number, ...number[]];
  Types?: [CreativeTypeEnum, ...CreativeTypeEnum[]];
};

export type CreativesSelectionCriteria = AtLeastOne<CreativesSelectionCriteriaBase>;

export interface CreativesGetParams {
  SelectionCriteria?: CreativesSelectionCriteria;
  FieldNames: [CreativeFieldEnum, ...CreativeFieldEnum[]];
  VideoExtensionCreativeFieldNames?: [VideoExtensionCreativeFieldEnum, ...VideoExtensionCreativeFieldEnum[]];
  CpcVideoCreativeFieldNames?: [CpcVideoCreativeFieldEnum, ...CpcVideoCreativeFieldEnum[]];
  CpmVideoCreativeFieldNames?: [CpmVideoCreativeFieldEnum, ...CpmVideoCreativeFieldEnum[]];
  SmartCreativeFieldNames?: [SmartCreativeFieldEnum, ...SmartCreativeFieldEnum[]];
  Page?: LimitOffset;
}

export interface VideoExtensionCreativeGet {
  Duration: number;
}

export interface CpcVideoCreativeGet {
  Duration: number;
}

export interface CpmVideoCreativeGet {
  Duration: number;
}

export interface SmartCreativeGet {
  CreativeGroupId: number;
  CreativeGroupName: string;
  BusinessType: CreativeBusinessTypeEnum;
}

export interface CreativeGetItem {
  Id?: number;
  Type?: CreativeTypeEnum;
  Name?: string;
  PreviewUrl?: string;
  Width?: number;
  Height?: number;
  ThumbnailUrl?: string;
  Associated?: YesNoEnum;
  IsAdaptive?: YesNoEnum;

  // Subtype payloads (only returned when matching type is selected + field names requested).
  VideoExtensionCreative?: VideoExtensionCreativeGet;
  CpcVideoCreative?: CpcVideoCreativeGet;
  CpmVideoCreative?: CpmVideoCreativeGet;
  SmartCreative?: SmartCreativeGet;
}

export interface CreativesGetResult {
  Creatives: CreativeGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// add
// ---------------------------------------------------------------------------

export interface VideoExtensionCreativeAddItem {
  VideoId: string;
}

export interface CreativeAddItem {
  // Documentation table defines an array, while examples often use an object.
  // Keep both forms for compatibility, but enforce non-empty when array is used.
  VideoExtensionCreative:
    | VideoExtensionCreativeAddItem
    | [VideoExtensionCreativeAddItem, ...VideoExtensionCreativeAddItem[]];
}

export interface CreativesAddParams {
  Creatives: [CreativeAddItem, ...CreativeAddItem[]];
}

export type CreativesAddResponse = AddResponse;

