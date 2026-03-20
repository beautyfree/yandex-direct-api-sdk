import type { ApiResponse } from '../http';
import type { LimitOffset } from '../types/common';

export interface PaginateOptions {
  /** Page size (default: 10000, the API maximum) */
  limit?: number;
}

interface GetParams {
  Page?: LimitOffset;
  [key: string]: unknown;
}

interface PaginatedResult {
  LimitedBy?: number;
}

/**
 * Auto-paginate through a get method.
 *
 * @example
 * ```ts
 * for await (const page of paginate(
 *   (params) => client.campaigns.get(params),
 *   { SelectionCriteria: {}, FieldNames: ['Id', 'Name'] }
 * )) {
 *   console.log(page.result.Campaigns);
 * }
 * ```
 */
export async function* paginate<TParams extends GetParams, TResult extends PaginatedResult>(
  method: (params: TParams) => Promise<ApiResponse<TResult>>,
  params: TParams,
  options?: PaginateOptions,
): AsyncGenerator<ApiResponse<TResult>> {
  const limit = options?.limit ?? 10_000;
  let offset = params.Page?.Offset ?? 0;

  while (true) {
    const currentParams = {
      ...params,
      Page: { Limit: limit, Offset: offset },
    };

    const response = await method(currentParams);
    yield response;

    if (response.result.LimitedBy == null) {
      break;
    }

    offset = response.result.LimitedBy;
  }
}
