import { encodeGraphQLResponse } from '@contentful/content-source-maps';

/**
 * INTERVIEW: Security trade-off — tokens are available client-side (via next.config.js env).
 * CDA/CPA tokens are read-only; acceptable for public CMS content but not for secrets.
 * Tighter approach: fetch only in getServerSideProps / API routes with server-only env vars.
 */
export const fetchConfig = {
  endpoint: `https://graphql.contentful.com/content/v1/spaces/${String(
    process.env.CONTENTFUL_SPACE_ID,
  )}`,
  params: {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.CONTENTFUL_ACCESS_TOKEN}`,
    },
  },
  previewParams: {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN}`,
    },
  },
};

export function customFetcher<TData, TVariables extends { preview?: boolean | null }>(
  query: string,
  variables?: TVariables,
  options?: RequestInit['headers'],
) {
  return async (): Promise<TData> => {
    const res = await fetch(fetchConfig.endpoint as string, {
      method: 'POST',
      ...options,
      // INTERVIEW: Preview vs delivery API — same fetcher, different token. Driven by ?preview=true.
      ...(variables?.preview ? fetchConfig.previewParams : fetchConfig.params),
      body: JSON.stringify({ query, variables }),
    });

    const json = await res.json();

    if (json.errors) {
      const { message } = json.errors[0];

      throw new Error(message);
    }

    if (variables?.preview) {
      try {
        const encoded = encodeGraphQLResponse(json) as { data: TData };
        return encoded.data ?? json.data;
      } catch {
        return json.data;
      }
    }

    return json.data;
  };
}
