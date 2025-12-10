import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemedView } from "@/components/themed-view";
import { PageHeader, TransactionCard, EmptyState } from "@/components/ui";
import { useHomeViewModel } from "@/src/viewmodels/tabs/useHomeViewModel";
import { Transaction } from "@/src/models/Transaction";
import { useTheme } from "@/src/context/ThemeContext";

export default function HomeView() {
  const { colors } = useTheme();
  const {
    transactions,
    summary,
    loading,
    balanceVisible,
    currentUser,
    toggleBalanceVisibility,
    navigateToAddIncome,
    navigateToAddExpense,
    navigateToBudget,
    navigateToReports,
    navigateToTransactionDetail,
    formatAmount,
    refreshData,
  } = useHomeViewModel();

  // Función para formatear fecha relativa
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Hoy";
    if (diffDays === 1) return "Ayer";
    if (diffDays <= 7) return `Hace ${diffDays} días`;
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Función para formatear el nombre de la categoría
  const formatCategoryName = (category: string): string => {
    const translations: { [key: string]: string } = {
      food: "Alimentación",
      transport: "Transporte",
      shopping: "Compras",
      entertainment: "Entretenimiento",
      bills: "Servicios",
      salary: "Salario",
      health: "Salud",
      other: "Otro",
    };
    return translations[category] || category;
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <PageHeader
        title={`¡Hola, ${currentUser?.displayName?.split(" ")[0] || "Usuario"}!`}
        subtitle="Gestiona tus finanzas"
        rightAction={{
          icon: balanceVisible ? "eye-outline" : "eye-off-outline",
          onPress: toggleBalanceVisibility,
        }}
      />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refreshData} />
        }
      >
        {/* Balance Card */}
        <View style={[styles.balanceCard, { backgroundColor: colors.primary }]}>
          <Text style={styles.balanceLabel}>Balance total</Text>
          <Text style={styles.balanceAmount}>
            {formatAmount(summary.balance)}
          </Text>
          <View style={styles.balanceDetails}>
            <View style={styles.balanceItem}>
              <Ionicons name="trending-up" size={16} color="#fff" />
              <Text style={styles.balanceText}>
                Ingresos: {formatAmount(summary.totalIncome)}
              </Text>
            </View>
            <View style={styles.balanceItem}>
              <Ionicons name="trending-down" size={16} color="#fff" />
              <Text style={styles.balanceText}>
                Gastos: {formatAmount(summary.totalExpenses)}
              </Text>
            </View>
          </View>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={[styles.summaryCard, { backgroundColor: colors.success }]}>
            <Ionicons name="calendar-outline" size={24} color="#fff" />
            <Text style={styles.summaryLabel}>Ahorro del Mes</Text>
            <Text style={styles.summaryAmount}>
              {formatAmount(summary.monthSavings)}
            </Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: colors.error }]}>
            <Ionicons name="cash-outline" size={24} color="#fff" />
            <Text style={styles.summaryLabel}>Gastos del Mes</Text>
            <Text style={styles.summaryAmount}>
              {formatAmount(summary.monthExpenses)}
            </Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Acciones Rápidas</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.surface }]}
              onPress={navigateToAddIncome}
            >
              <View style={[styles.actionIcon, { backgroundColor: colors.successLight }]}>
                <Ionicons name="add" size={28} color={colors.success} />
              </View>
              <Text style={[styles.actionText, { color: colors.text }]}>Agregar Ingreso</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.surface }]}
              onPress={navigateToAddExpense}
            >
              <View style={[styles.actionIcon, { backgroundColor: colors.errorLight }]}>
                <Ionicons name="remove" size={28} color={colors.error} />
              </View>
              <Text style={[styles.actionText, { color: colors.text }]}>Registrar Gasto</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.surface }]}
              onPress={navigateToBudget}
            >
              <View style={[styles.actionIcon, { backgroundColor: colors.infoLight }]}>
                <Ionicons name="wallet-outline" size={24} color={colors.info} />
              </View>
              <Text style={[styles.actionText, { color: colors.text }]}>Presupuesto</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.surface }]}
              onPress={navigateToReports}
            >
              <View style={[styles.actionIcon, { backgroundColor: colors.warningLight }]}>
                <Ionicons
                  name="stats-chart-outline"
                  size={24}
                  color={colors.warning}
                />
              </View>
              <Text style={[styles.actionText, { color: colors.text }]}>Estadísticas</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Transactions List */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Transacciones Recientes</Text>
          {transactions.length === 0 ? (
            <EmptyState
              icon="receipt-outline"
              title="No hay transacciones aún"
              description="Comienza agregando tu primer ingreso o gasto"
              actionLabel="Agregar transacción"
              onAction={navigateToAddExpense}
            />
          ) : (
            transactions.map((transaction: Transaction) => (
              <TransactionCard
                key={transaction.id}
                id={transaction.id}
                type={transaction.type}
                category={formatCategoryName(transaction.category)}
                description={transaction.description}
                amount={transaction.amount}
                date={transaction.date}
                categoryColor={transaction.type === 'income' ? colors.success : colors.error}
                onPress={() => navigateToTransactionDetail(transaction.id)}
                formatRelativeDate={formatDate}
              />
            ))
          )}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  balanceCard: {
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 16,
  },
  balanceLabel: {
    color: "#fff",
    fontSize: 14,
    opacity: 0.9,
    marginBottom: 8,
  },
  balanceAmount: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 16,
  },
  balanceDetails: {
    flexDirection: "row",
    gap: 24,
  },
  balanceItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  balanceText: {
    color: "#fff",
    fontSize: 12,
  },
  summaryContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
  },
  summaryLabel: {
    color: "#fff",
    fontSize: 12,
    marginTop: 8,
    marginBottom: 4,
  },
  summaryAmount: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionButton: {
    width: "48%",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    textAlign: "center",
    fontWeight: "500",
  },
  bottomSpacing: {
    height: 20,
  },
});
