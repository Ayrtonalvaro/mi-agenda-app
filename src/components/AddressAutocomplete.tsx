import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  ActivityIndicator, Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { InputField } from './InputField';
import { useDebounce } from '../hooks/useDebounce';
import { colors, spacing, typography, borderRadius, shadows } from '../theme';

interface Suggestion {
  display_name: string;
  lat: string;
  lon: string;
}

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  onSelect: (address: string, lat: number, lng: number) => void;
}

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';

export const AddressAutocomplete = ({ value, onChangeText, onSelect }: Props) => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const debouncedQuery = useDebounce(value, 400);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!debouncedQuery.trim() || debouncedQuery.length < 3) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const fetchSuggestions = async () => {
      if (abortRef.current) abortRef.current.abort();
      abortRef.current = new AbortController();

      setLoading(true);
      try {
        const url = `${NOMINATIM_URL}?q=${encodeURIComponent(debouncedQuery)}&format=json&limit=5&addressdetails=1`;
        const res = await fetch(url, {
          signal: abortRef.current.signal,
          headers: {
            'User-Agent': 'MiAgenditaApp/1.0',
          },
        });
        const data: Suggestion[] = await res.json();
        setSuggestions(data);
        setShowDropdown(data.length > 0);
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          setSuggestions([]);
          setShowDropdown(false);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();

    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, [debouncedQuery]);

  const handleSelect = (item: Suggestion) => {
    Keyboard.dismiss();
    setShowDropdown(false);
    setSuggestions([]);
    onSelect(item.display_name, parseFloat(item.lat), parseFloat(item.lon));
  };

  const handleFocus = () => {
    if (suggestions.length > 0) setShowDropdown(true);
  };

  return (
    <View style={styles.container}>
      <InputField
        placeholder="Escribí una dirección"
        value={value}
        onChangeText={(text) => {
          onChangeText(text);
          if (text.length < 3) {
            setShowDropdown(false);
          }
        }}
        icon="location-outline"
      />

      {loading && (
        <View style={styles.loadingRow}>
          <ActivityIndicator size="small" color={colors.primary} />
          <Text style={styles.loadingText}>Buscando direcciones...</Text>
        </View>
      )}

      {showDropdown && suggestions.length > 0 && (
        <View style={styles.dropdown}>
          <ScrollView keyboardShouldPersistTaps="handled" nestedScrollEnabled>
            {suggestions.map((item, index) => (
              <React.Fragment key={index}>
                {index > 0 && <View style={styles.separator} />}
                <TouchableOpacity
                  style={styles.suggestionRow}
                  onPress={() => handleSelect(item)}
                  activeOpacity={0.7}
                >
                  <View style={styles.suggestionIcon}>
                    <Ionicons name="location-outline" size={18} color={colors.primary} />
                  </View>
                  <View style={styles.suggestionContent}>
                    <Text style={styles.suggestionText} numberOfLines={2}>
                      {item.display_name}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
                </TouchableOpacity>
              </React.Fragment>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 100,
  },
  dropdown: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    maxHeight: 220,
    ...shadows.lg,
    overflow: 'hidden',
    marginTop: spacing.xs,
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  suggestionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary + '12',
    justifyContent: 'center',
    alignItems: 'center',
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionText: {
    ...typography.bodySmall,
    color: colors.text,
    lineHeight: 18,
  },
  separator: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginHorizontal: spacing.md,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  loadingText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
