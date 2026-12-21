import * as Types from '../../../../../lib/__generated/graphql.types';

import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { customFetcher } from '@src/lib/fetchConfig';
export type NavItemChildFieldsFragment = { __typename: 'NavItem', label?: string | null, externalUrl?: string | null, openInNewTab?: boolean | null, style?: string | null, sys: { __typename?: 'Sys', id: string }, page?: { __typename?: 'Page', slug?: string | null, pageName?: string | null } | null };

export type NavItemFieldsFragment = { __typename: 'NavItem', label?: string | null, externalUrl?: string | null, openInNewTab?: boolean | null, style?: string | null, sys: { __typename?: 'Sys', id: string }, page?: { __typename?: 'Page', slug?: string | null, pageName?: string | null } | null, childrenCollection?: { __typename?: 'NavItemChildrenCollection', items: Array<(
      { __typename?: 'NavItem' }
      & NavItemChildFieldsFragment
    ) | null> } | null };

export type NavigationFieldsFragment = { __typename?: 'NavigationCollection', items: Array<{ __typename: 'Navigation', internalName?: string | null, sys: { __typename?: 'Sys', id: string }, itemsCollection?: { __typename?: 'NavigationItemsCollection', items: Array<(
        { __typename?: 'NavItem' }
        & NavItemFieldsFragment
      ) | null> } | null } | null> };

export type CtfNavigationQueryVariables = Types.Exact<{
  locale?: Types.InputMaybe<Types.Scalars['String']['input']>;
  preview?: Types.InputMaybe<Types.Scalars['Boolean']['input']>;
}>;


export type CtfNavigationQuery = { __typename?: 'Query', navigationCollection?: (
    { __typename?: 'NavigationCollection' }
    & NavigationFieldsFragment
  ) | null };


export const NavItemChildFieldsFragmentDoc = `
    fragment NavItemChildFields on NavItem {
  __typename
  sys {
    id
  }
  label
  externalUrl
  openInNewTab
  style
  page {
    slug
    pageName
  }
}
    `;
export const NavItemFieldsFragmentDoc = `
    fragment NavItemFields on NavItem {
  __typename
  sys {
    id
  }
  label
  externalUrl
  openInNewTab
  style
  page {
    slug
    pageName
  }
  childrenCollection(limit: 20) {
    items {
      ...NavItemChildFields
    }
  }
}
    `;
export const NavigationFieldsFragmentDoc = `
    fragment NavigationFields on NavigationCollection {
  items {
    __typename
    sys {
      id
    }
    internalName
    itemsCollection(limit: 20) {
      items {
        ...NavItemFields
      }
    }
  }
}
    `;
export const CtfNavigationDocument = `
    query CtfNavigation($locale: String, $preview: Boolean) @contentSourceMaps {
  navigationCollection(locale: $locale, preview: $preview, limit: 1) {
    ...NavigationFields
  }
}
    ${NavigationFieldsFragmentDoc}
${NavItemFieldsFragmentDoc}
${NavItemChildFieldsFragmentDoc}`;

export const useCtfNavigationQuery = <
      TData = CtfNavigationQuery,
      TError = unknown
    >(
      variables?: CtfNavigationQueryVariables,
      options?: UseQueryOptions<CtfNavigationQuery, TError, TData>
    ) => {
    
    return useQuery<CtfNavigationQuery, TError, TData>(
      variables === undefined ? ['CtfNavigation'] : ['CtfNavigation', variables],
      customFetcher<CtfNavigationQuery, CtfNavigationQueryVariables>(CtfNavigationDocument, variables),
      options
    )};

useCtfNavigationQuery.getKey = (variables?: CtfNavigationQueryVariables) => variables === undefined ? ['CtfNavigation'] : ['CtfNavigation', variables];


useCtfNavigationQuery.fetcher = (variables?: CtfNavigationQueryVariables, options?: RequestInit['headers']) => customFetcher<CtfNavigationQuery, CtfNavigationQueryVariables>(CtfNavigationDocument, variables, options);
