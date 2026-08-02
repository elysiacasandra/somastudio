import dynamic from 'next/dynamic';

/**
 * CMS section components — data is embedded in the page query (componentMap only).
 */
export const componentMap = {
  HeroSection: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-hero-section/ctf-hero-section').then(
      module => module.CtfHeroSection,
    ),
  ),
  RichTextSection: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-rich-text-section/ctf-rich-text-section').then(
      module => module.CtfRichTextSection,
    ),
  ),
  CtaSection: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-cta-section/ctf-cta-section').then(
      module => module.CtfCtaSection,
    ),
  ),
  FaqSection: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-faq-section/ctf-faq-section').then(
      module => module.CtfFaqSection,
    ),
  ),
  ClinikoEmbed: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-cliniko-embed/ctf-cliniko-embed').then(
      module => module.CtfClinikoEmbed,
    ),
  ),
  TestimonialsSection: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-testimonials-section/ctf-testimonials-section').then(
      module => module.CtfTestimonialsSection,
    ),
  ),
  Product: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-section-product/ctf-section-product').then(
      module => module.CtfSectionProduct,
    ),
  ),
  TeamSection: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-team-section/ctf-team-section').then(
      module => module.CtfTeamSection,
    ),
  ),
  InstagramSection: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-instagram-section/ctf-instagram-section').then(
      module => module.CtfInstagramSection,
    ),
  ),
  FeatureSection: dynamic(() =>
    import('@src/components/features/ctf-components/ctf-feature-section/ctf-feature-section').then(
      module => module.CtfFeatureSection,
    ),
  ),
};

export const componentGqlMap = {};
