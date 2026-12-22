import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Avatar, Box, Container, Typography } from '@mui/material';

import { CtfImage } from '@src/components/features/ctf-components/ctf-image/ctf-image';
import { TeamSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { somaColors } from '@src/theme';

/** Grid columns scale with team size so members are evenly distributed (not fixed to 4). */
const memberGridColumns = (count: number) => {
  if (count <= 1) {
    return { xs: '1fr', sm: '1fr', md: '1fr' } as const;
  }
  if (count === 2) {
    return {
      xs: '1fr',
      sm: 'repeat(2, minmax(0, 1fr))',
      md: 'repeat(2, minmax(0, 1fr))',
    } as const;
  }
  return {
    xs: '1fr',
    sm: 'repeat(2, minmax(0, 1fr))',
    md: `repeat(${count}, minmax(0, 1fr))`,
  } as const;
};

export const CtfTeamSection = (props: TeamSectionFieldsFragment) => {
  const {
    headline,
    intro,
    membersCollection,
    sys: { id },
  } = props;
  const inspectorMode = useContentfulInspectorMode({ entryId: id });
  const members = membersCollection?.items.filter(Boolean) ?? [];
  const memberCount = members.length;

  return (
    <Box
      component="section"
      id="our-team-practitioners"
      sx={{
        py: { xs: 8, md: 12 },
        px: 3,
        backgroundColor: somaColors.creamDeep,
      }}
    >
      <Container maxWidth="lg">
        {headline && (
          <Typography
            variant="h2"
            component="h2"
            sx={{ mb: 2, textAlign: 'center' }}
            {...inspectorMode({ fieldId: 'headline' })}
          >
            {headline}
          </Typography>
        )}
        {intro && (
          <Typography
            variant="body1"
            sx={{
              mb: { xs: 5, md: 8 },
              mx: 'auto',
              maxWidth: 640,
              textAlign: 'center',
              color: somaColors.inkMuted,
            }}
            {...inspectorMode({ fieldId: 'intro' })}
          >
            {intro}
          </Typography>
        )}
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 5, md: 4 },
            gridTemplateColumns: memberGridColumns(memberCount),
            ...(memberCount === 1 && {
              maxWidth: 320,
              mx: 'auto',
            }),
            ...(memberCount === 3 && {
              '& > *:last-child:nth-child(3):nth-last-child(1)': {
                gridColumn: { sm: '1 / -1', md: 'auto' },
                justifySelf: { sm: 'center', md: 'stretch' },
                width: { sm: 'calc(50% - 8px)', md: 'auto' },
              },
            }),
          }}
        >
          {members.map(
            member =>
              member && (
                <Box
                  key={member.sys.id}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  <Box
                    sx={{
                      width: 160,
                      height: 160,
                      mb: 3,
                      borderRadius: '50%',
                      overflow: 'hidden',
                      backgroundColor: somaColors.stone,
                      border: `1px solid ${somaColors.line}`,
                      '& img, & figure': {
                        width: '100%',
                        height: '100%',
                        margin: 0,
                        objectFit: 'cover',
                      },
                    }}
                    {...inspectorMode({ entryId: member.sys.id, fieldId: 'headshot' })}
                  >
                    {member.headshot?.url ? (
                      <CtfImage
                        src={member.headshot.url}
                        alt={member.headshot.title || member.name || ''}
                        width={160}
                        height={160}
                        showDescription={false}
                      />
                    ) : (
                      <Avatar
                        sx={{
                          width: '100%',
                          height: '100%',
                          bgcolor: somaColors.stone,
                          color: somaColors.ink,
                          fontSize: '3rem',
                        }}
                      >
                        {(member.name || '?').charAt(0)}
                      </Avatar>
                    )}
                  </Box>
                  {member.name && (
                    <Typography
                      variant="h3"
                      component="h3"
                      sx={{ mb: 0.5, fontSize: '1.6rem' }}
                      {...inspectorMode({ entryId: member.sys.id, fieldId: 'name' })}
                    >
                      {member.name}
                    </Typography>
                  )}
                  {member.role && (
                    <Typography
                      variant="subtitle2"
                      sx={{
                        mb: 1.5,
                        color: somaColors.inkMuted,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        fontSize: '1.1rem',
                      }}
                      {...inspectorMode({ entryId: member.sys.id, fieldId: 'role' })}
                    >
                      {member.role}
                    </Typography>
                  )}
                  {member.description && (
                    <Typography
                      variant="body2"
                      sx={{ color: somaColors.inkMuted, maxWidth: 260 }}
                      {...inspectorMode({ entryId: member.sys.id, fieldId: 'description' })}
                    >
                      {member.description}
                    </Typography>
                  )}
                </Box>
              ),
          )}
        </Box>
      </Container>
    </Box>
  );
};
