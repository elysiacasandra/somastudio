import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';

import {
  NavigationFieldsFragment,
  NavItemChildFieldsFragment,
} from './__generated/ctf-navigation.generated';
import { getNavItemHref, getNavItemLabel } from './utils';

import { Link } from '@src/components/shared/link';
import { somaColors } from '@src/theme';

const useStyles = makeStyles((theme: Theme) => ({
  menu: {
    alignItems: 'center',
    display: 'flex',
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  menuItem: {
    alignItems: 'center',
    cursor: 'default',
    display: 'inline-flex',
    fontSize: '1.2rem',
    fontWeight: 400,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: somaColors.inkMuted,
    marginRight: theme.spacing(6),
    position: 'relative',

    [theme.breakpoints.up('lg')]: {
      marginRight: theme.spacing(8),
    },

    '&:last-child': {
      marginRight: 0,
    },

    '& a': {
      color: 'inherit',
      cursor: 'pointer',
      display: 'inline-block',
      transition: 'color 0.25s ease',
    },

    '&:hover, &:focus, &:focus-within': {
      color: somaColors.ink,
      '& > a': {
        color: somaColors.ink,
      },
      '& $submenu': {
        opacity: 1,
        pointerEvents: 'all',
        transform: 'translateY(0)',
      },
    },
  },
  submenu: {
    backgroundColor: somaColors.cream,
    boxShadow: 'none',
    border: `1px solid ${somaColors.line}`,
    borderRadius: 0,
    left: theme.spacing(10 * -1),
    listStyle: 'none',
    opacity: 0,
    padding: theme.spacing(4, 8),
    pointerEvents: 'none',
    position: 'absolute',
    top: '100%',
    transform: 'translateY(0.5rem)',
    transition: 'opacity 0.25s ease, transform 0.25s ease',
  },
  submenuItem: {
    fontSize: '1.2rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    '&:hover, &:focus, &:focus-within': {
      '& > a': {
        color: somaColors.ink,
      },
    },
  },
}));

const renderNavLink = (
  item: NavItemChildFieldsFragment,
  listClassName: string,
  inspectorMode: ReturnType<typeof useContentfulInspectorMode>,
) => {
  const href = getNavItemHref(item);
  const label = getNavItemLabel(item);
  const isButton = item.style === 'button';

  return (
    <li
      key={item.sys.id}
      className={listClassName}
      {...inspectorMode({
        entryId: item.sys.id,
        fieldId: 'label',
      })}
    >
      <Link
        href={href}
        target={item.openInNewTab ? '_blank' : undefined}
        isButton={isButton}
        variant={isButton ? 'contained' : undefined}
      >
        {label}
      </Link>
    </li>
  );
};

export const CtfNavigation = (props: NavigationFieldsFragment) => {
  const classes = useStyles();
  const inspectorMode = useContentfulInspectorMode();

  const navigationContent = props.items[0];
  const navItems = navigationContent?.itemsCollection?.items.filter(Boolean) ?? [];

  return (
    <>
      {navItems.length > 0 && (
        <nav role="navigation">
          <ul className={classes.menu}>
            {navItems.map(
              menuItem =>
                menuItem && (
                  <li
                    key={menuItem.sys.id}
                    className={classes.menuItem}
                    {...inspectorMode({
                      entryId: menuItem.sys.id,
                      fieldId: 'label',
                    })}
                  >
                    {(() => {
                      const children = menuItem.childrenCollection?.items.filter(Boolean) ?? [];
                      const href = getNavItemHref(menuItem);
                      const label = getNavItemLabel(menuItem);
                      const isButton = menuItem.style === 'button';

                      if (children.length > 0) {
                        return (
                          <>
                            <span>{label}</span>
                            <ul className={classes.submenu}>
                              {children.map(child =>
                                renderNavLink(child!, classes.submenuItem, inspectorMode),
                              )}
                            </ul>
                          </>
                        );
                      }

                      return (
                        <Link
                          href={href}
                          target={menuItem.openInNewTab ? '_blank' : undefined}
                          isButton={isButton}
                          variant={isButton ? 'contained' : undefined}
                        >
                          {label}
                        </Link>
                      );
                    })()}
                  </li>
                ),
            )}
          </ul>
        </nav>
      )}
    </>
  );
};
