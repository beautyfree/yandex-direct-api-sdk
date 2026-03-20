import type { LimitOffset, YesNoEnum, AtLeastOne } from './common';

export type DictionaryNameEnum =
  | 'Currencies'
  | 'MetroStations'
  | 'GeoRegions'
  | 'GeoRegionNames'
  | 'TimeZones'
  | 'Constants'
  | 'AdCategories'
  | 'OperationSystemVersions'
  | 'ProductivityAssertions'
  | 'SupplySidePlatforms'
  | 'Interests'
  | 'AudienceCriteriaTypes'
  | 'AudienceDemographicProfiles'
  | 'AudienceInterests'
  | 'FilterSchemas';

export interface DictionariesGetParams {
  DictionaryNames: [DictionaryNameEnum, ...DictionaryNameEnum[]];
}

export interface DictionariesConstantItem {
  Name: string;
  Value: string;
}

export interface DictionariesCurrenciesItem {
  Currency: string;
  Properties: DictionariesConstantItem[];
}

export interface DictionariesMetroStationItem {
  GeoRegionId: number;
  MetroStationId: number;
  MetroStationName: string;
}

export interface DictionariesGeoRegionItem {
  GeoRegionId: number;
  GeoRegionName: string;
  GeoRegionType: DictionariesGeoRegionTypeEnum;
  ParentId?: number | null;
}

export interface DictionariesGeoRegionNameItem {
  GeoRegionId: number;
  GeoRegionName: string;
  GeoRegionType: DictionariesGeoRegionTypeEnum;
}

export type DictionariesGeoRegionTypeEnum =
  | 'World'
  | 'Continent'
  | 'Region'
  | 'Country'
  | 'Administrative area'
  | 'District'
  | 'City'
  | 'City district'
  | 'Village'
  | 'Rural settlement';

export interface DictionariesTimeZoneItem {
  TimeZone: string;
  TimeZoneName: string;
  UtcOffset: number;
}

export interface DictionariesAdCategoryItem {
  AdCategory: string;
  Description: string;
  Message: string;
}

export interface DictionariesOperationSystemVersionItem {
  OsName: string;
  OsVersion: string;
}

export interface DictionariesSupplySidePlatformItem {
  Title: string;
}

export interface DictionariesInterestItem {
  InterestId: number;
  ParentId?: number | null;
  Name: string;
  IsTargetable: YesNoEnum;
}

export interface DictionariesAudienceCriteriaTypeItem {
  Type: string;
  BlockElement: DictionariesAudienceCriteriaBlockElementEnum;
  Name: string;
  Description: string;
  CanSelect: DictionariesCanSelectEnum;
}

export type DictionariesAudienceCriteriaBlockElementEnum =
  | 'SOCIAL'
  | 'EXTENDED_SOCIAL'
  | 'BEHAVIORAL_INDICATORS';
export type DictionariesCanSelectEnum = 'ALL' | 'EXCEPT_ALL';

export interface DictionariesAudienceDemographicProfileItem {
  Id: number;
  Type: string;
  Name: string;
  Description: string;
}

export interface DictionariesAudienceInterestItem {
  InterestKey: number;
  Id: number;
  ParentId: number;
  Name: string;
  Description: string;
  InterestType: 'SHORT_TERM' | 'LONG_TERM' | 'ANY';
}

export interface DictionariesFilterSchemaOperatorItem {
  MaxItems: number;
  Type:
    | 'CONTAINS_ANY'
    | 'EQUALS_ANY'
    | 'EXISTS'
    | 'GREATER_THAN'
    | 'IN_RANGE'
    | 'LESS_THAN'
    | 'NOT_CONTAINS_ALL';
}

export interface DictionariesFilterSchemaFieldItem {
  Name: string;
  Type: 'Enum' | 'Number' | 'String';
  EnumProps?: { Values: { Items: string[] } };
  NumberProps?: { Min: number; Max: number; Precision: number };
  StringProps?: { MaxLength: number; MinLength: number };
  Operators: DictionariesFilterSchemaOperatorItem[];
}

export interface DictionariesFilterSchemaItem {
  Name: string;
  Fields: DictionariesFilterSchemaFieldItem[];
}

// All dictionary arrays are optional because response shape depends on requested names.
export interface DictionariesGetResult {
  Currencies?: DictionariesCurrenciesItem[];
  MetroStations?: DictionariesMetroStationItem[];
  GeoRegions?: DictionariesGeoRegionItem[];
  GeoRegionNames?: DictionariesGeoRegionNameItem[];
  TimeZones?: DictionariesTimeZoneItem[];
  Constants?: DictionariesConstantItem[];
  AdCategories?: DictionariesAdCategoryItem[];
  OperationSystemVersions?: DictionariesOperationSystemVersionItem[];
  // Obsolete in API docs; shape is undocumented and field is not returned in practice.
  ProductivityAssertions?: unknown[];
  SupplySidePlatforms?: DictionariesSupplySidePlatformItem[];
  Interests?: DictionariesInterestItem[];
  AudienceCriteriaTypes?: DictionariesAudienceCriteriaTypeItem[];
  AudienceDemographicProfiles?: DictionariesAudienceDemographicProfileItem[];
  AudienceInterests?: DictionariesAudienceInterestItem[];
  FilterSchemas?: DictionariesFilterSchemaItem[];
}

// ---------------------------------------------------------------------------
// getGeoRegions (selection of geo regions for targeting)
// ---------------------------------------------------------------------------

type GeoRegionsSelectionCriteriaBase = {
  Name?: string;
  RegionIds?: [number, ...number[]];
  ExactNames?: [string, ...string[]];
};

export type GeoRegionsSelectionCriteria = AtLeastOne<GeoRegionsSelectionCriteriaBase>;

export type GeoRegionsFieldEnum = 'GeoRegionId' | 'GeoRegionName' | 'ParentGeoRegionNames';

export interface GeoRegionsGetParams {
  Page?: LimitOffset;
  SelectionCriteria: GeoRegionsSelectionCriteria;
  FieldNames: [GeoRegionsFieldEnum, ...GeoRegionsFieldEnum[]];
}

export interface GeoRegionsGetItem {
  GeoRegionId?: number;
  GeoRegionName?: string;
  ParentGeoRegionNames?: { Items: string[] } | null;
}

export interface GeoRegionsGetResult {
  GeoRegions: GeoRegionsGetItem[];
  LimitedBy?: number;
}

