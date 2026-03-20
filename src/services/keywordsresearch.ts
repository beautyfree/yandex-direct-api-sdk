import { BaseService } from './base-service';
import type { DeduplicateParams, DeduplicateResult, HasSearchVolumeParams, HasSearchVolumeResult } from '../types/keywordsresearch';

export class KeywordsResearchService extends BaseService {
  protected readonly serviceName = 'keywordsresearch';

  hasSearchVolume(params: HasSearchVolumeParams) {
    return this.call<HasSearchVolumeResult>('hasSearchVolume', params);
  }

  deduplicate(params: DeduplicateParams) {
    return this.call<DeduplicateResult>('deduplicate', params);
  }
}

