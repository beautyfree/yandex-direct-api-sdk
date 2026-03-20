import { BaseService } from './base-service';
import type { TurboPagesGetParams, TurboPagesGetResult } from '../types/turbopages';

export class TurboPagesService extends BaseService {
  protected readonly serviceName = 'turbopages';

  get(params: TurboPagesGetParams) {
    return this.call<TurboPagesGetResult>('get', params);
  }
}

