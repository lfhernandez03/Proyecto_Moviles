import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  Share,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedView } from '@/components/themed-view';
import { TransactionService } from '@/src/services/firestore/TransactionService';
import { CategoryService } from '@/src/services/firestore/CategoryService';
import { AuthService } from '@/src/services/auth/AuthService';
import { Transaction } from '@/src/models/Transaction';
import { formatCurrency } from '@/src/utils/currency';
import { NotificationHelper } from '@/src/utils/notificationHelper';
import { useTheme } from '@/src/context/ThemeContext';

export default function TransactionDetailScreen() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [categoryName, setCategoryName] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const currentUser = AuthService.getCurrentUser();

  useEffect(() => {
    loadTransaction();
  }, [id]);

  const loadTransaction = async () => {
    if (!id || !currentUser) return;

    try {
      setLoading(true);

      // Obtener todas las transacciones y buscar por ID
      const transactions = await TransactionService.getUserTransactions(
        currentUser.uid,
        1000
      );
      const foundTransaction = transactions.find(t => t.id === id);

      if (foundTransaction) {
        setTransaction(foundTransaction);

        // Obtener nombre de la categoría
        const category = await CategoryService.getCategoryByName(
          currentUser.uid,
          foundTransaction.category
        );
        setCategoryName(category?.displayName || foundTransaction.category);
      } else {
        Alert.alert('Error', 'No se encontró la transacción');
        router.back();
      }
    } catch (error) {
      console.error('Error al cargar transacción:', error);
      Alert.alert('Error', 'No se pudo cargar la transacción');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar Transacción',
      '¿Estás seguro de que deseas eliminar esta transacción? Esta acción no se puede deshacer.',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: confirmDelete,
        },
      ]
    );
  };

  const confirmDelete = async () => {
    if (!transaction?.id) return;

    try {
      setDeleting(true);
      await TransactionService.deleteTransaction(transaction.id);

      // Verificar notificaciones de presupuesto si era un gasto
      if (transaction.type === 'expense') {
        const currentUser = AuthService.getCurrentUser();
        if (currentUser) {
          NotificationHelper.checkBudgetExceeded(currentUser.uid).catch((error: Error) => {
            console.error('Error al verificar presupuesto:', error);
          });
        }
      }

      Alert.alert(
        '¡Eliminado!',
        'La transacción ha sido eliminada correctamente',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.error('Error al eliminar transacción:', error);
      Alert.alert('Error', 'No se pudo eliminar la transacción');
    } finally {
      setDeleting(false);
    }
  };

  const handleShare = async () => {
    if (!transaction) return;

    const message = `
${transaction.type === 'income' ? 'Ingreso' : 'Gasto'}: ${transaction.description}
Monto: ${formatCurrency(transaction.amount)}
Categoría: ${categoryName}
Fecha: ${new Date(transaction.date).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}
    `.trim();

    try {
      await Share.share({
        message,
        title: 'Detalle de Transacción',
      });
    } catch (error) {
      console.error('Error al compartir:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Cargando detalles...</Text>
        </View>
      </ThemedView>
    );
  }

  if (!transaction) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color={colors.error} />
          <Text style={[styles.errorText, { color: colors.text }]}>Transacción no encontrada</Text>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: colors.primary }]}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Volver</Text>
          </TouchableOpacity>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <Ionicons name="close" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Detalle</Text>
        <TouchableOpacity
          onPress={handleShare}
          style={styles.headerButton}
        >
          <Ionicons name="share-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Icono y Tipo */}
        <View style={styles.iconSection}>
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor:
                  transaction.type === 'income' ? colors.successLight : colors.errorLight,
              },
            ]}
          >
            <Text style={styles.iconEmoji}>{transaction.icon || '📝'}</Text>
          </View>
          <View
            style={[
              styles.typeBadge,
              {
                backgroundColor:
                  transaction.type === 'income' ? colors.success : colors.error,
              },
            ]}
          >
            <Text style={styles.typeBadgeText}>
              {transaction.type === 'income' ? 'Ingreso' : 'Gasto'}
            </Text>
          </View>
        </View>

        {/* Monto */}
        <View style={styles.amountSection}>
          <Text
            style={[
              styles.amount,
              {
                color: transaction.type === 'income' ? colors.success : colors.error,
              },
            ]}
          >
            {transaction.type === 'income' ? '+' : '-'}
            {formatCurrency(transaction.amount)}
          </Text>
        </View>

        {/* Detalles */}
        <View style={[styles.detailsCard, { backgroundColor: colors.surface }]}>
          <View style={styles.detailRow}>
            <View style={styles.detailIconContainer}>
              <Ionicons name="document-text-outline" size={20} color={colors.textSecondary} />
            </View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Descripción</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>{transaction.description}</Text>
            </View>
          </View>

          {transaction.type === 'expense' && (
            <View style={styles.detailRow}>
              <View style={styles.detailIconContainer}>
                <Ionicons name="pricetag-outline" size={20} color={colors.textSecondary} />
              </View>
              <View style={styles.detailContent}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Categoría</Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>{categoryName}</Text>
              </View>
            </View>
          )}

          <View style={styles.detailRow}>
            <View style={styles.detailIconContainer}>
              <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
            </View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Fecha</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>
                {formatDate(transaction.date)}
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIconContainer}>
              <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
            </View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Hora</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>
                {formatTime(transaction.date)}
              </Text>
            </View>
          </View>

          {transaction.createdAt && (
            <View style={styles.detailRow}>
              <View style={styles.detailIconContainer}>
                <Ionicons name="add-circle-outline" size={20} color="#6B7280" />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Creada</Text>
                <Text style={styles.detailValue}>
                  {formatDate(transaction.createdAt)}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Estadísticas */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Información Adicional</Text>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>ID de Transacción</Text>
            <Text style={styles.statValue} numberOfLines={1}>
              {transaction.id}
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Usuario ID</Text>
            <Text style={styles.statValue} numberOfLines={1}>
              {transaction.userId}
            </Text>
          </View>
        </View>

        {/* Botón Eliminar */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
          disabled={deleting}
        >
          {deleting ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <>
              <Ionicons name="trash-outline" size={20} color="#fff" />
              <Text style={styles.deleteButtonText}>Eliminar Transacción</Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#6B7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 16,
    textAlign: 'center',
  },
  backButton: {
    marginTop: 24,
    backgroundColor: '#10B981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  scrollView: {
    flex: 1,
  },
  iconSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconEmoji: {
    fontSize: 48,
  },
  typeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  typeBadgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  amountSection: {
    alignItems: 'center',
    paddingBottom: 24,
  },
  amount: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  detailsCard: {
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  detailIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    textTransform: 'capitalize',
  },
  statsCard: {
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  statValue: {
    fontSize: 12,
    color: '#9CA3AF',
    flex: 1,
    textAlign: 'right',
    fontFamily: 'monospace',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EF4444',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 32,
  },
});
