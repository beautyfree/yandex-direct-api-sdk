import { BaseService } from './base-service';
import type {
  AudienceTargetsAddParams,
  AudienceTargetsAddResult,
  AudienceTargetsDeleteParams,
  AudienceTargetsDeleteResult,
  AudienceTargetsGetParams,
  AudienceTargetsGetResult,
  AudienceTargetsResumeParams,
  AudienceTargetsResumeResult,
  AudienceTargetsSetBidsParams,
  AudienceTargetsSetBidsResult,
  AudienceTargetsSuspendParams,
  AudienceTargetsSuspendResult,
} from '../types/audiencetargets';

export class AudienceTargetsService extends BaseService {
  protected readonly serviceName = 'audiencetargets';

  get(params: AudienceTargetsGetParams) {
    return this.call<AudienceTargetsGetResult>('get', params);
  }

  add(params: AudienceTargetsAddParams) {
    return this.call<AudienceTargetsAddResult>('add', params);
  }

  delete(params: AudienceTargetsDeleteParams) {
    return this.call<AudienceTargetsDeleteResult>('delete', params);
  }

  suspend(params: AudienceTargetsSuspendParams) {
    return this.call<AudienceTargetsSuspendResult>('suspend', params);
  }

  resume(params: AudienceTargetsResumeParams) {
    return this.call<AudienceTargetsResumeResult>('resume', params);
  }

  setBids(params: AudienceTargetsSetBidsParams) {
    return this.call<AudienceTargetsSetBidsResult>('setBids', params);
  }
}

