import { Drawer } from '@mui/material';
import { makeStyles } from '@mui/styles';

import {
  NavItemChildFieldsFragment,
  NavItemFieldsFragment,
  NavigationFieldsFragment,
} from '@src/components/features/ctf-components/ctf-navigation/__generated/ctf-navigation.generated';
import {
  getNavItemHref,
  getNavItemLabel,
} from '@src/components/features/ctf-components/ctf-navigation/utils';
import { Link } from '@src/components/shared/link';

const useStyles = makeStyles(theme => ({
  menu: {
    listStyle: 'none',
    margin: 0,
    padding: theme.spacing(4, 8),
  },
  menuItem: {
    cursor: 'default',
    display: 'block',
    fontSize: '2.1rem',
    lineHeight: '1.8',
    position: 'relative',

    a: {
      cursor: 'pointer',
    },
  },
  submenu: {
    borderLeft: '1px solid #eee',
    listStyle: 'none',
    padding: theme.spacing(0, 0, 0, 2),
  },
}));

interface MobileMenuPropsInterface extends NavigationFieldsFragment {
  isOpen?: boolean;
  onOpenChange: (isOpen: boolean) => any;
}

const renderMobileNavLink = (
  item: NavItemFieldsFragment | NavItemChildFieldsFragment,
  className: string,
) => {
  const href = getNavItemHref(item);
  const label = getNavItemLabel(item);
  const isButton = item.style === 'button';

  return (
    <li key={item.sys.id}>
      <Link
        href={href}
        className={className}
        target={item.openInNewTab ? '_blank' : undefined}
        isButton={isButton}
        variant={isButton ? 'contained' : undefined}
      >
        {label}
      </Link>
    </li>
  );
};

export const CtfMobileMenu = (props: MobileMenuPropsInterface) => {
  const classes = useStyles();

  const { isOpen, onOpenChange } = props;

  const onCloseClick = (_e, reason) => {
    if (reason === 'backdropClick') {
      onOpenChange(false);
    }
  };

  const mobileMenuContent = props.items[0];
  const navItems = mobileMenuContent?.itemsCollection?.items.filter(Boolean) ?? [];

  return (
    <Drawer
      open={isOpen}
      anchor="right"
      onClose={onCloseClick}
      role="dialog"
      id="mobile-menu"
      aria-modal={true}
    >
      {navItems.length > 0 && (
        <nav role="navigation">
          <ul className={classes.menu}>
            {navItems.map(
              menuItem =>
                menuItem && (
                  <li key={menuItem.sys.id} className={classes.menuItem}>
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
                              {children.map(child => renderMobileNavLink(child!, classes.menuItem))}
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
    </Drawer>
  );
};
