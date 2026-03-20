import type { CurrencyEnum, YesNoEnum, ExceptionNotification, LimitOffset, AtLeastOne } from './common';

export type AgencyClientsArchivedEnum = YesNoEnum;

export type AgencyClientFieldNamesEnum =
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
export type AgencyTinInfoFieldEnum = 'TinType' | 'Tin';
export type AgencyOrganizationFieldEnum = 'Name' | 'EpayNumber' | 'RegNumber' | 'OksmNumber' | 'OkvedCode';
export type AgencyContractFieldEnum = 'Number' | 'Date' | 'Price' | 'Type' | 'ActionType' | 'SubjectType';
export type AgencyContragentFieldEnum = 'Name' | 'Phone' | 'EpayNumber' | 'RegNumber' | 'OksmNumber';
export type AgencyClientsSelectionCriteria = {
  Logins?: [string, ...string[]];
  Archived?: AgencyClientsArchivedEnum;
};

export interface AgencyClientsGetParams {
  SelectionCriteria: AgencyClientsSelectionCriteria;
  FieldNames: [AgencyClientFieldNamesEnum, ...AgencyClientFieldNamesEnum[]];
  TinInfoFieldNames?: [AgencyTinInfoFieldEnum, ...AgencyTinInfoFieldEnum[]];
  OrganizationFieldNames?: [AgencyOrganizationFieldEnum, ...AgencyOrganizationFieldEnum[]];
  ContractFieldNames?: [AgencyContractFieldEnum, ...AgencyContractFieldEnum[]];
  ContragentFieldNames?: [AgencyContragentFieldEnum, ...AgencyContragentFieldEnum[]];
  ContragentTinInfoFieldNames?: [AgencyTinInfoFieldEnum, ...AgencyTinInfoFieldEnum[]];
  Page?: LimitOffset;
}

export type AgencyAvailableCampaignTypeEnum =
  | 'TEXT_CAMPAIGN'
  | 'MOBILE_APP_CAMPAIGN'
  | 'DYNAMIC_TEXT_CAMPAIGN'
  | 'CPM_BANNER_CAMPAIGN'
  | 'SMART_CAMPAIGN'
  | 'CONTENT_PROMOTION'
  | 'BILLING_AGGREGATE'
  | 'UNIFIED_CAMPAIGN';

export type AgencyGrantPrivilegeEnum = 'EDIT_CAMPAIGNS' | 'IMPORT_XLS' | 'TRANSFER_MONEY';
export type AgencyClientRoleEnum = 'CHIEF' | 'DELEGATE' | 'READONLY' | 'UNKNOWN';
export type AgencyClientRestrictionElementEnum =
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

export type AgencyContractTypeEnum = 'CONTRACT' | 'INTERMEDIARY_CONTRACT' | 'ADDITIONAL_AGREEMENT';
export type AgencyContractActionTypeEnum = 'COMMERCIAL' | 'DISTRIBUTION' | 'CONCLUDE' | 'OTHER';
export type AgencyContractSubjectTypeEnum = 'REPRESENTATION' | 'MEDIATION' | 'DISTRIBUTION' | 'ORG_DISTRIBUTION' | 'OTHER';
export type AgencyClientTypeEnum = 'SUBCLIENT' | 'UNKNOWN';

export interface AgencyTinInfoGet {
  TinType?: AgencyClientsTinTypeEnum;
  Tin?: string | null;
}

export interface AgencyPriceGet {
  Amount: number;
  IncludingVat: YesNoEnum;
}

export interface AgencyOrganizationGet {
  Name?: string | null;
  EpayNumber?: string | null;
  RegNumber?: string | null;
  OksmNumber?: string | null;
  OkvedCode?: string | null;
}

export interface AgencyContractGet {
  Number?: string | null;
  Date?: string | null;
  Type?: AgencyContractTypeEnum | null;
  ActionType?: AgencyContractActionTypeEnum | null;
  SubjectType?: AgencyContractSubjectTypeEnum | null;
  Price?: AgencyPriceGet;
}

export interface AgencyContragentGet {
  Name?: string | null;
  Phone?: string | null;
  EpayNumber?: string | null;
  RegNumber?: string | null;
  OksmNumber?: string | null;
  TinInfo?: AgencyTinInfoGet;
}

export interface AgencyErirAttributesGet {
  Organization?: AgencyOrganizationGet;
  Contract?: AgencyContractGet;
  Contragent?: AgencyContragentGet;
}

export interface AgencyClientGetItem {
  AccountQuality?: number | null;
  Archived?: YesNoEnum;
  ClientId?: number;
  ClientInfo?: string;
  CountryId?: number;
  CreatedAt?: string;
  Currency?: CurrencyEnum;
  Grants?: Array<{ Privilege?: AgencyGrantPrivilegeEnum; Value?: YesNoEnum; Agency?: string }>;
  Bonuses?: { AwaitingBonus?: number; AwaitingBonusWithoutNds?: number };
  Login?: string;
  Notification?: {
    Lang?: AgencyClientsLangEnum;
    SmsPhoneNumber?: string;
    Email?: string;
    EmailSubscriptions?: Array<{ Option?: AgencyClientsEmailSubscriptionOptionEnum; Value?: YesNoEnum }>;
  };
  OverdraftSumAvailable?: number;
  Phone?: string;
  Representatives?: Array<{ Login?: string; Email?: string; Role?: AgencyClientRoleEnum }>;
  Restrictions?: Array<{ Element?: AgencyClientRestrictionElementEnum; Value?: number }>;
  Settings?: Array<{ Option?: AgencyClientsClientSettingAddEnum | 'SHARED_ACCOUNT_ENABLED'; Value?: YesNoEnum }>;
  Type?: AgencyClientTypeEnum;
  VatRate?: number | null;
  ForbiddenPlatform?: 'SEARCH' | 'NETWORK' | 'NONE';
  AvailableCampaignTypes?: AgencyAvailableCampaignTypeEnum[];
  TinInfo?: AgencyTinInfoGet;
  ErirAttributes?: AgencyErirAttributesGet;
}

export interface AgencyClientsGetResult {
  Clients: AgencyClientGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// add
// ---------------------------------------------------------------------------

export type AgencyClientsGrantPrivilegeEnum =
  | 'EDIT_CAMPAIGNS'
  | 'IMPORT_XLS'
  | 'TRANSFER_MONEY';

export interface AgencyClientsGrantItem {
  Privilege: AgencyClientsGrantPrivilegeEnum;
  Value: YesNoEnum;
}

export type AgencyClientsLangEnum = 'RU' | 'UK' | 'EN' | 'TR';
export type AgencyClientsEmailSubscriptionOptionEnum =
  | 'RECEIVE_RECOMMENDATIONS'
  | 'TRACK_MANAGED_CAMPAIGNS'
  | 'TRACK_POSITION_CHANGES';

export interface AgencyClientsNotificationAdd {
  Lang: AgencyClientsLangEnum;
  Email: string;
  EmailSubscriptions: [
    {
      Option: AgencyClientsEmailSubscriptionOptionEnum;
      Value: YesNoEnum;
    },
    ...{
      Option: AgencyClientsEmailSubscriptionOptionEnum;
      Value: YesNoEnum;
    }[],
  ];
}

export type AgencyClientsClientSettingAddEnum =
  | 'CORRECT_TYPOS_AUTOMATICALLY'
  | 'DISPLAY_STORE_RATING';

export interface AgencyClientsClientSettingAddItem {
  Option: AgencyClientsClientSettingAddEnum;
  Value: YesNoEnum;
}

export type AgencyClientsTinTypeEnum =
  | 'PHYSICAL'
  | 'FOREIGN_PHYSICAL'
  | 'LEGAL'
  | 'FOREIGN_LEGAL'
  | 'INDIVIDUAL';

export interface AgencyClientsTinInfoAdd {
  TinType: AgencyClientsTinTypeEnum;
  Tin: string;
}

export type AgencyClientsAddParams = {
  Login: string;
  FirstName: string;
  LastName: string;
  Currency: CurrencyEnum;
  Grants?: [AgencyClientsGrantItem, ...AgencyClientsGrantItem[]];
  Notification: AgencyClientsNotificationAdd;
  Settings?: [AgencyClientsClientSettingAddItem, ...AgencyClientsClientSettingAddItem[]];
  TinInfo: AgencyClientsTinInfoAdd;
};

export interface AgencyClientsAddResponse {
  Login?: string;
  Password?: string;
  Email?: string;
  ClientId?: number;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

// ---------------------------------------------------------------------------
// update
// ---------------------------------------------------------------------------

type AgencyClientsNotificationUpdateBase = Partial<AgencyClientsNotificationAdd>;
type AgencyClientsNotificationUpdate = AtLeastOne<AgencyClientsNotificationUpdateBase>;

type AgencyClientsTinInfoUpdateBase = Partial<AgencyClientsTinInfoAdd>;
type AgencyClientsTinInfoUpdate = AtLeastOne<AgencyClientsTinInfoUpdateBase>;

type AgencyClientsErirOrganizationUpdateBase = {
  Name?: string | null;
  Kpp?: string | null;
  EpayNumber?: string | null;
  RegNumber?: string | null;
  OksmNumber?: string | null;
  OkvedCode?: string | null;
};
type AgencyClientsErirOrganizationUpdate = AtLeastOne<AgencyClientsErirOrganizationUpdateBase>;

type AgencyClientsErirContractUpdateBase = {
  Number?: string | null;
  Date?: string | null;
  Type?: AgencyContractTypeEnum | null;
  ActionType?: AgencyContractActionTypeEnum | null;
  SubjectType?: AgencyContractSubjectTypeEnum | null;
  Price?: { Amount: number; IncludingVat: YesNoEnum } | null;
  IsAgencyPayment?: YesNoEnum | null;
};
type AgencyClientsErirContractUpdate = AtLeastOne<AgencyClientsErirContractUpdateBase>;

type AgencyClientsErirContragentTinInfoUpdateBase = { TinType?: AgencyClientsTinTypeEnum; Tin?: string | null };
type AgencyClientsErirContragentTinInfoUpdate = AtLeastOne<AgencyClientsErirContragentTinInfoUpdateBase>;

type AgencyClientsErirContragentUpdateBase = {
  Name?: string | null;
  Kpp?: string | null;
  Phone?: string | null;
  EpayNumber?: string | null;
  RegNumber?: string | null;
  OksmNumber?: string | null;
  TinInfo?: AgencyClientsErirContragentTinInfoUpdate | null;
};
type AgencyClientsErirContragentUpdate = AtLeastOne<AgencyClientsErirContragentUpdateBase>;

type AgencyClientsErirAttributesUpdateBase = {
  Organization?: AgencyClientsErirOrganizationUpdate | null;
  Contract?: AgencyClientsErirContractUpdate | null;
  Contragent?: AgencyClientsErirContragentUpdate | null;
};
type AgencyClientsErirAttributesUpdate = AtLeastOne<AgencyClientsErirAttributesUpdateBase>;

type AgencyClientUpdateItemBase = {
  ClientId: number;
  ClientInfo?: string;
  Grants?: [AgencyClientsGrantItem, ...AgencyClientsGrantItem[]];
  Notification?: AgencyClientsNotificationUpdate;
  Phone?: string;
  Settings?: [AgencyClientsClientSettingAddItem, ...AgencyClientsClientSettingAddItem[]];
  TinInfo?: AgencyClientsTinInfoUpdate;
  ErirAttributes?: AgencyClientsErirAttributesUpdate;
};

export type AgencyClientUpdateItem = { ClientId: number } & AtLeastOne<Omit<AgencyClientUpdateItemBase, 'ClientId'>>;

export interface AgencyClientsUpdateParams {
  Clients: [AgencyClientUpdateItem, ...AgencyClientUpdateItem[]];
}

export interface AgencyClientsUpdateResponse {
  UpdateResults: [
    {
      ClientId?: number;
      Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
      Errors?: [ExceptionNotification, ...ExceptionNotification[]];
    },
    ...{
      ClientId?: number;
      Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
      Errors?: [ExceptionNotification, ...ExceptionNotification[]];
    }[],
  ];
}

// ---------------------------------------------------------------------------
// addPassportOrganization + addPassportOrganizationMember
// ---------------------------------------------------------------------------

export interface AgencyClientsAddPassportOrganizationParams {
  Name: string;
  Currency: CurrencyEnum;
  Grants?: [AgencyClientsGrantItem, ...AgencyClientsGrantItem[]];
  Notification: AgencyClientsNotificationAdd;
  Settings?: [AgencyClientsClientSettingAddItem, ...AgencyClientsClientSettingAddItem[]];
  TinInfo: AgencyClientsTinInfoAdd;
}

export interface AgencyClientsAddPassportOrganizationResponse {
  Login?: string;
  ClientId?: number;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export type PassportOrganizationMemberRoleEnum = 'ADMIN' | 'USER';

export interface AgencyClientsAddPassportOrganizationMemberParams {
  PassportOrganizationLogin: string;
  Role: PassportOrganizationMemberRoleEnum;
  SendInviteTo: (
    | { Phone: string; Email?: never }
    | { Email: string; Phone?: never }
  );
}

export interface AgencyClientsAddPassportOrganizationMemberResponse {
  PassportOrganizationLogin?: string;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

