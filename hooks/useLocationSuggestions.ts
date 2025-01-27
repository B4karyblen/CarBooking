import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DESTINATIONS } from '@/constants/locations';

export interface LocationSuggestion {
  id: string;
  name: string;
  type: 'recent' | 'popular' | 'suggestion';
  subtitle?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

const RECENT_LOCATIONS_KEY = '@recent_locations';
const MAX_RECENT_LOCATIONS = 5;

export function useLocationSuggestions(excludeLocation?: string) {
  const [recentLocations, setRecentLocations] = useState<LocationSuggestion[]>([]);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  // Load recent locations from AsyncStorage
  useEffect(() => {
    loadRecentLocations();
  }, []);

  const loadRecentLocations = async () => {
    try {
      const stored = await AsyncStorage.getItem(RECENT_LOCATIONS_KEY);
      if (stored) {
        const recent = JSON.parse(stored) as LocationSuggestion[];
        setRecentLocations(recent.filter(loc => loc.name !== excludeLocation));
      }
    } catch (error) {
      console.error('Error loading recent locations:', error);
    }
  };

  // Save a location to recent locations
  const saveToRecent = async (location: LocationSuggestion) => {
    try {
      const newRecent = [
        location,
        ...recentLocations.filter(loc => loc.id !== location.id),
      ].slice(0, MAX_RECENT_LOCATIONS);
      
      await AsyncStorage.setItem(RECENT_LOCATIONS_KEY, JSON.stringify(newRecent));
      setRecentLocations(newRecent);
    } catch (error) {
      console.error('Error saving recent location:', error);
    }
  };

  // Get location suggestions based on query
  const getSuggestions = useCallback((searchQuery: string) => {
    setLoading(true);
    setQuery(searchQuery);

    // Simulate API call delay
    setTimeout(() => {
      const filtered = DESTINATIONS
        .filter(location => 
          location.toLowerCase().includes(searchQuery.toLowerCase()) &&
          location !== excludeLocation
        )
        .map(location => ({
          id: location,
          name: location,
          type: 'suggestion' as const,
        }));

      setSuggestions(filtered);
      setLoading(false);
    }, 300);
  }, [excludeLocation]);

  // Get popular locations
  const getPopularLocations = useCallback(() => {
    return DESTINATIONS
      .slice(0, 5)
      .filter(location => location !== excludeLocation)
      .map(location => ({
        id: location,
        name: location,
        type: 'popular' as const,
      }));
  }, [excludeLocation]);

  return {
    recentLocations,
    suggestions: query ? suggestions : getPopularLocations(),
    loading,
    saveToRecent,
    getSuggestions,
    query,
  };
}
