// components/ui/summary-card.tsx
import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { formatCurrency } from '@/src/utils/currency';
import { useTheme } from '@/src/context/ThemeContext';

interface SummaryCardProps {
  title: string;
  percentage: number;
  currentAmount: number;
  totalAmount: number;
  progressColor?: string;
  stats?: {
    label: string;
    value: string | number;
  }[];
  style?: ViewStyle;
}

export function SummaryCard({
  title,
  percentage,
  currentAmount,
  totalAmount,
  progressColor = '#10B981',
  stats,
  style,
}: SummaryCardProps) {
  const { colors } = useTheme();
  
  return (
    <View style={[styles.card, { backgroundColor: colors.surface }, style]}>
      <View style={styles.header}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>{title}</Text>
        <Text style={[styles.percentage, { color: colors.text }]}>{Math.round(percentage)}%</Text>
      </View>

      <View style={styles.amounts}>
        <Text style={[styles.current, { color: colors.text }]}>{formatCurrency(currentAmount, false)}</Text>
        <Text style={[styles.total, { color: colors.textTertiary }]}>/ {formatCurrency(totalAmount, false)}</Text>
      </View>

      <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.progress,
            {
              width: `${Math.min(percentage, 100)}%`,
              backgroundColor: progressColor,
            },
          ]}
        />
      </View>

      {stats && stats.length > 0 && (
        <View style={styles.stats}>
          {stats.map((stat, index) => (
            <React.Fragment key={index}>
              {index > 0 && <View style={[styles.statDivider, { backgroundColor: colors.border }]} />}
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {typeof stat.value === 'number'
                    ? stat.value.toLocaleString()
                    : stat.value}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textTertiary }]}>{stat.label}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  percentage: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  amounts: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  current: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  total: {
    fontSize: 16,
    marginLeft: 4,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progress: {
    height: '100%',
    borderRadius: 4,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    marginHorizontal: 16,
  },
});
