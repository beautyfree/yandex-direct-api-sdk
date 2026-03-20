import { BaseService } from './base-service';
import type {
  AdExtensionsAddParams,
  AdExtensionsAddResult,
  AdExtensionsDeleteParams,
  AdExtensionsDeleteResult,
  AdExtensionsGetParams,
  AdExtensionsGetResult,
} from '../types/adextensions';

export class AdExtensionsService extends BaseService {
  protected readonly serviceName = 'adextensions';

  get(params: AdExtensionsGetParams) {
    return this.call<AdExtensionsGetResult>('get', params);
  }

  add(params: AdExtensionsAddParams) {
    return this.call<AdExtensionsAddResult>('add', params);
  }

  delete(params: AdExtensionsDeleteParams) {
    return this.call<AdExtensionsDeleteResult>('delete', params);
  }
}

