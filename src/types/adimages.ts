import type { LimitOffset, ExceptionNotification, YesNoEnum } from './common';

export type AdImageAssociatedEnum = YesNoEnum;

export type AdImageTypeGetEnum = 'SMALL' | 'REGULAR' | 'WIDE' | 'FIXED_IMAGE' | 'UNFIT';

export type AdImageTypeAddEnum = 'REGULAR' | 'WIDE' | 'FIXED_IMAGE' | 'AUTO';

export type AdImageSubtypeEnum =
  | 'IMG_240_400'
  | 'IMG_300_250'
  | 'IMG_300_500'
  | 'IMG_300_600'
  | 'IMG_320_50'
  | 'IMG_320_100'
  | 'IMG_320_480'
  | 'IMG_336_280'
  | 'IMG_480_320'
  | 'IMG_480_800'
  | 'IMG_600_500'
  | 'IMG_600_1000'
  | 'IMG_600_1200'
  | 'IMG_640_100'
  | 'IMG_640_200'
  | 'IMG_640_960'
  | 'IMG_672_560'
  | 'IMG_720_1200'
  | 'IMG_728_90'
  | 'IMG_900_750'
  | 'IMG_900_1500'
  | 'IMG_900_1800'
  | 'IMG_960_150'
  | 'IMG_960_300'
  | 'IMG_960_640'
  | 'IMG_960_1440'
  | 'IMG_960_1600'
  | 'IMG_970_250'
  | 'IMG_1008_840'
  | 'IMG_1200_1000'
  | 'IMG_1200_2000'
  | 'IMG_1200_2400'
  | 'IMG_1280_200'
  | 'IMG_1280_400'
  | 'IMG_1280_1920'
  | 'IMG_1344_1120'
  | 'IMG_1440_960'
  | 'IMG_1456_180'
  | 'IMG_1920_1280'
  | 'IMG_1940_500'
  | 'IMG_2184_270'
  | 'IMG_2910_750'
  | 'IMG_2912_360'
  | 'IMG_3880_1000'
  | 'NONE';

export type AdImageFieldEnum = 'AdImageHash' | 'OriginalUrl' | 'PreviewUrl' | 'Name' | 'Type' | 'Subtype' | 'Associated';

type AdImageSelectionCriteriaBase = {
  AdImageHashes?: [string, ...string[]];
  Associated?: AdImageAssociatedEnum;
};

export type AdImageSelectionCriteria = AdImageSelectionCriteriaBase &
  (
    | Required<Pick<AdImageSelectionCriteriaBase, 'AdImageHashes'>>
    | Required<Pick<AdImageSelectionCriteriaBase, 'Associated'>>
  );

export interface AdImagesGetParams {
  SelectionCriteria?: AdImageSelectionCriteria;
  FieldNames: [AdImageFieldEnum, ...AdImageFieldEnum[]];
  Page?: LimitOffset;
}

export interface AdImageGetItem {
  AdImageHash: string;
  Name?: string;
  Associated?: AdImageAssociatedEnum;
  Type?: AdImageTypeGetEnum;
  Subtype?: AdImageSubtypeEnum;
  OriginalUrl?: string | null;
  PreviewUrl?: string | null;
}

export interface AdImagesGetResult {
  AdImages: AdImageGetItem[];
  LimitedBy?: number;
}

export interface AdImageAddItem {
  ImageData: string; // base64-encoded binary data
  Type?: AdImageTypeAddEnum;
  Name: string;
}

export interface AdImagesAddParams {
  AdImages: [AdImageAddItem, ...AdImageAddItem[]];
}

export interface AdImageActionResult {
  AdImageHash: string;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export interface AdImagesAddResult {
  AddResults: [AdImageActionResult, ...AdImageActionResult[]];
}

export interface AdImagesDeleteParams {
  SelectionCriteria: {
    AdImageHashes: [string, ...string[]];
  };
}

export interface AdImagesDeleteResult {
  DeleteResults: [AdImageActionResult, ...AdImageActionResult[]];
}

