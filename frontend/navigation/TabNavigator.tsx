import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/frontend/components/HapticTab';
import { IconSymbol } from '@/frontend/components/ui/IconSymbol';
import TabBarBackground from '@/frontend/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

/**
 * TabNavigator Component
 * 
 * Configures the main tab navigation for the Fish Finders app.
 * This component sets up the bottom tab bar with navigation between
 * the Home and Explore screens.
 * 
 * Features:
 * - Responsive design for iOS and Android
 * - Haptic feedback on tab selection
 * - Theme-aware styling (light/dark mode)
 * - Custom tab bar background with blur effects
 * 
 * Navigation Structure:
 * - Home Tab: Main landing screen with app overview
 * - Explore Tab: Fish-finding features and discovery tools
 * 
 * Future Navigation Extensions:
 * - Map Tab: Interactive fishing spot map
 * - Profile Tab: User profile and fishing logs
 * - Community Tab: Social features and fishing groups
 */
export default function TabNavigator() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        // Dynamic theme coloring based on user's system preference
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        
        // Enhanced user experience with haptic feedback
        tabBarButton: HapticTab,
        
        // Custom background with platform-specific blur effects
        tabBarBackground: TabBarBackground,
        
        // Platform-specific tab bar styling
        tabBarStyle: Platform.select({
          ios: {
            // Transparent background on iOS for native blur effect
            position: 'absolute',
          },
          default: {
            // Standard styling for Android and other platforms
          },
        }),
      }}>
      
      {/* Home Tab - Main landing screen */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      
      {/* Explore Tab - Fish-finding features */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="map.fill" color={color} />
          ),
        }}
      />
      
      {/* 
        Future tabs to be added:
        
        Map Tab:
        <Tabs.Screen
          name="map"
          options={{
            title: 'Map',
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="location.fill" color={color} />
            ),
          }}
        />
        
        Profile Tab:
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="person.fill" color={color} />
            ),
          }}
        />
      */}
    </Tabs>
  );
}
