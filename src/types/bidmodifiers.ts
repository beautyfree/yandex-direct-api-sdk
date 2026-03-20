import type { LimitOffset, IdsCriteria, ExceptionNotification, ActionResult, YesNoEnum, AtLeastOne } from './common';

export type BidModifiersLevelEnum = 'CAMPAIGN' | 'AD_GROUP';

// Adjustment types documented by the current API version.
export type BidModifierTypeEnum =
  | 'MOBILE_ADJUSTMENT'
  | 'TABLET_ADJUSTMENT'
  | 'DESKTOP_ADJUSTMENT'
  | 'DESKTOP_ONLY_ADJUSTMENT'
  | 'DEMOGRAPHICS_ADJUSTMENT'
  | 'RETARGETING_ADJUSTMENT'
  | 'REGIONAL_ADJUSTMENT'
  | 'VIDEO_ADJUSTMENT'
  | 'SMART_AD_ADJUSTMENT'
  | 'SERP_LAYOUT_ADJUSTMENT'
  | 'INCOME_GRADE_ADJUSTMENT'
  | 'AD_GROUP_ADJUSTMENT';

export type OperatingSystemTypeEnum = 'IOS' | 'ANDROID';
export type GenderEnum = 'GENDER_MALE' | 'GENDER_FEMALE';
export type AgeEnum =
  | 'AGE_0_17'
  | 'AGE_18_24'
  | 'AGE_25_34'
  | 'AGE_35_44'
  | 'AGE_45'
  | 'AGE_45_54'
  | 'AGE_55';
export type BidModifiersSerpLayoutEnum = 'ALONE' | 'SUGGEST';
export type BidModifiersIncomeGradeEnum = 'VERY_HIGH' | 'HIGH' | 'ABOVE_AVERAGE';
export type BidModifiersEnabledEnum = YesNoEnum;
export type BidModifiersAccessibleEnum = YesNoEnum;

export type BidModifiersFieldEnum = 'Id' | 'CampaignId' | 'AdGroupId' | 'Level' | 'Type';
export type MobileAdjustmentFieldEnum = 'BidModifier' | 'OperatingSystemType';
export type TabletAdjustmentFieldEnum = 'BidModifier' | 'OperatingSystemType';
export type DesktopAdjustmentFieldEnum = 'BidModifier';
export type DesktopOnlyAdjustmentFieldEnum = 'BidModifier';
export type DemographicsAdjustmentFieldEnum = 'Gender' | 'Age' | 'BidModifier' | 'Enabled';
export type RetargetingAdjustmentFieldEnum = 'RetargetingConditionId' | 'BidModifier' | 'Accessible' | 'Enabled';
export type RegionalAdjustmentFieldEnum = 'RegionId' | 'BidModifier' | 'Enabled';
export type VideoAdjustmentFieldEnum = 'BidModifier';
export type SmartAdAdjustmentFieldEnum = 'BidModifier';
export type SerpLayoutAdjustmentFieldEnum = 'SerpLayout' | 'BidModifier' | 'Enabled';
export type IncomeGradeAdjustmentFieldEnum = 'Grade' | 'BidModifier' | 'Enabled';
export type AdGroupAdjustmentFieldEnum = 'BidModifier';

type BidModifiersSelectionCriteriaBase = {
  CampaignIds?: [number, ...number[]];
  AdGroupIds?: [number, ...number[]];
  Ids?: [number, ...number[]];
  Types?: [BidModifierTypeEnum, ...BidModifierTypeEnum[]];
  Levels: [BidModifiersLevelEnum, ...BidModifiersLevelEnum[]];
};

type BidModifiersSelectionRequiredKey = 'CampaignIds' | 'AdGroupIds' | 'Ids';

type BidModifiersSelectionRequiredPart = Pick<BidModifiersSelectionCriteriaBase, BidModifiersSelectionRequiredKey>;
export type BidModifiersSelectionCriteria = AtLeastOne<BidModifiersSelectionRequiredPart> &
  Omit<BidModifiersSelectionCriteriaBase, BidModifiersSelectionRequiredKey>;

export interface BidModifiersGetParams {
  SelectionCriteria: BidModifiersSelectionCriteria;
  FieldNames: [BidModifiersFieldEnum, ...BidModifiersFieldEnum[]];
  MobileAdjustmentFieldNames?: [MobileAdjustmentFieldEnum, ...MobileAdjustmentFieldEnum[]];
  TabletAdjustmentFieldNames?: [TabletAdjustmentFieldEnum, ...TabletAdjustmentFieldEnum[]];
  DesktopAdjustmentFieldNames?: [DesktopAdjustmentFieldEnum, ...DesktopAdjustmentFieldEnum[]];
  DesktopOnlyAdjustmentFieldNames?: [DesktopOnlyAdjustmentFieldEnum, ...DesktopOnlyAdjustmentFieldEnum[]];
  DemographicsAdjustmentFieldNames?: [DemographicsAdjustmentFieldEnum, ...DemographicsAdjustmentFieldEnum[]];
  RetargetingAdjustmentFieldNames?: [RetargetingAdjustmentFieldEnum, ...RetargetingAdjustmentFieldEnum[]];
  RegionalAdjustmentFieldNames?: [RegionalAdjustmentFieldEnum, ...RegionalAdjustmentFieldEnum[]];
  VideoAdjustmentFieldNames?: [VideoAdjustmentFieldEnum, ...VideoAdjustmentFieldEnum[]];
  SmartAdAdjustmentFieldNames?: [SmartAdAdjustmentFieldEnum, ...SmartAdAdjustmentFieldEnum[]];
  SerpLayoutAdjustmentFieldNames?: [SerpLayoutAdjustmentFieldEnum, ...SerpLayoutAdjustmentFieldEnum[]];
  IncomeGradeAdjustmentFieldNames?: [IncomeGradeAdjustmentFieldEnum, ...IncomeGradeAdjustmentFieldEnum[]];
  AdGroupAdjustmentFieldNames?: [AdGroupAdjustmentFieldEnum, ...AdGroupAdjustmentFieldEnum[]];
  Page?: LimitOffset;
}

export interface BidModifierGetItemMobileAdjustment {
  BidModifier?: number;
  OperatingSystemType?: OperatingSystemTypeEnum;
}

export interface BidModifierGetItemTabletAdjustment {
  BidModifier?: number;
  OperatingSystemType?: OperatingSystemTypeEnum;
}

export interface BidModifierGetItemDesktopAdjustment {
  BidModifier?: number;
}

export interface BidModifierGetItemDesktopOnlyAdjustment {
  BidModifier?: number;
}

export interface BidModifierGetItemDemographicsAdjustment {
  Gender?: GenderEnum | null;
  Age?: AgeEnum | null;
  BidModifier?: number;
  Enabled?: BidModifiersEnabledEnum;
}

export interface BidModifierGetItemRetargetingAdjustment {
  RetargetingConditionId?: number;
  BidModifier?: number;
  Accessible?: BidModifiersAccessibleEnum;
  Enabled?: BidModifiersEnabledEnum;
}

export interface BidModifierGetItemRegionalAdjustment {
  RegionId?: number;
  BidModifier?: number;
  Enabled?: BidModifiersEnabledEnum;
}

export interface BidModifierGetItemVideoAdjustment {
  BidModifier?: number;
}

export interface BidModifierGetItemSmartAdAdjustment {
  BidModifier?: number;
}

export interface BidModifierGetItemSerpLayoutAdjustment {
  SerpLayout?: BidModifiersSerpLayoutEnum;
  BidModifier?: number;
  Enabled?: BidModifiersEnabledEnum;
}

export interface BidModifierGetItemIncomeGradeAdjustment {
  Grade?: BidModifiersIncomeGradeEnum;
  BidModifier?: number;
  Enabled?: BidModifiersEnabledEnum;
}

export interface BidModifierGetItemAdGroupAdjustment {
  BidModifier?: number;
}

export interface BidModifierGetItem {
  CampaignId: number;
  AdGroupId?: number | null;
  Id: number;
  Level: BidModifiersLevelEnum;
  Type: BidModifierTypeEnum;

  MobileAdjustment?: BidModifierGetItemMobileAdjustment;
  TabletAdjustment?: BidModifierGetItemTabletAdjustment;
  DesktopAdjustment?: BidModifierGetItemDesktopAdjustment;
  DesktopOnlyAdjustment?: BidModifierGetItemDesktopOnlyAdjustment;
  DemographicsAdjustment?: BidModifierGetItemDemographicsAdjustment;
  RetargetingAdjustment?: BidModifierGetItemRetargetingAdjustment;
  RegionalAdjustment?: BidModifierGetItemRegionalAdjustment;
  VideoAdjustment?: BidModifierGetItemVideoAdjustment;
  SmartAdAdjustment?: BidModifierGetItemSmartAdAdjustment;
  SerpLayoutAdjustment?: BidModifierGetItemSerpLayoutAdjustment;
  IncomeGradeAdjustment?: BidModifierGetItemIncomeGradeAdjustment;
  AdGroupAdjustment?: BidModifierGetItemAdGroupAdjustment;
}

export interface BidModifiersGetResult {
  BidModifiers: BidModifierGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// add
// ---------------------------------------------------------------------------

export interface BidModifierAddMobileAdjustment {
  BidModifier: number;
  OperatingSystemType?: OperatingSystemTypeEnum;
}

export interface BidModifierAddTabletAdjustment {
  BidModifier: number;
  OperatingSystemType?: OperatingSystemTypeEnum;
}

export interface BidModifierAddDesktopAdjustment {
  BidModifier: number;
}

export interface BidModifierAddDesktopOnlyAdjustment {
  BidModifier: number;
}

export type BidModifierAddDemographicsAdjustment =
  | {
      Gender: GenderEnum;
      Age?: AgeEnum;
      BidModifier: number;
    }
  | {
      Gender?: GenderEnum;
      Age: AgeEnum;
      BidModifier: number;
    };

export interface BidModifierAddRetargetingAdjustment {
  RetargetingConditionId: number;
  BidModifier: number;
}

export interface BidModifierAddRegionalAdjustment {
  RegionId: number;
  BidModifier: number;
}

export interface BidModifierAddVideoAdjustment {
  BidModifier: number;
}

export interface BidModifierAddSmartAdAdjustment {
  BidModifier: number;
}

export interface BidModifierAddSerpLayoutAdjustment {
  SerpLayout: BidModifiersSerpLayoutEnum;
  BidModifier: number;
}

export interface BidModifierAddIncomeGradeAdjustment {
  Grade: BidModifiersIncomeGradeEnum;
  BidModifier: number;
}

export interface BidModifierAddAdGroupAdjustment {
  BidModifier: number;
}

export type BidModifierAddItemRef =
  | {
      CampaignId: number;
      AdGroupId?: never;
    }
  | {
      CampaignId?: never;
      AdGroupId: number;
    };

export type BidModifierAddItemAdjustments = {

  MobileAdjustment?: BidModifierAddMobileAdjustment;
  TabletAdjustment?: BidModifierAddTabletAdjustment;
  DesktopAdjustment?: BidModifierAddDesktopAdjustment;
  DesktopOnlyAdjustment?: BidModifierAddDesktopOnlyAdjustment;
  SmartTvAdjustment?: BidModifierAddDesktopAdjustment; // same structure: { BidModifier }

  DemographicsAdjustments?: [BidModifierAddDemographicsAdjustment, ...BidModifierAddDemographicsAdjustment[]];
  RetargetingAdjustments?: [BidModifierAddRetargetingAdjustment, ...BidModifierAddRetargetingAdjustment[]];
  RegionalAdjustments?: [BidModifierAddRegionalAdjustment, ...BidModifierAddRegionalAdjustment[]];
  VideoAdjustment?: BidModifierAddVideoAdjustment;
  SmartAdAdjustment?: BidModifierAddSmartAdAdjustment;
  SerpLayoutAdjustments?: [BidModifierAddSerpLayoutAdjustment, ...BidModifierAddSerpLayoutAdjustment[]];
  IncomeGradeAdjustments?: [BidModifierAddIncomeGradeAdjustment, ...BidModifierAddIncomeGradeAdjustment[]];
  AdGroupAdjustment?: BidModifierAddAdGroupAdjustment;
};

export type BidModifierAddItemAdjustmentKey = keyof BidModifierAddItemAdjustments;

export type BidModifierAddItem = BidModifierAddItemRef &
  {
    [K in BidModifierAddItemAdjustmentKey]-?: Required<Pick<BidModifierAddItemAdjustments, K>> &
      {
        [P in Exclude<BidModifierAddItemAdjustmentKey, K>]?: never;
      };
  }[BidModifierAddItemAdjustmentKey];

export interface MultiIdsActionResult {
  Ids: number[];
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export interface BidModifiersAddParams {
  BidModifiers: [BidModifierAddItem, ...BidModifierAddItem[]];
}

export interface BidModifiersAddResponse {
  AddResults: [MultiIdsActionResult, ...MultiIdsActionResult[]];
}

// ---------------------------------------------------------------------------
// set
// ---------------------------------------------------------------------------

export interface BidModifierSetItem {
  Id: number;
  BidModifier: number;
}

export interface BidModifiersSetParams {
  BidModifiers: [BidModifierSetItem, ...BidModifierSetItem[]];
}

export interface BidModifiersSetResponse {
  SetResults: [ActionResult, ...ActionResult[]];
}

// ---------------------------------------------------------------------------
// delete
// ---------------------------------------------------------------------------

export interface BidModifiersDeleteParams {
  SelectionCriteria: IdsCriteria;
}

export interface BidModifiersDeleteResponse {
  DeleteResults: [ActionResult, ...ActionResult[]];
}

