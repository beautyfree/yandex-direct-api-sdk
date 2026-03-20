import type { LimitOffset, IdsCriteria, YesNoEnum, AtLeastOne } from './common';
import type {
  AddResponse,
  UpdateResponse,
  ArchiveResponse,
  UnarchiveResponse,
} from './common';

// ---------------------------------------------------------------------------
// Strategies service (top-level envelope types)
// ---------------------------------------------------------------------------

export type StrategyTypeEnum =
  | 'WB_MAXIMUM_CLICKS'
  | 'WB_MAXIMUM_CONVERSION_RATE'
  | 'AVERAGE_CPC'
  | 'AVERAGE_CPA'
  | 'AVERAGE_CPA_MULTIPLE_GOALS'
  | 'MAX_PROFIT'
  | 'PAY_FOR_CONVERSION'
  | 'PAY_FOR_CONVERSION_MULTIPLE_GOALS'
  | 'AVERAGE_CPA_PER_CAMPAIGN'
  | 'PAY_FOR_CONVERSION_PER_CAMPAIGN'
  | 'PAY_FOR_CONVERSION_PER_FILTER'
  | 'AVERAGE_CPA_PER_FILTER'
  | 'AVERAGE_CPC_PER_CAMPAIGN'
  | 'AVERAGE_CPC_PER_FILTER'
  | 'AVERAGE_CRR'
  | 'PAY_FOR_CONVERSION_CRR'
  | 'UNKNOWN';

export type AttributionModelEnum = 'FC' | 'LC' | 'LSC' | 'LYDC' | 'LSCCD' | 'FCCD' | 'LYDCCD';
export type BudgetTypeEnum = 'WEEKLY_BUDGET' | 'CUSTOM_PERIOD_BUDGET';

type StrategiesSelectionCriteriaBase = {
  Ids?: [number, ...number[]];
  Types?: [StrategyTypeEnum, ...StrategyTypeEnum[]];
  IsArchived?: YesNoEnum;
};

export type StrategiesSelectionCriteria = AtLeastOne<StrategiesSelectionCriteriaBase>;

export type StrategyFieldEnum = 'Id' | 'Name' | 'Type' | 'CounterIds' | 'PriorityGoals' | 'AttributionModel' | 'StatusArchived';
export type StrategyMaximumClicksFieldEnum = 'WeeklySpendLimit' | 'BidCeiling' | 'CustomPeriodBudget' | 'BudgetType';
export type StrategyMaximumConversionRateFieldEnum =
  | 'WeeklySpendLimit'
  | 'BidCeiling'
  | 'GoalId'
  | 'CustomPeriodBudget'
  | 'BudgetType';
export type StrategyAverageCpcFieldEnum = 'AverageCpc' | 'WeeklySpendLimit' | 'BidCeiling' | 'CustomPeriodBudget' | 'BudgetType';
export type StrategyAverageCpaFieldEnum =
  | 'AverageCpa'
  | 'GoalId'
  | 'WeeklySpendLimit'
  | 'BidCeiling'
  | 'ExplorationBudget'
  | 'CustomPeriodBudget'
  | 'BudgetType';
export type StrategyAverageCpaMultipleGoalsFieldEnum =
  | 'WeeklySpendLimit'
  | 'BidCeiling'
  | 'ExplorationBudget'
  | 'CustomPeriodBudget'
  | 'BudgetType';
export type StrategyMaxProfitFieldEnum = 'WeeklySpendLimit' | 'ExplorationBudget' | 'CustomPeriodBudget' | 'BudgetType';
export type StrategyPayForConversionFieldEnum = 'Cpa' | 'GoalId' | 'WeeklySpendLimit' | 'CustomPeriodBudget' | 'BudgetType';
export type StrategyPayForConversionMultipleGoalsFieldEnum = 'GoalId' | 'WeeklySpendLimit' | 'CustomPeriodBudget';
export type StrategyAverageCpaPerCampaignFieldEnum = StrategyAverageCpaFieldEnum;
export type StrategyPayForConversionPerCampaignFieldEnum = StrategyPayForConversionFieldEnum;
export type StrategyPayForConversionPerFilterFieldEnum = StrategyPayForConversionFieldEnum;
export type StrategyAverageCpaPerFilterFieldEnum =
  | 'FilterAverageCpa'
  | 'GoalId'
  | 'WeeklySpendLimit'
  | 'BidCeiling'
  | 'ExplorationBudget'
  | 'CustomPeriodBudget'
  | 'BudgetType';
export type StrategyAverageCpcPerCampaignFieldEnum = StrategyAverageCpcFieldEnum;
export type StrategyAverageCpcPerFilterFieldEnum =
  | 'FilterAverageCpc'
  | 'WeeklySpendLimit'
  | 'BidCeiling'
  | 'CustomPeriodBudget'
  | 'BudgetType';
export type StrategyAverageCrrFieldEnum = 'Crr' | 'GoalId' | 'WeeklySpendLimit' | 'ExplorationBudget' | 'CustomPeriodBudget' | 'BudgetType';
export type StrategyPayForConversionCrrFieldEnum = 'Crr' | 'GoalId' | 'WeeklySpendLimit' | 'CustomPeriodBudget' | 'BudgetType';

export interface StrategiesGetParams {
  Page?: LimitOffset;
  SelectionCriteria?: StrategiesSelectionCriteria;
  FieldNames: [StrategyFieldEnum, ...StrategyFieldEnum[]];

  // Type-specific field names (returned only for matching strategy types)
  StrategyMaximumClicksFieldNames?: [StrategyMaximumClicksFieldEnum, ...StrategyMaximumClicksFieldEnum[]];
  StrategyMaximumConversionRateFieldNames?: [
    StrategyMaximumConversionRateFieldEnum,
    ...StrategyMaximumConversionRateFieldEnum[],
  ];
  StrategyAverageCpcFieldNames?: [StrategyAverageCpcFieldEnum, ...StrategyAverageCpcFieldEnum[]];
  StrategyAverageCpaFieldNames?: [StrategyAverageCpaFieldEnum, ...StrategyAverageCpaFieldEnum[]];
  StrategyAverageCpaMultipleGoalsFieldNames?: [
    StrategyAverageCpaMultipleGoalsFieldEnum,
    ...StrategyAverageCpaMultipleGoalsFieldEnum[],
  ];
  StrategyMaxProfitFieldNames?: [StrategyMaxProfitFieldEnum, ...StrategyMaxProfitFieldEnum[]];
  StrategyPayForConversionFieldNames?: [StrategyPayForConversionFieldEnum, ...StrategyPayForConversionFieldEnum[]];
  StrategyPayForConversionMultipleGoalsFieldNames?: [
    StrategyPayForConversionMultipleGoalsFieldEnum,
    ...StrategyPayForConversionMultipleGoalsFieldEnum[],
  ];

  StrategyAverageCpaPerCampaignFieldNames?: [
    StrategyAverageCpaPerCampaignFieldEnum,
    ...StrategyAverageCpaPerCampaignFieldEnum[],
  ];
  StrategyPayForConversionPerCampaignFieldNames?: [
    StrategyPayForConversionPerCampaignFieldEnum,
    ...StrategyPayForConversionPerCampaignFieldEnum[],
  ];
  StrategyPayForConversionPerFilterFieldNames?: [
    StrategyPayForConversionPerFilterFieldEnum,
    ...StrategyPayForConversionPerFilterFieldEnum[],
  ];
  StrategyAverageCpaPerFilterFieldNames?: [
    StrategyAverageCpaPerFilterFieldEnum,
    ...StrategyAverageCpaPerFilterFieldEnum[],
  ];
  StrategyAverageCpcPerCampaignFieldNames?: [
    StrategyAverageCpcPerCampaignFieldEnum,
    ...StrategyAverageCpcPerCampaignFieldEnum[],
  ];
  StrategyAverageCpcPerFilterFieldNames?: [
    StrategyAverageCpcPerFilterFieldEnum,
    ...StrategyAverageCpcPerFilterFieldEnum[],
  ];
  StrategyAverageCrrFieldNames?: [StrategyAverageCrrFieldEnum, ...StrategyAverageCrrFieldEnum[]];
  StrategyPayForConversionCrrFieldNames?: [
    StrategyPayForConversionCrrFieldEnum,
    ...StrategyPayForConversionCrrFieldEnum[],
  ];
}

export interface StrategyGetItem {
  Id?: number;
  Name?: string;
  Type?: StrategyTypeEnum;
  AttributionModel?: AttributionModelEnum;
  StatusArchived?: YesNoEnum;
  CounterIds?: { Items: number[] };
  PriorityGoals?: { Items: Array<{ GoalId: number; Value: number; IsMetrikaSourceOfValue?: YesNoEnum }> };
}

export interface StrategiesGetResult {
  Strategies: StrategyGetItem[];
  LimitedBy?: number;
}

type StrategyAddItem = object;
type StrategyUpdateItem = { Id: number } & object;

export type StrategiesAddParams<TStrategy extends object = StrategyAddItem> = {
  Strategies: [TStrategy, ...TStrategy[]];
};

export type StrategiesUpdateParams<TStrategy extends object = StrategyUpdateItem> = {
  Strategies: [TStrategy, ...TStrategy[]];
};

export type StrategiesArchiveParams = {
  SelectionCriteria: IdsCriteria;
};

export type StrategiesUnarchiveParams = {
  SelectionCriteria: IdsCriteria;
};

// Convenience re-exports
export type StrategiesAddResponse = AddResponse;
export type StrategiesUpdateResponse = UpdateResponse;
export type StrategiesArchiveResponse = ArchiveResponse;
export type StrategiesUnarchiveResponse = UnarchiveResponse;

