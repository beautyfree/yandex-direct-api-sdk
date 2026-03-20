import { BaseService } from './base-service';
import type {
  ChangesCheckDictionariesParams,
  ChangesCheckDictionariesResult,
  ChangesCheckCampaignsParams,
  ChangesCheckCampaignsResult,
  ChangesCheckParams,
  ChangesCheckResult,
} from '../types/changes';

export class ChangesService extends BaseService {
  protected readonly serviceName = 'changes';

  check(params: ChangesCheckParams) {
    return this.call<ChangesCheckResult>('check', params);
  }

  checkCampaigns(params: ChangesCheckCampaignsParams) {
    return this.call<ChangesCheckCampaignsResult>('checkCampaigns', params);
  }

  checkDictionaries(params: ChangesCheckDictionariesParams) {
    return this.call<ChangesCheckDictionariesResult>('checkDictionaries', params);
  }
}

