import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';

import { NavigationFieldsFragment } from './__generated/ctf-navigation.generated';
import { getLinkDisplayText, getLinkHrefPrefix } from './utils';

import { Link } from '@src/components/shared/link';
import { HEADER_HEIGHT, HEADER_HEIGHT_MD, somaColors } from '@src/theme';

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
    minHeight: HEADER_HEIGHT_MD,
    marginRight: theme.spacing(6),
    position: 'relative',

    [theme.breakpoints.up('md')]: {
      minHeight: HEADER_HEIGHT,
    },

    [theme.breakpoints.up('lg')]: {
      marginRight: theme.spacing(8),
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

export const CtfNavigation = (props: NavigationFieldsFragment) => {
  const classes = useStyles();
  const inspectorMode = useContentfulInspectorMode();

  const navigationContent = props.items[0];

  const renderNavigationLinks = (menuGroup, listClassName) => {
    return menuGroup?.items?.map(menuItem => {
      const href = getLinkHrefPrefix(menuItem);
      const linkText = getLinkDisplayText(menuItem);

      return (
        <li
          key={menuItem.sys.id}
          className={listClassName}
          {...inspectorMode({
            entryId: menuItem.sys.id,
            fieldId: 'pageName',
          })}
        >
          <Link href={href}>{linkText}</Link>
        </li>
      );
    });
  };

  return (
    <>
      {navigationContent?.menuItemsCollection?.items.length && (
        <nav role="navigation">
          <ul className={classes.menu}>
            {navigationContent.menuItemsCollection.items.map(
              menuItem =>
                menuItem && (
                  <li
                    key={menuItem.sys.id}
                    className={classes.menuItem}
                    {...inspectorMode({
                      entryId: menuItem.sys.id,
                      fieldId: 'groupName',
                    })}
                  >
                    {!menuItem.link ? (
                      menuItem.groupName
                    ) : (
                      <Link href={`/${menuItem.link.slug}`}>{menuItem.groupName}</Link>
                    )}
                    {!menuItem.link && menuItem.children && (
                      <ul className={classes.submenu}>
                        {renderNavigationLinks(menuItem.children, classes.submenuItem)}
                      </ul>
                    )}
                  </li>
                ),
            )}
          </ul>
        </nav>
      )}
    </>
  );
};
