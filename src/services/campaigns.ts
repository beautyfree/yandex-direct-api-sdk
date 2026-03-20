import { BaseService } from './base-service';
import type {
  CampaignsAddParams,
  CampaignsDeleteParams,
  CampaignsGetParams,
  CampaignsGetResult,
  CampaignsUpdateParams,
  CampaignsArchiveParams,
  CampaignsUnarchiveParams,
  CampaignsSuspendParams,
  CampaignsResumeParams,
} from '../types/campaigns';
import type {
  AddResponse,
  UpdateResponse,
  DeleteResponse,
  ArchiveResponse,
  UnarchiveResponse,
  SuspendResponse,
  ResumeResponse,
} from '../types/common';

export class CampaignsService extends BaseService {
  protected readonly serviceName = 'campaigns';

  get(params: CampaignsGetParams) {
    return this.call<CampaignsGetResult>('get', params);
  }

  add(params: CampaignsAddParams) {
    return this.call<AddResponse>('add', params);
  }

  update(params: CampaignsUpdateParams) {
    return this.call<UpdateResponse>('update', params);
  }

  delete(params: CampaignsDeleteParams) {
    return this.call<DeleteResponse>('delete', params);
  }

  archive(params: CampaignsArchiveParams) {
    return this.call<ArchiveResponse>('archive', params);
  }

  unarchive(params: CampaignsUnarchiveParams) {
    return this.call<UnarchiveResponse>('unarchive', params);
  }

  suspend(params: CampaignsSuspendParams) {
    return this.call<SuspendResponse>('suspend', params);
  }

  resume(params: CampaignsResumeParams) {
    return this.call<ResumeResponse>('resume', params);
  }
}

