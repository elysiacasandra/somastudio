import * as Types from '../../__generated/graphql.types';

export type ComponentReferenceFields_ClinikoEmbed_Fragment = { __typename: 'ClinikoEmbed', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_CtaSection_Fragment = { __typename: 'CtaSection', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_FaqItem_Fragment = { __typename: 'FaqItem', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_FaqSection_Fragment = { __typename: 'FaqSection', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_FeatureItem_Fragment = { __typename: 'FeatureItem', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_FeatureSection_Fragment = { __typename: 'FeatureSection', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_HeroSection_Fragment = { __typename: 'HeroSection', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_InstagramSection_Fragment = { __typename: 'InstagramSection', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_NavItem_Fragment = { __typename: 'NavItem', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_Navigation_Fragment = { __typename: 'Navigation', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_Page_Fragment = { __typename: 'Page', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_Product_Fragment = { __typename: 'Product', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_RichTextSection_Fragment = { __typename: 'RichTextSection', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_SeoMetadata_Fragment = { __typename: 'SeoMetadata', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_SiteSettings_Fragment = { __typename: 'SiteSettings', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_TeamMember_Fragment = { __typename: 'TeamMember', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_TeamSection_Fragment = { __typename: 'TeamSection', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_Testimonial_Fragment = { __typename: 'Testimonial', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFields_TestimonialsSection_Fragment = { __typename: 'TestimonialsSection', sys: { __typename?: 'Sys', id: string } };

export type ComponentReferenceFieldsFragment =
  | ComponentReferenceFields_ClinikoEmbed_Fragment
  | ComponentReferenceFields_CtaSection_Fragment
  | ComponentReferenceFields_FaqItem_Fragment
  | ComponentReferenceFields_FaqSection_Fragment
  | ComponentReferenceFields_FeatureItem_Fragment
  | ComponentReferenceFields_FeatureSection_Fragment
  | ComponentReferenceFields_HeroSection_Fragment
  | ComponentReferenceFields_InstagramSection_Fragment
  | ComponentReferenceFields_NavItem_Fragment
  | ComponentReferenceFields_Navigation_Fragment
  | ComponentReferenceFields_Page_Fragment
  | ComponentReferenceFields_Product_Fragment
  | ComponentReferenceFields_RichTextSection_Fragment
  | ComponentReferenceFields_SeoMetadata_Fragment
  | ComponentReferenceFields_SiteSettings_Fragment
  | ComponentReferenceFields_TeamMember_Fragment
  | ComponentReferenceFields_TeamSection_Fragment
  | ComponentReferenceFields_Testimonial_Fragment
  | ComponentReferenceFields_TestimonialsSection_Fragment
;


export const ComponentReferenceFieldsFragmentDoc = `
    fragment ComponentReferenceFields on Entry {
  __typename
  sys {
    id
  }
}
    `;