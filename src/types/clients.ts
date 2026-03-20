import type { YesNoEnum, CurrencyEnum, ExceptionNotification, AtLeastOne } from './common';

export type LangEnum = 'RU' | 'UK' | 'EN' | 'TR';

export type ClientRoleEnum = 'CHIEF' | 'DELEGATE' | 'LIMITED' | 'READONLY' | 'UNKNOWN';

export type EmailSubscriptionOptionEnum =
  | 'RECEIVE_RECOMMENDATIONS'
  | 'TRACK_MANAGED_CAMPAIGNS'
  | 'TRACK_POSITION_CHANGES';

export type ClientSettingOptionEnum =
  | 'CORRECT_TYPOS_AUTOMATICALLY'
  | 'DISPLAY_STORE_RATING'
  | 'SHARED_ACCOUNT_ENABLED';

export type TinTypeEnum = 'PHYSICAL' | 'FOREIGN_PHYSICAL' | 'LEGAL' | 'FOREIGN_LEGAL' | 'INDIVIDUAL';

export type ForbiddenPlatformEnum = 'SEARCH' | 'NETWORK' | 'NONE';

export type AvailableCampaignTypeEnum =
  | 'TEXT_CAMPAIGN'
  | 'MOBILE_APP_CAMPAIGN'
  | 'DYNAMIC_TEXT_CAMPAIGN'
  | 'CPM_BANNER_CAMPAIGN'
  | 'SMART_CAMPAIGN'
  | 'CONTENT_PROMOTION'
  | 'BILLING_AGGREGATE'
  | 'UNIFIED_CAMPAIGN';

export type GrantPrivilegeEnum = 'EDIT_CAMPAIGNS' | 'IMPORT_XLS' | 'TRANSFER_MONEY';

export type ClientRestrictionElementEnum =
  | 'CAMPAIGNS_TOTAL_PER_CLIENT'
  | 'CAMPAIGNS_UNARCHIVED_PER_CLIENT'
  | 'ADGROUPS_TOTAL_PER_CAMPAIGN'
  | 'ADS_TOTAL_PER_ADGROUP'
  | 'KEYWORDS_TOTAL_PER_ADGROUP'
  | 'AD_EXTENSIONS_TOTAL'
  | 'STAT_REPORTS_TOTAL_IN_QUEUE'
  | 'FORECAST_REPORTS_TOTAL_IN_QUEUE'
  | 'WORDSTAT_REPORTS_TOTAL_IN_QUEUE'
  | 'API_POINTS'
  | 'GENERAL_DOMAIN_BLACKLIST_SIZE'
  | 'VIDEO_DOMAIN_BLACKLIST_SIZE';

export type ClientsGetFieldNamesEnum =
  | 'AccountQuality'
  | 'Archived'
  | 'ClientId'
  | 'ClientInfo'
  | 'CountryId'
  | 'CreatedAt'
  | 'Currency'
  | 'Grants'
  | 'Bonuses'
  | 'Login'
  | 'Notification'
  | 'OverdraftSumAvailable'
  | 'Phone'
  | 'Representatives'
  | 'Restrictions'
  | 'Settings'
  | 'Type'
  | 'VatRate'
  | 'ForbiddenPlatform'
  | 'AvailableCampaignTypes'
  | 'TinInfo'
  | 'ErirAttributes';

export type TinInfoFieldEnum = 'TinType' | 'Tin';
export type OrganizationFieldEnum = 'Name' | 'Kpp' | 'EpayNumber' | 'RegNumber' | 'OksmNumber' | 'OkvedCode';
export type ContractFieldEnum =
  | 'Number'
  | 'Date'
  | 'Type'
  | 'ActionType'
  | 'SubjectType'
  | 'Price'
  | 'IsAgencyPayment';
export type ContragentFieldEnum = 'Name' | 'Kpp' | 'Phone' | 'EpayNumber' | 'RegNumber' | 'OksmNumber' | 'TinInfo';
export type ClientTypeEnum = 'CLIENT' | 'SUBCLIENT' | 'AGENCY' | 'UNKNOWN';

export type ContractTypeEnum = 'CONTRACT' | 'INTERMEDIARY_CONTRACT' | 'ADDITIONAL_AGREEMENT';
export type ContractActionTypeEnum = 'COMMERCIAL' | 'DISTRIBUTION' | 'CONCLUDE' | 'OTHER';
export type ContractSubjectTypeEnum = 'REPRESENTATION' | 'MEDIATION' | 'DISTRIBUTION' | 'ORG_DISTRIBUTION' | 'OTHER';

export interface TinInfoGet {
  TinType?: TinTypeEnum;
  Tin?: string | null;
}

export interface PriceGet {
  Amount: number;
  IncludingVat: YesNoEnum;
}

export interface OrganizationGet {
  Name?: string | null;
  EpayNumber?: string | null;
  RegNumber?: string | null;
  OksmNumber?: string | null;
  OkvedCode?: string | null;
}

export interface ContractGet {
  Number?: string | null;
  Date?: string | null;
  Type?: ContractTypeEnum | null;
  ActionType?: ContractActionTypeEnum | null;
  SubjectType?: ContractSubjectTypeEnum | null;
  Price?: PriceGet;
  IsAgencyPayment?: YesNoEnum | null;
}

export interface ContragentGet {
  Name?: string | null;
  Phone?: string | null;
  EpayNumber?: string | null;
  RegNumber?: string | null;
  OksmNumber?: string | null;
  TinInfo?: TinInfoGet;
}

export interface ErirAttributesGet {
  Organization?: OrganizationGet;
  Contract?: ContractGet;
  Contragent?: ContragentGet;
}

export type ClientGetResult = {
  Clients: ClientGetItem[];
};

export type ClientGetItem = {
  // --- top-level advertiser/agency fields ---
  AccountQuality?: number | null;
  Archived?: YesNoEnum;
  ClientId?: number;
  ClientInfo?: string;
  CountryId?: number;
  CreatedAt?: string;
  Currency?: CurrencyEnum;
  Grants?: Array<{
    Privilege?: GrantPrivilegeEnum;
    Value?: YesNoEnum;
    Agency?: string;
  }>;
  Bonuses?: {
    AwaitingBonus?: number;
    AwaitingBonusWithoutNds?: number;
  };
  Login?: string;
  Notification?: {
    Lang?: LangEnum;
    SmsPhoneNumber?: string;
    Email?: string;
    EmailSubscriptions?: Array<{
      Option?: EmailSubscriptionOptionEnum;
      Value?: YesNoEnum;
    }>;
  };
  OverdraftSumAvailable?: number;
  Phone?: string;
  Representatives?: Array<{
    Login?: string;
    Email?: string;
    Role?: ClientRoleEnum;
  }>;
  Restrictions?: Array<{
    Element?: ClientRestrictionElementEnum;
    Value?: number;
  }>;
  Settings?: Array<{
    Option?: ClientSettingOptionEnum;
    Value?: YesNoEnum;
  }>;
  Type?: ClientTypeEnum;
  VatRate?: number | null;
  ForbiddenPlatform?: ForbiddenPlatformEnum;
  AvailableCampaignTypes?: AvailableCampaignTypeEnum[];
  TinInfo?: TinInfoGet;
  ErirAttributes?: ErirAttributesGet;
};

export interface ClientsGetParams {
  FieldNames: [ClientsGetFieldNamesEnum, ...ClientsGetFieldNamesEnum[]];
  TinInfoFieldNames?: [TinInfoFieldEnum, ...TinInfoFieldEnum[]];
  OrganizationFieldNames?: [OrganizationFieldEnum, ...OrganizationFieldEnum[]];
  ContractFieldNames?: [ContractFieldEnum, ...ContractFieldEnum[]];
  ContragentFieldNames?: [ContragentFieldEnum, ...ContragentFieldEnum[]];
  ContragentTinInfoFieldNames?: [TinInfoFieldEnum, ...TinInfoFieldEnum[]];
}

export type ClientsUpdateParams = {
  Clients: [ClientUpdateItem, ...ClientUpdateItem[]];
};

export type ClientSettingUpdateItem = {
  Option: 'CORRECT_TYPOS_AUTOMATICALLY' | 'DISPLAY_STORE_RATING';
  Value: YesNoEnum;
};

type NotificationUpdateBase = {
  Lang?: LangEnum;
  Email?: string;
  EmailSubscriptions?: [
    {
      Option: EmailSubscriptionOptionEnum;
      Value: YesNoEnum;
    },
    ...{
      Option: EmailSubscriptionOptionEnum;
      Value: YesNoEnum;
    }[],
  ];
};

export type NotificationUpdate = AtLeastOne<NotificationUpdateBase>;

type TinInfoUpdateBase = {
  TinType?: TinTypeEnum;
  Tin?: string | null;
};
export type TinInfoUpdate = AtLeastOne<TinInfoUpdateBase>;

export type PriceUpdate = {
  Amount: number;
  IncludingVat: YesNoEnum;
};

type OrganizationUpdateBase = {
  Name?: string | null;
  Kpp?: string | null;
  EpayNumber?: string | null;
  RegNumber?: string | null;
  OksmNumber?: string | null;
  OkvedCode?: string | null;
};
export type OrganizationUpdate = AtLeastOne<OrganizationUpdateBase>;

type ContractUpdateBase = {
  Number?: string | null;
  Date?: string | null;
  Type?: ContractTypeEnum | null;
  ActionType?: ContractActionTypeEnum | null;
  SubjectType?: ContractSubjectTypeEnum | null;
  Price?: PriceUpdate | null;
  IsAgencyPayment?: YesNoEnum | null;
};
export type ContractUpdate = AtLeastOne<ContractUpdateBase>;

type ContragentUpdateBase = {
  Name?: string | null;
  Kpp?: string | null;
  Phone?: string | null;
  EpayNumber?: string | null;
  RegNumber?: string | null;
  OksmNumber?: string | null;
  TinInfo?: TinInfoUpdate | null;
};
export type ContragentUpdate = AtLeastOne<ContragentUpdateBase>;

type ErirAttributesUpdateBase = {
  Organization?: OrganizationUpdate | null;
  Contract?: ContractUpdate | null;
  Contragent?: ContragentUpdate | null;
};
export type ErirAttributesUpdate = AtLeastOne<ErirAttributesUpdateBase>;

type ClientUpdateItemBase = {
  ClientInfo?: string;
  Notification?: NotificationUpdate;
  Phone?: string;
  Settings?: [ClientSettingUpdateItem, ...ClientSettingUpdateItem[]];
  TinInfo?: TinInfoUpdate;
  ErirAttributes?: ErirAttributesUpdate;
};

export type ClientUpdateItem = AtLeastOne<ClientUpdateItemBase>;

export interface ClientsActionResult {
  ClientId?: number;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export type ClientsUpdateResponse = {
  UpdateResults: [ClientsActionResult, ...ClientsActionResult[]];
};

