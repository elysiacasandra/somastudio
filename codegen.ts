import { CodegenConfig } from '@graphql-codegen/cli';

import { fetchConfig } from './src/lib/fetchConfig';

/**
 * INTERVIEW: Data layer — colocated .graphql → typed React Query hooks (useCtfXxxQuery, .fetcher, .getKey).
 * Same fetcher for SSR prefetch and client hooks = one source of truth. Schema introspected from Contentful CDA.
 */
export const config: CodegenConfig = {
  overwrite: true,
  ignoreNoDocuments: true,
  schema: [
    {
      [fetchConfig.endpoint]: fetchConfig.params,
    },
  ],
  generates: {
    './src/lib/__generated/graphql.schema.json': {
      plugins: ['introspection'],
    },
    './src/lib/__generated/graphql.schema.graphql': {
      plugins: ['schema-ast'],
    },
    './src/lib/__generated/graphql.types.ts': {
      plugins: ['typescript', 'typescript-operations'],
      documents: [
        './src/components/features/ctf-components/ctf-page/**/*.graphql',
        './src/components/features/ctf-components/ctf-navigation/**/*.graphql',
        './src/components/features/page-link/**/*.graphql',
        './src/components/features/ctf-components/ctf-asset/**/*.graphql',
        './src/components/features/ctf-components/ctf-richtext/**/*.graphql',
        './src/lib/shared-fragments/ctf-componentMap.graphql',
      ],
    },
    './src/': {
      documents: [
        './src/components/features/ctf-components/ctf-page/**/*.graphql',
        './src/components/features/ctf-components/ctf-navigation/**/*.graphql',
        './src/components/features/page-link/**/*.graphql',
        './src/components/features/ctf-components/ctf-asset/**/*.graphql',
        './src/components/features/ctf-components/ctf-richtext/**/*.graphql',
        './src/lib/shared-fragments/ctf-componentMap.graphql',
      ],
      preset: 'near-operation-file',
      presetConfig: {
        extension: '.generated.ts',
        baseTypesPath: 'lib/__generated/graphql.types.ts',
        folder: '__generated',
      },
      plugins: [
        'typescript-operations',
        'typescript-react-query',
      ],
      config: {
        exposeQueryKeys: true,
        exposeFetcher: true,
        rawRequest: false,
        inlineFragmentTypes: 'combine',
        skipTypename: false,
        exportFragmentSpreadSubTypes: true,
        dedupeFragments: true,
        preResolveTypes: true,
        withHooks: true,
        fetcher: '@src/lib/fetchConfig#customFetcher',
      },
    },
  },
};

export default config;
