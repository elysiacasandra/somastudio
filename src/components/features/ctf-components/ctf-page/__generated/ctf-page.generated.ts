import * as Types from '../../../../../lib/__generated/graphql.types';

import { AssetFieldsFragment } from '../../ctf-asset/__generated/ctf-asset.generated';
import { AssetFieldsFragmentDoc } from '../../ctf-asset/__generated/ctf-asset.generated';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { customFetcher } from '@src/lib/fetchConfig';
export type SeoMetadataFieldsFragment = { __typename: 'SeoMetadata', title?: string | null, description?: string | null, noIndex?: boolean | null, noFollow?: boolean | null, canonicalUrl?: string | null, sys: { __typename?: 'Sys', id: string }, image?: (
    { __typename?: 'Asset' }
    & AssetFieldsFragment
  ) | null };

export type HeroSectionFieldsFragment = { __typename: 'HeroSection', internalName?: string | null, eyebrow?: string | null, headline?: string | null, subheadline?: string | null, ctaLabel?: string | null, ctaUrl?: string | null, secondaryCtaLabel?: string | null, secondaryCtaUrl?: string | null, textAlignment?: string | null, sys: { __typename?: 'Sys', id: string }, backgroundImage?: (
    { __typename?: 'Asset' }
    & AssetFieldsFragment
  ) | null };

export type RichTextSectionFieldsFragment = { __typename: 'RichTextSection', internalName?: string | null, headline?: string | null, sys: { __typename?: 'Sys', id: string }, richTextBody?: { __typename?: 'RichTextSectionBody', json: any } | null };

export type CtaSectionFieldsFragment = { __typename: 'CtaSection', internalName?: string | null, headline?: string | null, primaryCtaLabel?: string | null, primaryCtaUrl?: string | null, secondaryCtaLabel?: string | null, secondaryCtaUrl?: string | null, variant?: string | null, ctaBody?: string | null, sys: { __typename?: 'Sys', id: string } };

export type FaqItemFieldsFragment = { __typename: 'FaqItem', question?: string | null, sys: { __typename?: 'Sys', id: string }, answer?: { __typename?: 'FaqItemAnswer', json: any } | null };

export type FaqSectionFieldsFragment = { __typename: 'FaqSection', internalName?: string | null, headline?: string | null, intro?: string | null, sys: { __typename?: 'Sys', id: string }, itemsCollection?: { __typename?: 'FaqSectionItemsCollection', items: Array<(
      { __typename?: 'FaqItem' }
      & FaqItemFieldsFragment
    ) | null> } | null };

export type ClinikoEmbedFieldsFragment = { __typename: 'ClinikoEmbed', internalName?: string | null, title?: string | null, embedUrl?: string | null, embedId?: string | null, initialHeight?: number | null, introText?: string | null, sys: { __typename?: 'Sys', id: string } };

export type TestimonialFieldsFragment = { __typename: 'Testimonial', authorName?: string | null, quote?: string | null, rating?: number | null, source?: string | null, googleReviewUrl?: string | null, sys: { __typename?: 'Sys', id: string } };

export type TestimonialsSectionFieldsFragment = { __typename: 'TestimonialsSection', internalName?: string | null, headline?: string | null, subheadline?: string | null, googlePlaceId?: string | null, googleReviewsUrl?: string | null, showGoogleWidget?: boolean | null, maxReviews?: number | null, sys: { __typename?: 'Sys', id: string }, testimonialsCollection?: { __typename?: 'TestimonialsSectionTestimonialsCollection', items: Array<(
      { __typename?: 'Testimonial' }
      & TestimonialFieldsFragment
    ) | null> } | null };

export type PageProductSectionFieldsFragment = { __typename: 'Product', internalName?: string | null, name?: string | null, slug?: string | null, shortDescription?: string | null, price?: number | null, currency?: string | null, purchaseUrl?: string | null, isActive?: boolean | null, sys: { __typename?: 'Sys', id: string }, description?: { __typename?: 'ProductDescription', json: any } | null, image?: (
    { __typename?: 'Asset' }
    & AssetFieldsFragment
  ) | null };

export type TeamMemberFieldsFragment = { __typename: 'TeamMember', name?: string | null, role?: string | null, description?: string | null, sys: { __typename?: 'Sys', id: string }, headshot?: (
    { __typename?: 'Asset' }
    & AssetFieldsFragment
  ) | null };

export type TeamSectionFieldsFragment = { __typename: 'TeamSection', internalName?: string | null, headline?: string | null, intro?: string | null, sys: { __typename?: 'Sys', id: string }, membersCollection?: { __typename?: 'TeamSectionMembersCollection', items: Array<(
      { __typename?: 'TeamMember' }
      & TeamMemberFieldsFragment
    ) | null> } | null };

export type InstagramSectionFieldsFragment = { __typename: 'InstagramSection', internalName?: string | null, headline?: string | null, intro?: string | null, profileUrl?: string | null, profileCtaLabel?: string | null, postUrls?: Array<string | null> | null, sys: { __typename?: 'Sys', id: string } };

export type FeatureItemFieldsFragment = { __typename: 'FeatureItem', name?: string | null, category?: string | null, description?: string | null, sys: { __typename?: 'Sys', id: string }, image?: (
    { __typename?: 'Asset' }
    & AssetFieldsFragment
  ) | null };

export type FeatureSectionFieldsFragment = { __typename: 'FeatureSection', internalName?: string | null, headline?: string | null, intro?: string | null, highlight?: string | null, footnote?: string | null, sys: { __typename?: 'Sys', id: string }, itemsCollection?: { __typename?: 'FeatureSectionItemsCollection', items: Array<(
      { __typename?: 'FeatureItem' }
      & FeatureItemFieldsFragment
    ) | null> } | null };

export type CtfPageFieldsFragment = { __typename: 'Page', pageName?: string | null, slug?: string | null, sys: { __typename?: 'Sys', id: string }, seo?: (
    { __typename?: 'SeoMetadata' }
    & SeoMetadataFieldsFragment
  ) | null, sectionsCollection?: { __typename?: 'PageSectionsCollection', items: Array<
      | (
        { __typename?: 'ClinikoEmbed' }
        & ClinikoEmbedFieldsFragment
      )
      | (
        { __typename?: 'CtaSection' }
        & CtaSectionFieldsFragment
      )
      | (
        { __typename?: 'FaqSection' }
        & FaqSectionFieldsFragment
      )
      | (
        { __typename?: 'FeatureSection' }
        & FeatureSectionFieldsFragment
      )
      | (
        { __typename?: 'HeroSection' }
        & HeroSectionFieldsFragment
      )
      | (
        { __typename?: 'InstagramSection' }
        & InstagramSectionFieldsFragment
      )
      | (
        { __typename?: 'Product' }
        & PageProductSectionFieldsFragment
      )
      | (
        { __typename?: 'RichTextSection' }
        & RichTextSectionFieldsFragment
      )
      | (
        { __typename?: 'TeamSection' }
        & TeamSectionFieldsFragment
      )
      | (
        { __typename?: 'TestimonialsSection' }
        & TestimonialsSectionFieldsFragment
      )
     | null> } | null };

export type CtfPageQueryVariables = Types.Exact<{
  slug: Types.Scalars['String']['input'];
  locale?: Types.InputMaybe<Types.Scalars['String']['input']>;
  preview?: Types.InputMaybe<Types.Scalars['Boolean']['input']>;
}>;


export type CtfPageQuery = { __typename?: 'Query', pageCollection?: { __typename?: 'PageCollection', items: Array<(
      { __typename?: 'Page' }
      & CtfPageFieldsFragment
    ) | null> } | null };


export const SeoMetadataFieldsFragmentDoc = `
    fragment SeoMetadataFields on SeoMetadata {
  __typename
  sys {
    id
  }
  title
  description
  image {
    ...AssetFields
  }
  noIndex
  noFollow
  canonicalUrl
}
    `;
export const HeroSectionFieldsFragmentDoc = `
    fragment HeroSectionFields on HeroSection {
  __typename
  sys {
    id
  }
  internalName
  eyebrow
  headline
  subheadline
  backgroundImage {
    ...AssetFields
  }
  ctaLabel
  ctaUrl
  secondaryCtaLabel
  secondaryCtaUrl
  textAlignment
}
    `;
export const RichTextSectionFieldsFragmentDoc = `
    fragment RichTextSectionFields on RichTextSection {
  __typename
  sys {
    id
  }
  internalName
  headline
  richTextBody: body {
    json
  }
}
    `;
export const CtaSectionFieldsFragmentDoc = `
    fragment CtaSectionFields on CtaSection {
  __typename
  sys {
    id
  }
  internalName
  headline
  ctaBody: body
  primaryCtaLabel
  primaryCtaUrl
  secondaryCtaLabel
  secondaryCtaUrl
  variant
}
    `;
export const FaqItemFieldsFragmentDoc = `
    fragment FaqItemFields on FaqItem {
  __typename
  sys {
    id
  }
  question
  answer {
    json
  }
}
    `;
export const FaqSectionFieldsFragmentDoc = `
    fragment FaqSectionFields on FaqSection {
  __typename
  sys {
    id
  }
  internalName
  headline
  intro
  itemsCollection(limit: 50) {
    items {
      ...FaqItemFields
    }
  }
}
    `;
export const ClinikoEmbedFieldsFragmentDoc = `
    fragment ClinikoEmbedFields on ClinikoEmbed {
  __typename
  sys {
    id
  }
  internalName
  title
  embedUrl
  embedId
  initialHeight
  introText
}
    `;
export const TestimonialFieldsFragmentDoc = `
    fragment TestimonialFields on Testimonial {
  __typename
  sys {
    id
  }
  authorName
  quote
  rating
  source
  googleReviewUrl
}
    `;
export const TestimonialsSectionFieldsFragmentDoc = `
    fragment TestimonialsSectionFields on TestimonialsSection {
  __typename
  sys {
    id
  }
  internalName
  headline
  subheadline
  googlePlaceId
  googleReviewsUrl
  showGoogleWidget
  maxReviews
  testimonialsCollection(limit: 20) {
    items {
      ...TestimonialFields
    }
  }
}
    `;
export const PageProductSectionFieldsFragmentDoc = `
    fragment PageProductSectionFields on Product {
  __typename
  sys {
    id
  }
  internalName
  name
  slug
  shortDescription
  description {
    json
  }
  price
  currency
  image {
    ...AssetFields
  }
  purchaseUrl
  isActive
}
    `;
export const TeamMemberFieldsFragmentDoc = `
    fragment TeamMemberFields on TeamMember {
  __typename
  sys {
    id
  }
  name
  role
  description
  headshot {
    ...AssetFields
  }
}
    `;
export const TeamSectionFieldsFragmentDoc = `
    fragment TeamSectionFields on TeamSection {
  __typename
  sys {
    id
  }
  internalName
  headline
  intro
  membersCollection(limit: 12) {
    items {
      ...TeamMemberFields
    }
  }
}
    `;
export const InstagramSectionFieldsFragmentDoc = `
    fragment InstagramSectionFields on InstagramSection {
  __typename
  sys {
    id
  }
  internalName
  headline
  intro
  profileUrl
  profileCtaLabel
  postUrls
}
    `;
export const FeatureItemFieldsFragmentDoc = `
    fragment FeatureItemFields on FeatureItem {
  __typename
  sys {
    id
  }
  name
  category
  description
  image {
    ...AssetFields
  }
}
    `;
export const FeatureSectionFieldsFragmentDoc = `
    fragment FeatureSectionFields on FeatureSection {
  __typename
  sys {
    id
  }
  internalName
  headline
  intro
  highlight
  footnote
  itemsCollection(limit: 9) {
    items {
      ...FeatureItemFields
    }
  }
}
    `;
export const CtfPageFieldsFragmentDoc = `
    fragment CtfPageFields on Page {
  __typename
  sys {
    id
  }
  pageName
  slug
  seo {
    ...SeoMetadataFields
  }
  sectionsCollection(limit: 20) {
    items {
      ... on HeroSection {
        ...HeroSectionFields
      }
      ... on RichTextSection {
        ...RichTextSectionFields
      }
      ... on CtaSection {
        ...CtaSectionFields
      }
      ... on FaqSection {
        ...FaqSectionFields
      }
      ... on ClinikoEmbed {
        ...ClinikoEmbedFields
      }
      ... on TestimonialsSection {
        ...TestimonialsSectionFields
      }
      ... on Product {
        ...PageProductSectionFields
      }
      ... on TeamSection {
        ...TeamSectionFields
      }
      ... on InstagramSection {
        ...InstagramSectionFields
      }
      ... on FeatureSection {
        ...FeatureSectionFields
      }
    }
  }
}
    `;
export const CtfPageDocument = `
    query CtfPage($slug: String!, $locale: String, $preview: Boolean) @contentSourceMaps {
  pageCollection(
    where: {slug: $slug}
    locale: $locale
    preview: $preview
    limit: 1
  ) {
    items {
      ...CtfPageFields
    }
  }
}
    ${CtfPageFieldsFragmentDoc}
${SeoMetadataFieldsFragmentDoc}
${AssetFieldsFragmentDoc}
${HeroSectionFieldsFragmentDoc}
${RichTextSectionFieldsFragmentDoc}
${CtaSectionFieldsFragmentDoc}
${FaqSectionFieldsFragmentDoc}
${FaqItemFieldsFragmentDoc}
${ClinikoEmbedFieldsFragmentDoc}
${TestimonialsSectionFieldsFragmentDoc}
${TestimonialFieldsFragmentDoc}
${PageProductSectionFieldsFragmentDoc}
${TeamSectionFieldsFragmentDoc}
${TeamMemberFieldsFragmentDoc}
${InstagramSectionFieldsFragmentDoc}
${FeatureSectionFieldsFragmentDoc}
${FeatureItemFieldsFragmentDoc}`;

export const useCtfPageQuery = <
      TData = CtfPageQuery,
      TError = unknown
    >(
      variables: CtfPageQueryVariables,
      options?: UseQueryOptions<CtfPageQuery, TError, TData>
    ) => {
    
    return useQuery<CtfPageQuery, TError, TData>(
      ['CtfPage', variables],
      customFetcher<CtfPageQuery, CtfPageQueryVariables>(CtfPageDocument, variables),
      options
    )};

useCtfPageQuery.getKey = (variables: CtfPageQueryVariables) => ['CtfPage', variables];


useCtfPageQuery.fetcher = (variables: CtfPageQueryVariables, options?: RequestInit['headers']) => customFetcher<CtfPageQuery, CtfPageQueryVariables>(CtfPageDocument, variables, options);
