import {
  NavItemChildFieldsFragment,
  NavItemFieldsFragment,
} from './__generated/ctf-navigation.generated';

export type NavItemLike = NavItemFieldsFragment | NavItemChildFieldsFragment;

export const getNavItemLabel = (item: NavItemLike) => item.label ?? item.page?.pageName ?? '';

export const getNavItemHref = (item: NavItemLike) => {
  if (item.externalUrl) {
    return item.externalUrl;
  }

  if (item.page?.slug) {
    return item.page.slug === 'home' ? '/' : `/${item.page.slug}`;
  }

  return '#';
};

/** @deprecated Use getNavItemLabel */
export const getLinkDisplayText = getNavItemLabel;

/** @deprecated Use getNavItemHref */
export const getLinkHrefPrefix = getNavItemHref;
