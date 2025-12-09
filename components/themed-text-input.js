import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function ThemedTextInput({ style, lightColor, darkColor, ...otherProps }) {
  const colorScheme = useColorScheme() ?? 'light';
  const textColor = useThemeColor({}, 'text');
  const isDark = colorScheme === 'dark';

  return (
    <TextInput
      style={[
        {
          backgroundColor: isDark ? '#1f1f1f' : '#f9f9f9',
          color: textColor,
          borderColor: isDark ? '#444' : '#ddd',
        },
        styles.input,
        style,
      ]}
      placeholderTextColor={isDark ? '#666' : '#999'}
      {...otherProps}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 48,
  },
});

