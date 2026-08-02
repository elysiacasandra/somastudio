type JsonLdProps = {
  data: Record<string, unknown> | Array<Record<string, unknown>> | null | undefined;
};

const toPayload = (data: Record<string, unknown> | Array<Record<string, unknown>>) => {
  if (!Array.isArray(data)) return data;

  return {
    '@context': 'https://schema.org',
    '@graph': data.map(item => {
      const { ['@context']: _context, ...rest } = item;
      return rest;
    }),
  };
};

export const JsonLd = ({ data }: JsonLdProps) => {
  if (!data || (Array.isArray(data) && data.length === 0)) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(toPayload(data)) }}
    />
  );
};
