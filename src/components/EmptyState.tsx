import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AlertCircle, LucideIcon } from 'lucide-react-native';
import { colors } from '../theme/colors';

interface EmptyStateProps {
  icon?: LucideIcon;
  title?: string;
  subtitle?: string;
  message?: string;
}

export function EmptyState({ icon: Icon, title, subtitle, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      {Icon ? <Icon size={48} color={colors.onDarkFaint} /> : <AlertCircle size={48} color={colors.onDarkFaint} />}
      <Text style={styles.title}>{title || message || 'No hay datos'}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 48,
  },
  title: {
    marginTop: 12,
    color: colors.onDarkMuted,
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 4,
    color: colors.onDarkFaint,
    fontSize: 14,
  },
});
