import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { HelloWave } from '@/frontend/components/HelloWave';
import ParallaxScrollView from '@/frontend/components/ParallaxScrollView';
import { ThemedText } from '@/frontend/components/ThemedText';
import { ThemedView } from '@/frontend/components/ThemedView';

/**
 * HomeScreen Component
 * 
 * The main landing screen of the Fish Finders app.
 * Displays the app title and welcome message to users.
 * 
 * Features:
 * - Parallax scrolling header with app branding
 * - Welcome message with Fish Finders title
 * - Basic introduction text for the app
 */
export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#4A90E2', dark: '#2E5B85' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.headerLogo}
        />
      }>
      {/* Main title section */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Fish Finders</ThemedText>
        <HelloWave />
      </ThemedView>
      
      {/* Welcome section */}
      <ThemedView style={styles.contentContainer}>
        <ThemedText type="subtitle">Welcome to Fish Finders!</ThemedText>
        <ThemedText style={styles.welcomeText}>
          Your ultimate companion for discovering the best fishing spots and connecting with fellow anglers.
          Whether you're a seasoned fisherman or just starting your fishing journey, Fish Finders is here to help
          you make the most of your time on the water.
        </ThemedText>
      </ThemedView>

      {/* Features preview section */}
      <ThemedView style={styles.contentContainer}>
        <ThemedText type="subtitle">What You Can Do:</ThemedText>
        <ThemedText style={styles.featureText}>
          🎣 Discover nearby fishing hotspots{'\n'}
          📍 Share your favorite fishing locations{'\n'}
          🐟 Track your catches and fishing logs{'\n'}
          👥 Connect with the fishing community
        </ThemedText>
      </ThemedView>

      {/* Getting started section */}
      <ThemedView style={styles.contentContainer}>
        <ThemedText type="subtitle">Ready to Start?</ThemedText>
        <ThemedText>
          Tap the <ThemedText type="defaultSemiBold">Explore</ThemedText> tab to begin discovering 
          amazing fishing spots and features that will enhance your fishing experience.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  contentContainer: {
    gap: 8,
    marginBottom: 16,
  },
  welcomeText: {
    lineHeight: 22,
    textAlign: 'justify',
  },
  featureText: {
    lineHeight: 24,
  },
  headerLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
