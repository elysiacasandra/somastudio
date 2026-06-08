import { Box } from '@mui/material';
import React, { useMemo } from 'react';

import { useContentfulContext } from '@src/contentful-context';
import { componentGqlMap, componentMap } from '@src/mappings';

let previousComponent: string | null = null;
interface Props {
  componentProps: {
    sys: { id: string };
    __typename: string;
    [k: string]: any;
  };

  /**
   * forces to do a graqhql request to get its content, instead
   * of expecting content is provided trough `props.componentProps`:
   */
  forceGql?: boolean;

  className?: string;
  inline?: boolean;
}

/**
 * INTERVIEW: Architectural hinge — dual data path for CMS components.
 * 1. ISR/SSG prefetched full fragment → render presentational component (componentMap) — no extra fetch.
 * 2. Only __typename + sys.id → lazy GQL fetch (componentGqlMap) — smaller page query, extra round-trip.
 * shouldForceGql detects which path based on props shape (>3 keys = data already present).
 */
export const ComponentResolver = (props: Props) => {
  const { componentProps, inline = false } = props;
  const { previewActive } = useContentfulContext();

  const { locale } = useContentfulContext();

  const ComponentGql = componentGqlMap[componentProps.__typename];

  const shouldForceGql = useMemo(() => {
    if (props.forceGql === true) {
      return true;
    }

    if (!ComponentGql) {
      return false;
    }

    if (Object.keys(componentProps).length > 3) {
      // We expect components with no fragments set up to only contain 2 object
      // props. If there are more, it means we are providing fragments manually
      return false;
    }

    if (componentProps.__typename === undefined || componentProps.sys === undefined) {
      // We expect exactly these keys to be present in the returned props if the
      // fragment was not specified for this component
      return false;
    }

    return true;
  }, [ComponentGql, componentProps, props.forceGql]);

  const Component = !shouldForceGql && componentMap[componentProps.__typename];

  const previousComponentProp = previousComponent;

  previousComponent = componentProps.__typename;

  if (!Component && !ComponentGql) {
    return null;
  }

  return (
    <Box
      position="relative"
      component={inline ? 'span' : 'div'}
      className={componentProps.__typename}
    >
      {Component ? (
        <Component
          {...componentProps}
          locale={locale}
          className={props.className}
          previousComponent={previousComponentProp}
        />
      ) : (
        <ComponentGql
          id={componentProps.sys.id}
          __typename={componentProps.__typename}
          className={props.className}
          preview={previewActive}
          locale={locale}
          previousComponent={previousComponentProp}
        />
      )}
    </Box>
  );
};
