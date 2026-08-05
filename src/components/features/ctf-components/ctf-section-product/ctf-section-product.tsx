import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Box, Container, Typography } from '@mui/material';

import { CtfAsset } from '@src/components/features/ctf-components/ctf-asset/ctf-asset';
import { PageProductSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { CtfRichtext } from '@src/components/features/ctf-components/ctf-richtext/ctf-richtext';
import { GiftUpCheckout } from '@src/components/features/giftup-checkout/giftup-checkout';
import { Link } from '@src/components/shared/link';
import LayoutContext, { defaultLayout } from '@src/layout-context';

/** Product section uses Gift Up! when purchaseUrl is an on-page #purchase anchor. */
const usesGiftUpCheckout = (purchaseUrl?: string | null) =>
  Boolean(purchaseUrl && /#purchase\b/i.test(purchaseUrl));

export const CtfSectionProduct = (props: PageProductSectionFieldsFragment) => {
  const {
    name,
    shortDescription,
    description,
    price,
    currency,
    image,
    purchaseUrl,
    isActive,
    sys: { id },
  } = props;
  const inspectorMode = useContentfulInspectorMode({ entryId: id });

  if (isActive === false) {
    return null;
  }

  const giftUpCheckout = usesGiftUpCheckout(purchaseUrl);
  const formattedPrice =
    !giftUpCheckout && price != null && currency ? `${currency} ${price.toLocaleString()}` : null;

  return (
    <Box component="section" sx={{ py: 8, px: 3 }}>
      <Container maxWidth="md">
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
          <Box sx={{ flex: 1 }}>
            {name && (
              <Typography variant="h2" component="h2" {...inspectorMode({ fieldId: 'name' })}>
                {name}
              </Typography>
            )}
            {shortDescription && (
              <Typography
                variant="subtitle1"
                sx={{ mt: 2 }}
                {...inspectorMode({ fieldId: 'shortDescription' })}
              >
                {shortDescription}
              </Typography>
            )}
            {formattedPrice && (
              <Typography variant="h5" sx={{ mt: 2 }} {...inspectorMode({ fieldId: 'price' })}>
                {formattedPrice}
              </Typography>
            )}
            {description?.json && (
              <LayoutContext.Provider value={{ ...defaultLayout, parent: 'product-description' }}>
                <Box sx={{ mt: 3 }} {...inspectorMode({ fieldId: 'description' })}>
                  <CtfRichtext json={description.json} />
                </Box>
              </LayoutContext.Provider>
            )}
            {!giftUpCheckout && purchaseUrl && (
              <Box sx={{ mt: 4 }}>
                <Link href={purchaseUrl} isButton variant="contained">
                  Purchase
                </Link>
              </Box>
            )}
          </Box>
          {image && (
            <Box sx={{ flex: 1 }} {...inspectorMode({ fieldId: 'image' })}>
              <CtfAsset {...image} showDescription={false} />
            </Box>
          )}
        </Box>

        {giftUpCheckout && (
          <Box sx={{ mt: { xs: 5, md: 7 } }} {...inspectorMode({ fieldId: 'purchaseUrl' })}>
            <GiftUpCheckout />
          </Box>
        )}
      </Container>
    </Box>
  );
};
