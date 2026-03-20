import { HttpTransport, type YandexDirectConfig } from './http';
import { AdGroupsService } from './services/ad-groups';
import { CampaignsService } from './services/campaigns';
import { StrategiesService } from './services/strategies';
import { NegativeKeywordSharedSetsService } from './services/negativekeywordsharedsets';
import { RetargetingListsService } from './services/retargetinglists';
import { SitelinksService } from './services/sitelinks';
import { LeadsService } from './services/leads';
import { KeywordsService } from './services/keywords';
import { TurboPagesService } from './services/turbopages';
import { DictionariesService } from './services/dictionaries';
import { BusinessesService } from './services/businesses';
import { ChangesService } from './services/changes';
import { ClientsService } from './services/clients';
import { CreativesService } from './services/creatives';
import { FeedsService } from './services/feeds';
import { AdImagesService } from './services/adimages';
import { KeywordBidsService } from './services/keywordbids';
import { BidsService } from './services/bids';
import { BidModifiersService } from './services/bidmodifiers';
import { AdVideosService } from './services/advideos';
import { AdExtensionsService } from './services/adextensions';
import { AgencyClientsService } from './services/agencyclients';
import { AudienceTargetsService } from './services/audiencetargets';
import { AdsService } from './services/ads';
import { KeywordsResearchService } from './services/keywordsresearch';
import { ReportsService } from './services/reports';

/**
 * Main entrypoint for the Yandex Direct API v5 SDK.
 *
 * Usage:
 *   const client = new YandexDirectClient({ token: '...', sandbox: true });
 *   await client.campaigns.get({ ... });
 */
export class YandexDirectClient {
  readonly http: HttpTransport;

  readonly adGroups: AdGroupsService;
  readonly campaigns: CampaignsService;
  readonly strategies: StrategiesService;
  readonly negativeKeywordSharedSets: NegativeKeywordSharedSetsService;
  readonly retargetingLists: RetargetingListsService;
  readonly sitelinks: SitelinksService;
  readonly leads: LeadsService;
  readonly keywords: KeywordsService;
  readonly turbopages: TurboPagesService;
  readonly dictionaries: DictionariesService;
  readonly businesses: BusinessesService;
  readonly changes: ChangesService;
  readonly clients: ClientsService;
  readonly creatives: CreativesService;
  readonly feeds: FeedsService;
  readonly adImages: AdImagesService;
  readonly keywordbids: KeywordBidsService;
  readonly bids: BidsService;
  readonly bidmodifiers: BidModifiersService;
  readonly advideos: AdVideosService;
  readonly adExtensions: AdExtensionsService;
  readonly agencyclients: AgencyClientsService;
  readonly audiencetargets: AudienceTargetsService;
  readonly ads: AdsService;
  readonly keywordsresearch: KeywordsResearchService;
  readonly reports: ReportsService;

  constructor(config: YandexDirectConfig) {
    this.http = new HttpTransport(config);

    this.adGroups = new AdGroupsService(this.http);
    this.campaigns = new CampaignsService(this.http);
    this.strategies = new StrategiesService(this.http);
    this.negativeKeywordSharedSets = new NegativeKeywordSharedSetsService(this.http);
    this.retargetingLists = new RetargetingListsService(this.http);
    this.sitelinks = new SitelinksService(this.http);
    this.leads = new LeadsService(this.http);
    this.keywords = new KeywordsService(this.http);
    this.turbopages = new TurboPagesService(this.http);
    this.dictionaries = new DictionariesService(this.http);
    this.businesses = new BusinessesService(this.http);
    this.changes = new ChangesService(this.http);
    this.clients = new ClientsService(this.http);
    this.creatives = new CreativesService(this.http);
    this.feeds = new FeedsService(this.http);
    this.adImages = new AdImagesService(this.http);
    this.keywordbids = new KeywordBidsService(this.http);
    this.bids = new BidsService(this.http);
    this.bidmodifiers = new BidModifiersService(this.http);
    this.advideos = new AdVideosService(this.http);
    this.adExtensions = new AdExtensionsService(this.http);
    this.agencyclients = new AgencyClientsService(this.http);
    this.audiencetargets = new AudienceTargetsService(this.http);
    this.ads = new AdsService(this.http);
    this.keywordsresearch = new KeywordsResearchService(this.http);
    this.reports = new ReportsService(this.http);
  }
}

