import { BaseService } from './base-service';
import type {
  AdImagesAddParams,
  AdImagesAddResult,
  AdImagesDeleteParams,
  AdImagesDeleteResult,
  AdImagesGetParams,
  AdImagesGetResult,
} from '../types/adimages';

export class AdImagesService extends BaseService {
  protected readonly serviceName = 'adimages';

  get(params: AdImagesGetParams) {
    return this.call<AdImagesGetResult>('get', params);
  }

  add(params: AdImagesAddParams) {
    return this.call<AdImagesAddResult>('add', params);
  }

  delete(params: AdImagesDeleteParams) {
    return this.call<AdImagesDeleteResult>('delete', params);
  }
}

