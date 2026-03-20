import { BaseService } from './base-service';
import type {
  AdsAddParams,
  AdsAddResponse,
  AdsArchiveParams,
  AdsArchiveResponse,
  AdsDeleteParams,
  AdsDeleteResponse,
  AdsGetParams,
  AdsGetResult,
  AdsModerateParams,
  AdsModerateResponse,
  AdsResumeParams,
  AdsResumeResponse,
  AdsSuspendParams,
  AdsSuspendResponse,
  AdsUnarchiveParams,
  AdsUnarchiveResponse,
  AdsUpdateParams,
  AdsUpdateResponse,
} from '../types/ads';

export class AdsService extends BaseService {
  protected readonly serviceName = 'ads';

  get(params: AdsGetParams) {
    return this.call<AdsGetResult>('get', params);
  }

  add(params: AdsAddParams) {
    return this.call<AdsAddResponse>('add', params);
  }

  update(params: AdsUpdateParams) {
    return this.call<AdsUpdateResponse>('update', params);
  }

  delete(params: AdsDeleteParams) {
    return this.call<AdsDeleteResponse>('delete', params);
  }

  suspend(params: AdsSuspendParams) {
    return this.call<AdsSuspendResponse>('suspend', params);
  }

  resume(params: AdsResumeParams) {
    return this.call<AdsResumeResponse>('resume', params);
  }

  archive(params: AdsArchiveParams) {
    return this.call<AdsArchiveResponse>('archive', params);
  }

  unarchive(params: AdsUnarchiveParams) {
    return this.call<AdsUnarchiveResponse>('unarchive', params);
  }

  moderate(params: AdsModerateParams) {
    return this.call<AdsModerateResponse>('moderate', params);
  }
}

