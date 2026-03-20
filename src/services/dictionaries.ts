import { BaseService } from './base-service';
import type {
  DictionariesGetParams,
  DictionariesGetResult,
  GeoRegionsGetParams,
  GeoRegionsGetResult,
} from '../types/dictionaries';

export class DictionariesService extends BaseService {
  protected readonly serviceName = 'dictionaries';

  // Dictionaries: getting reference lists.
  get(params: DictionariesGetParams) {
    return this.call<DictionariesGetResult>('get', params);
  }

  // getGeoRegions is documented separately, but it is still called via `method: "get"`.
  getGeoRegions(params: GeoRegionsGetParams) {
    // Docs show `"method": "get"` in the JSON envelope for this operation.
    return this.call<GeoRegionsGetResult>('get', params);
  }
}

