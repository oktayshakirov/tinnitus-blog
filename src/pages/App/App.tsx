import React from 'react';
import { Props } from '@pages/tags';
import Layout from '@components/Layout';
import Image from 'next/image';
import AppSEO from './App.SEO';
import { Typography, Box } from '@mui/material';
import {
  FaHeadphones,
  FaRegClock,
  FaBookReader,
  FaBrain,
  FaLightbulb,
  FaChevronDown,
  FaThLarge,
  FaRegCalendarCheck,
} from 'react-icons/fa';
import {
  StyledContainer,
  HeaderSection,
  FeatureItem,
  FeaturesGrid,
  FeatureBox,
  FeaturesSection,
  CallToActionSection,
} from './App.styled';
import Link from '@components/Link/NextLink';
import Icon from '@components/Icon';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight: string;
}

interface KeyFeature {
  icon: React.ReactNode;
  title: string;
}

const SectionTitle = ({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: string;
}) => (
  <Box sx={{ textAlign: 'center', mb: 6 }}>
    <Typography
      variant="h4"
      sx={{
        fontWeight: 'bold',
        mb: 2,
      }}
    >
      {children}
    </Typography>
    {subtitle && (
      <Typography
        variant="subtitle1"
        color="text.secondary"
        sx={{ maxWidth: '600px', mx: 'auto' }}
      >
        {subtitle}
      </Typography>
    )}
  </Box>
);

const AppStoreBadges = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      gap: 3,
      mt: 4,
      flexWrap: 'wrap',
    }}
  >
    <Link
      href="https://apps.apple.com/de/app/tinnitushelp-me/id6741688965"
      target="_blank"
    >
      <Image
        src="/app-store-badge-ios.png"
        alt="Download on the App Store"
        width={180}
        height={60}
        unoptimized
      />
    </Link>
    <Link
      href="https://play.google.com/store/apps/details?id=com.shadev.tinnitushelpme"
      target="_blank"
    >
      <Image
        src="/google-play-badge.png"
        alt="Get it on Google Play"
        width={185}
        height={60}
        unoptimized
      />
    </Link>
  </Box>
);

const FEATURES: Feature[] = [
  {
    icon: <Icon icon={FaBookReader} />,
    title: 'Educational Articles',
    description: 'Explore our extensive library of tinnitus articles',
    highlight: '100+ Articles',
  },
  {
    icon: <Icon icon={FaHeadphones} />,
    title: 'Stream Anywhere',
    description: 'Listen on Spotify, Apple Music, YouTube & more',
    highlight: 'All Platforms',
  },
  {
    icon: <Icon icon={FaRegClock} />,
    title: 'Always Improving',
    description: 'Regular updates with new features and content',
    highlight: 'Weekly Updates',
  },
];

const KEY_FEATURES: KeyFeature[] = [
  {
    icon: <Icon icon={FaBookReader} />,
    title: 'Learn & Understand',
  },
  {
    icon: <Icon icon={FaHeadphones} />,
    title: 'Sound Therapy',
  },
  {
    icon: <Icon icon={FaRegCalendarCheck} />,
    title: 'Daily Journal',
  },
  {
    icon: <Icon icon={FaThLarge} />,
    title: 'Home-Screen Widgets',
  },
  {
    icon: <Icon icon={FaBrain} />,
    title: 'Mindfulness',
  },
  {
    icon: <Icon icon={FaLightbulb} />,
    title: 'Lifestyle Tips',
  },
];

const App = ({}: Props) => {
  return (
    <>
      <AppSEO />
      <Layout>
        <StyledContainer>
          <HeaderSection>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 800,
              }}
            >
              Tinnitus Help App
            </Typography>
            <Typography
              variant="h6"
              sx={{
                maxWidth: 'md',
                mx: 'auto',
                color: 'text.secondary',
                fontSize: { xs: '1.1rem', md: '1.25rem' },
              }}
            >
              Your personalized companion for managing tinnitus
            </Typography>
          </HeaderSection>

          <Box
            sx={{
              mb: 2,
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
            }}
          >
            <Image
              src="/app.jpg"
              alt="Download on the App Store"
              layout="responsive"
              width={815}
              height={351}
            />
          </Box>

          <Box
            sx={{
              textAlign: 'center',
              mb: 8,
              padding: { xs: 3, md: 6 },
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 100%)',
              borderRadius: 4,
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 'bold',
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                mb: 3,
              }}
            >
              Your Journey to Tinnitus Relief Starts Here
            </Typography>
            <Typography
              sx={{
                mb: 4,
                fontSize: '1.1rem',
                lineHeight: 1.6,
                maxWidth: '800px',
                mx: 'auto',
              }}
            >
              Take control of your tinnitus with our scientifically-backed app,
              designed to provide immediate relief and long-term management
              solutions.
            </Typography>

            <Typography color="text.secondary" sx={{ fontSize: '0.9rem' }}>
              Free to download | iOS and Android
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 3,
            }}
          >
            {FEATURES.map((feature) => (
              <FeatureItem key={feature.title}>
                <div className="icon-wrapper">{feature.icon}</div>
                <div className="content">
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      mb: 0.5,
                      fontSize: '1.1rem',
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <div className="feature-content-wrapper">
                    <Typography
                      color="text.secondary"
                      sx={{ fontSize: '1rem', fontWeight: 'bold', mb: 1 }}
                    >
                      {feature.description}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '0.8rem',
                        color: 'primary.main',
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        px: 1,
                        py: 0.5,
                        borderRadius: '4px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        display: 'inline-block',
                        alignSelf: 'flex-start',
                      }}
                    >
                      {feature.highlight}
                    </Typography>
                  </div>
                </div>
              </FeatureItem>
            ))}
          </Box>

          <FeaturesSection>
            <SectionTitle subtitle="Bring tinnitus relief into your daily routine, right from your home screen">
              Track & Stay on Top of It
            </SectionTitle>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
                gap: 3,
              }}
            >
              <FeatureItem>
                <div className="icon-wrapper">
                  <Icon icon={FaRegCalendarCheck} />
                </div>
                <div className="content">
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', mb: 0.5, fontSize: '1.1rem' }}
                  >
                    Daily Tinnitus Journal
                  </Typography>
                  <div className="feature-content-wrapper">
                    <Typography
                      color="text.secondary"
                      sx={{ fontSize: '1rem', lineHeight: 1.6 }}
                    >
                      Check in each day with how your tinnitus feels and note
                      what might have played a role, like sleep, stress or
                      caffeine. Build a streak, browse your calendar and watch
                      your 7-day trend to understand what affects you most.
                    </Typography>
                  </div>
                </div>
              </FeatureItem>

              <FeatureItem>
                <div className="icon-wrapper">
                  <Icon icon={FaThLarge} />
                </div>
                <div className="content">
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 'bold', mb: 0.5, fontSize: '1.1rem' }}
                  >
                    Home-Screen Widgets
                  </Typography>
                  <div className="feature-content-wrapper">
                    <Typography
                      color="text.secondary"
                      sx={{ fontSize: '1rem', lineHeight: 1.6 }}
                    >
                      Add TinnitusHelp.me widgets to your home screen: a daily
                      tinnitus tip, a relaxing sound of the day, and your
                      journal streak with today&apos;s level at a glance.
                      Available in two sizes and refreshed every day.
                    </Typography>
                  </div>
                </div>
              </FeatureItem>
            </Box>
          </FeaturesSection>

          <FeaturesSection>
            <SectionTitle subtitle="Everything you need to manage your tinnitus effectively">
              Key Features
            </SectionTitle>

            <FeaturesGrid>
              {KEY_FEATURES.map((feature) => (
                <FeatureBox key={feature.title}>
                  <div className="icon-wrapper">{feature.icon}</div>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      color: 'primary.main',
                    }}
                  >
                    {feature.title}
                  </Typography>
                </FeatureBox>
              ))}
            </FeaturesGrid>
          </FeaturesSection>

          <Box sx={{ textAlign: 'center', mb: 2 }}>
            <Typography color="text.secondary" sx={{ fontSize: '1rem' }}>
              Not sure which app is right for you?{' '}
              <Link
                href="/blog/best-tinnitus-apps"
                style={{ color: 'inherit', textDecoration: 'underline' }}
              >
                Read our honest comparison of the best tinnitus apps
              </Link>
              , where we cover masking, sound therapy and CBT options side by
              side and are upfront about where ours is not the best choice.
            </Typography>
          </Box>

          <CallToActionSection>
            <Typography variant="h4" gutterBottom>
              Ready to Find Your Peace?
            </Typography>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Free to download on iOS and Android. Keep your journal, listen to
              calming sounds and read our guides in one place.
            </Typography>
            <Icon icon={FaChevronDown} className="bounce-arrow" size={24} />

            <AppStoreBadges />
          </CallToActionSection>
        </StyledContainer>
      </Layout>
    </>
  );
};

export default App;
