import { BaseService } from './base-service';
import type {
  AdVideosGetParams,
  AdVideosGetResult,
  AdVideosAddParams,
  AdVideosAddResult,
} from '../types/advideos';

export class AdVideosService extends BaseService {
  protected readonly serviceName = 'advideos';

  get(params: AdVideosGetParams) {
    return this.call<AdVideosGetResult>('get', params);
  }

  add(params: AdVideosAddParams) {
    return this.call<AdVideosAddResult>('add', params);
  }
}

