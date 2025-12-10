// components/ui/goal-card.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '@/src/utils/currency';
import { useTheme } from '@/src/context/ThemeContext';

interface GoalCardProps {
  title: string;
  description?: string;
  currentAmount: number;
  targetAmount: number;
  deadline?: string;
  completedAt?: string;
  onPress: () => void;
}

export function GoalCard({
  title,
  description,
  currentAmount,
  targetAmount,
  deadline,
  completedAt,
  onPress,
}: GoalCardProps) {
  const { colors } = useTheme();
  const progress = (currentAmount / targetAmount) * 100;
  const isCompleted = !!completedAt || currentAmount >= targetAmount;
  const remaining = targetAmount - currentAmount;

  const formatDeadline = (dateString?: string): string => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'Vencido';
    if (diffDays === 0) return 'Hoy';
    if (diffDays === 1) return 'Mañana';
    if (diffDays <= 30) return `${diffDays} días`;
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface }]} onPress={onPress}>
      {isCompleted && (
        <View style={[styles.completedBadge, { backgroundColor: colors.successLight }]}>
          <Ionicons name="checkmark-circle" size={16} color={colors.success} />
          <Text style={[styles.completedText, { color: colors.success }]}>Completado</Text>
        </View>
      )}

      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      {description && (
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
          {description}
        </Text>
      )}

      <View style={styles.progressSection}>
        <View style={styles.progressInfo}>
          <Text style={[styles.current, { color: colors.text }]}>{formatCurrency(currentAmount, false)}</Text>
          <Text style={[styles.target, { color: colors.textTertiary }]}>/ {formatCurrency(targetAmount, false)}</Text>
        </View>
        <Text style={[styles.percentage, { color: isCompleted ? colors.success : colors.info }]}>{Math.round(progress)}%</Text>
      </View>

      <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.progress,
            {
              width: `${Math.min(progress, 100)}%`,
              backgroundColor: isCompleted ? colors.success : colors.info,
            },
          ]}
        />
      </View>

      <View style={styles.footer}>
        {!isCompleted && remaining > 0 && (
          <View style={styles.remainingInfo}>
            <Text style={[styles.remainingLabel, { color: colors.textTertiary }]}>Faltan</Text>
            <Text style={[styles.remainingAmount, { color: colors.text }]}>
              {formatCurrency(remaining, false)}
            </Text>
          </View>
        )}
        {deadline && !isCompleted && (
          <View style={styles.deadlineInfo}>
            <Ionicons name="calendar-outline" size={14} color={colors.textSecondary} />
            <Text style={[styles.deadlineText, { color: colors.textSecondary }]}>{formatDeadline(deadline)}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 12,
    gap: 4,
  },
  completedText: {
    fontSize: 11,
    fontWeight: '600',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  progressSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  progressInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  current: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  target: {
    fontSize: 13,
    marginLeft: 4,
  },
  percentage: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progress: {
    height: '100%',
    borderRadius: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  remainingInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  remainingLabel: {
    fontSize: 11,
  },
  remainingAmount: {
    fontSize: 13,
    fontWeight: '600',
  },
  deadlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deadlineText: {
    fontSize: 11,
  },
});
