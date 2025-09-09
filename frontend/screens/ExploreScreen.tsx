import { StyleSheet } from 'react-native';

import { Collapsible } from '@/frontend/components/Collapsible';
import { ExternalLink } from '@/frontend/components/ExternalLink';
import ParallaxScrollView from '@/frontend/components/ParallaxScrollView';
import { ThemedText } from '@/frontend/components/ThemedText';
import { ThemedView } from '@/frontend/components/ThemedView';
import { IconSymbol } from '@/frontend/components/ui/IconSymbol';

/**
 * ExploreScreen Component
 * 
 * A placeholder screen for future fish-finding features.
 * This screen will eventually contain:
 * - Interactive map of fishing spots
 * - Search and filter functionality
 * - User-generated content and reviews
 * - Real-time fishing conditions
 * 
 * Currently serves as a development guide and feature preview.
 */
export default function ExploreScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#2E8B57', dark: '#1F5F3F' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#4A90E2"
          name="map.fill"
          style={styles.headerImage}
        />
      }>
      {/* Page title */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Explore Fish Finders</ThemedText>
      </ThemedView>
      
      <ThemedText style={styles.introText}>
        Discover amazing fishing opportunities and connect with the angling community.
        This section is your gateway to all the fish-finding features we have planned!
      </ThemedText>

      {/* Future Features Showcase */}
      <Collapsible title="🗺️ Interactive Fishing Map">
        <ThemedText>
          Browse an interactive map showing nearby fishing spots, complete with:
        </ThemedText>
        <ThemedText style={styles.featureList}>
          • Real-time fishing conditions{'\n'}
          • User reviews and ratings{'\n'}
          • Species information{'\n'}
          • Best fishing times{'\n'}
          • Weather and water conditions
        </ThemedText>
      </Collapsible>

      <Collapsible title="🎣 Fishing Spot Discovery">
        <ThemedText>
          Find the perfect fishing location based on your preferences:
        </ThemedText>
        <ThemedText style={styles.featureList}>
          • Filter by fish species{'\n'}
          • Distance from your location{'\n'}
          • Skill level requirements{'\n'}
          • Access type (boat, shore, pier){'\n'}
          • Amenities and facilities
        </ThemedText>
      </Collapsible>

      <Collapsible title="📊 Fishing Analytics">
        <ThemedText>
          Track your fishing success and improve your technique:
        </ThemedText>
        <ThemedText style={styles.featureList}>
          • Personal fishing log{'\n'}
          • Catch statistics and trends{'\n'}
          • Success rate by location{'\n'}
          • Weather pattern correlations{'\n'}
          • Equipment effectiveness tracking
        </ThemedText>
      </Collapsible>

      <Collapsible title="👥 Community Features">
        <ThemedText>
          Connect with fellow anglers and share your experiences:
        </ThemedText>
        <ThemedText style={styles.featureList}>
          • Share fishing spots and photos{'\n'}
          • Join local fishing groups{'\n'}
          • Participate in fishing tournaments{'\n'}
          • Exchange tips and techniques{'\n'}
          • Real-time fishing reports
        </ThemedText>
      </Collapsible>

      <Collapsible title="🔧 Development Roadmap">
        <ThemedText>
          Here's what we're working on to make Fish Finders the ultimate fishing companion:
        </ThemedText>
        <ThemedText style={styles.featureList}>
          • Backend API for user data and fishing spots{'\n'}
          • GPS integration and offline maps{'\n'}
          • Push notifications for fishing alerts{'\n'}
          • Social features and user profiles{'\n'}
          • Advanced search and recommendation engine
        </ThemedText>
        <ExternalLink href="https://github.com/your-repo/fish-finders">
          <ThemedText type="link">Follow our progress on GitHub</ThemedText>
        </ExternalLink>
      </Collapsible>

      {/* Call to action */}
      <ThemedView style={styles.ctaContainer}>
        <ThemedText type="subtitle">Ready to Start Fishing?</ThemedText>
        <ThemedText>
          While we're building these amazing features, start exploring your local fishing spots 
          and get ready for the ultimate fishing experience with Fish Finders!
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  headerImage: {
    color: '#4A90E2',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  introText: {
    marginBottom: 20,
    lineHeight: 22,
    textAlign: 'center',
  },
  featureList: {
    marginTop: 8,
    lineHeight: 20,
    paddingLeft: 8,
  },
  ctaContainer: {
    gap: 8,
    marginTop: 20,
    padding: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
  },
});
