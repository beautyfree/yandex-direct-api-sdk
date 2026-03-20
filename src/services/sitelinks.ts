import { BaseService } from './base-service';
import type {
  SitelinksAddParams,
  SitelinksDeleteParams,
  SitelinksGetParams,
  SitelinksGetResult,
} from '../types/sitelinks';
import type { DeleteResponse, AddResponse } from '../types/common';

export class SitelinksService extends BaseService {
  protected readonly serviceName = 'sitelinks';

  get(params: SitelinksGetParams) {
    return this.call<SitelinksGetResult>('get', params);
  }

  add(params: SitelinksAddParams) {
    return this.call<AddResponse>('add', params);
  }

  delete(params: SitelinksDeleteParams) {
    return this.call<DeleteResponse>('delete', params);
  }
}

