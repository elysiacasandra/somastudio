import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import Link from 'next/link';

import {
  CARE_SETTING_FIT,
  CHOOSE_CARE_FAQS,
  CHOOSE_CARE_HEADLINE,
  CHOOSE_CARE_INTRO,
  PRACTITIONER_MATCH_GUIDE,
  SERVICE_MIX_CHOICES,
} from '@src/lib/content/choose-care-guide';
import { somaColors } from '@src/theme';

/**
 * Draft implementation — report action item: care-setting + service-mix fit, then practitioner experience.
 * Rendered on /about before the CMS team section.
 */
export const ChooseCareGuideSection = () => (
  <Box
    component="section"
    id="choose-your-care"
    className="choose-care-guide"
    aria-labelledby="choose-care-heading"
    sx={{
      py: { xs: 8, md: 10 },
      px: 3,
      backgroundColor: somaColors.cream,
    }}
  >
    <Container maxWidth="lg">
      <Typography
        id="choose-care-heading"
        variant="h2"
        component="h2"
        sx={{ mb: 2, textAlign: 'center' }}
      >
        {CHOOSE_CARE_HEADLINE}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          mb: { xs: 5, md: 6 },
          mx: 'auto',
          maxWidth: 720,
          textAlign: 'center',
          color: somaColors.inkMuted,
        }}
      >
        {CHOOSE_CARE_INTRO}
      </Typography>

      <Typography variant="h3" component="h3" sx={{ mb: 2, fontSize: '1.5rem' }}>
        Does our care setting fit your priorities?
      </Typography>
      <Box component="ul" sx={{ m: 0, mb: 5, pl: 2.5, maxWidth: 800, color: somaColors.inkMuted }}>
        {CARE_SETTING_FIT.map(row => (
          <Box component="li" key={row.priority} sx={{ mb: 1.5 }}>
            <Typography component="span" sx={{ fontWeight: 500, color: somaColors.ink }}>
              {row.priority}.
            </Typography>{' '}
            {row.whySomaFits}
          </Box>
        ))}
      </Box>

      <Typography variant="h3" component="h3" sx={{ mb: 2, fontSize: '1.5rem' }}>
        Which service mix matches what you need?
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          mb: 6,
        }}
      >
        {SERVICE_MIX_CHOICES.map(service => (
          <Card
            key={service.name}
            variant="outlined"
            sx={{
              height: '100%',
              borderColor: somaColors.line,
              backgroundColor: somaColors.white,
            }}
          >
            <CardContent>
              <Typography variant="h4" component="h4" sx={{ mb: 1, fontSize: '1.25rem' }}>
                {service.name}
              </Typography>
              <Typography variant="body2" sx={{ mb: 1.5, color: somaColors.inkMuted }}>
                <strong>Choose when:</strong> {service.chooseWhen}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, color: somaColors.inkMuted }}>
                <strong>Less ideal when:</strong> {service.notIdealWhen}
              </Typography>
              <Button component={Link} href={service.path} size="small" variant="text">
                View {service.name.toLowerCase()}
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Typography
        id="narrow-by-practitioner"
        variant="h3"
        component="h3"
        sx={{ mb: 2, fontSize: '1.5rem' }}
      >
        Narrow your choice using practitioner experience
      </Typography>
      <Typography variant="body1" sx={{ mb: 3, maxWidth: 720, color: somaColors.inkMuted }}>
        After you know the service you want, match it to documented experience below, then scroll to{' '}
        <Box component="a" href="#our-team-practitioners" sx={{ color: somaColors.ink }}>
          our team
        </Box>{' '}
        for full bios.
      </Typography>
      <Stack spacing={2} sx={{ mb: 6 }}>
        {PRACTITIONER_MATCH_GUIDE.map(person => (
          <Box
            key={person.name}
            sx={{
              p: 2.5,
              borderRadius: 1,
              border: `1px solid ${somaColors.line}`,
              backgroundColor: somaColors.white,
            }}
          >
            <Typography variant="subtitle1" component="h4" sx={{ fontWeight: 600 }}>
              {person.name} — {person.role}
            </Typography>
            <Typography variant="body2" sx={{ color: somaColors.inkMuted, mt: 0.5 }}>
              {person.experienceSummary}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              <strong>Best for:</strong> {person.bestFor}
            </Typography>
          </Box>
        ))}
      </Stack>

      <Typography variant="h3" component="h3" sx={{ mb: 2, fontSize: '1.5rem' }}>
        Common questions
      </Typography>
      {CHOOSE_CARE_FAQS.map(faq => (
        <Accordion key={faq.question} disableGutters sx={{ backgroundColor: 'transparent' }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography component="h4" variant="subtitle1">
              {faq.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">
              {faq.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}

      <Box sx={{ textAlign: 'center', mt: 5 }}>
        <Button component={Link} href="/booking" variant="contained" color="primary">
          Book online
        </Button>
      </Box>
    </Container>
  </Box>
);
