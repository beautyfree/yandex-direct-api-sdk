import { BaseService } from './base-service';
import type {
  KeywordsAddParams,
  KeywordsDeleteParams,
  KeywordsGetParams,
  KeywordsGetResult,
  KeywordsSuspendParams,
  KeywordsResumeParams,
  KeywordsUpdateParams,
} from '../types/keywords';
import type {
  KeywordsAddResponse,
  KeywordsDeleteResponse,
  KeywordsResumeResponse,
  KeywordsSuspendResponse,
  KeywordsUpdateResponse,
} from '../types/keywords';

export class KeywordsService extends BaseService {
  protected readonly serviceName = 'keywords';

  get(params: KeywordsGetParams) {
    return this.call<KeywordsGetResult>('get', params);
  }

  add(params: KeywordsAddParams) {
    return this.call<KeywordsAddResponse>('add', params);
  }

  update(params: KeywordsUpdateParams) {
    return this.call<KeywordsUpdateResponse>('update', params);
  }

  delete(params: KeywordsDeleteParams) {
    return this.call<KeywordsDeleteResponse>('delete', params);
  }

  suspend(params: KeywordsSuspendParams) {
    return this.call<KeywordsSuspendResponse>('suspend', params);
  }

  resume(params: KeywordsResumeParams) {
    return this.call<KeywordsResumeResponse>('resume', params);
  }
}

