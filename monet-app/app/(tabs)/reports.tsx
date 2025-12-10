// app/(tabs)/reports.tsx
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemedView } from "@/components/themed-view";
import { PageHeader, EmptyState } from "@/components/ui";
import { useReportsViewModel } from "@/src/viewmodels/tabs/reports/useReportsViewModel";
import { formatCurrency } from "@/src/utils/currency";
import { useTheme } from "@/src/context/ThemeContext";

export default function ReportsScreen() {
  const { colors } = useTheme();
  const {
    selectedPeriod,
    reportData,
    loading,
    handlePeriodChange,
    getPeriodLabel,
    getAverageText,
    refreshData,
  } = useReportsViewModel();

  // Calcular el valor máximo para el gráfico
  const maxValue = reportData?.chartData
    ? Math.max(
        ...reportData.chartData.map((d) => Math.max(d.income, d.expense)),
        1
      )
    : 1;

  return (
    <ThemedView style={styles.container}>
      <PageHeader
        title="Reportes"
        subtitle="Análisis de tus finanzas"
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refreshData} />
        }
      >
        {/* Period Selector */}
        <View style={[styles.periodSelector, { backgroundColor: colors.surface }]}>
          <TouchableOpacity
            style={[
              styles.periodButton,
              { backgroundColor: selectedPeriod === "week" ? colors.primary : colors.surface, borderColor: colors.border },
              selectedPeriod === "week" && styles.periodButtonActive,
            ]}
            onPress={() => handlePeriodChange("week")}
          >
            <Text
              style={[
                styles.periodText,
                { color: selectedPeriod === "week" ? '#FFFFFF' : colors.text },
                selectedPeriod === "week" && styles.periodTextActive,
              ]}
            >
              Semana
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodButton,
              { backgroundColor: selectedPeriod === "month" ? colors.primary : colors.surface, borderColor: colors.border },
              selectedPeriod === "month" && styles.periodButtonActive,
            ]}
            onPress={() => handlePeriodChange("month")}
          >
            <Text
              style={[
                styles.periodText,
                { color: selectedPeriod === "month" ? '#FFFFFF' : colors.text },
                selectedPeriod === "month" && styles.periodTextActive,
              ]}
            >
              Mes
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodButton,
              { backgroundColor: selectedPeriod === "year" ? colors.primary : colors.surface, borderColor: colors.border },
              selectedPeriod === "year" && styles.periodButtonActive,
            ]}
            onPress={() => handlePeriodChange("year")}
          >
            <Text
              style={[
                styles.periodText,
                { color: selectedPeriod === "year" ? '#FFFFFF' : colors.text },
                selectedPeriod === "year" && styles.periodTextActive,
              ]}
            >
              Año
            </Text>
          </TouchableOpacity>
        </View>

        {loading && !reportData ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Cargando reporte...</Text>
          </View>
        ) : !reportData ? (
          <EmptyState
            icon="bar-chart-outline"
            title="No hay datos"
            description="Agrega transacciones para ver tu reporte"
          />
        ) : (
          <>
            {/* Financial Summary */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Resumen Financiero</Text>
              <View style={styles.summaryCards}>
                <View style={[styles.summaryCard, { backgroundColor: colors.surface }]}>
                  <View
                    style={[styles.summaryIcon, { backgroundColor: colors.successLight }]}
                  >
                    <Ionicons name="trending-up" size={24} color={colors.success} />
                  </View>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Flujo de Caja</Text>
                  <Text
                    style={[
                      styles.summaryAmount,
                      {
                        color:
                          reportData.summary.netCashFlow >= 0
                            ? colors.success
                            : colors.error,
                      },
                    ]}
                  >
                    {reportData.summary.netCashFlow >= 0 ? "+" : ""}
                    {formatCurrency(reportData.summary.netCashFlow)}
                  </Text>
                </View>
                <View style={[styles.summaryCard, { backgroundColor: colors.surface }]}>
                  <View
                    style={[styles.summaryIcon, { backgroundColor: colors.infoLight }]}
                  >
                    <Ionicons name="wallet-outline" size={24} color={colors.info} />
                  </View>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Tasa de Ahorro</Text>
                  <Text style={[styles.summaryAmount, { color: colors.info }]}>
                    {reportData.summary.savingsRate}%
                  </Text>
                </View>
              </View>
            </View>

            {/* Income vs Expenses Chart */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Ingresos vs Gastos</Text>
              <View style={styles.legend}>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, { backgroundColor: colors.success }]}
                  />
                  <Text style={[styles.legendText, { color: colors.textSecondary }]}>Ingresos</Text>
                </View>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, { backgroundColor: colors.error }]}
                  />
                  <Text style={[styles.legendText, { color: colors.textSecondary }]}>Gastos</Text>
                </View>
              </View>

              <View style={[styles.chartContainer, { backgroundColor: colors.surface }]}>
                {reportData.chartData.map((data, index) => (
                  <View key={index} style={styles.chartColumn}>
                    <View style={styles.barsContainer}>
                      <View
                        style={[
                          styles.bar,
                          { backgroundColor: colors.success },
                          {
                            height: `${(data.income / maxValue) * 100}%`,
                            minHeight: data.income > 0 ? 4 : 0,
                          },
                        ]}
                      />
                      <View
                        style={[
                          styles.bar,
                          { backgroundColor: colors.error },
                          {
                            height: `${(data.expense / maxValue) * 100}%`,
                            minHeight: data.expense > 0 ? 4 : 0,
                          },
                        ]}
                      />
                    </View>
                    <Text style={[styles.chartLabel, { color: colors.textSecondary }]}>{data.label}</Text>
                  </View>
                ))}
              </View>
              <View style={[styles.chartFooter, { backgroundColor: colors.surface }]}>
                <Text style={[styles.chartFooterText, { color: colors.textSecondary }]}>{getAverageText()}</Text>
              </View>
            </View>

            {/* Expenses by Category */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Gastos por categoría</Text>
              <View style={[styles.totalCard, { backgroundColor: colors.surface }]}>
                <Text style={[styles.totalAmount, { color: colors.text }]}>
                  {formatCurrency(reportData.summary.totalExpense)}
                </Text>
                <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>
                  Total gastado {getPeriodLabel(selectedPeriod).toLowerCase()}
                </Text>
              </View>

              {reportData.categoryExpenses.length === 0 ? (
                <View style={styles.emptyCategories}>
                  <Ionicons
                    name="pie-chart-outline"
                    size={48}
                    color={colors.textTertiary}
                  />
                  <Text style={[styles.emptyCategoriesText, { color: colors.textSecondary }]}>
                    No hay gastos registrados
                  </Text>
                </View>
              ) : (
                <View style={[styles.categoriesList, { backgroundColor: colors.surface }]}>
                  {reportData.categoryExpenses.map((category, index) => (
                    <View key={index} style={[styles.categoryItem, { borderBottomColor: colors.border }]}>
                      <View style={styles.categoryLeft}>
                        <View
                          style={[
                            styles.categoryIconContainer,
                            { backgroundColor: category.color },
                          ]}
                        ></View>
                        <View style={styles.categoryInfo}>
                          <Text style={[styles.categoryName, { color: colors.text }]}>
                            {category.categoryName}
                          </Text>
                          <Text style={[styles.categoryPercentage, { color: colors.textSecondary }]}>
                            {category.percentage}% del total
                          </Text>
                        </View>
                      </View>
                      <Text style={[styles.categoryAmount, { color: colors.text }]}>
                        {formatCurrency(category.amount)}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </>
        )}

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  periodSelector: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 8,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
  },
  periodButtonActive: {
    backgroundColor: "#10B981",
  },
  periodText: {
    fontSize: 14,
    fontWeight: "600",
  },
  periodTextActive: {
    color: "#fff",
  },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 64,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: "#6B7280",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginTop: 16,
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 8,
    textAlign: "center",
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  summaryCards: {
    flexDirection: "row",
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 13,
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 24,
    fontWeight: "bold",
  },
  legend: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 24,
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 14,
  },
  chartContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 200,
    borderRadius: 12,
    padding: 20,
    marginBottom: 8,
  },
  chartColumn: {
    alignItems: "center",
    flex: 1,
  },
  barsContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 150,
    gap: 4,
  },
  bar: {
    width: 20,
    borderRadius: 4,
  },
  chartLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 8,
  },
  chartFooter: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
  },
  chartFooterText: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
  },
  totalCard: {
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  totalAmount: {
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 4,
  },
  totalLabel: {
    fontSize: 14,
  },
  emptyCategories: {
    alignItems: "center",
    paddingVertical: 48,
    borderRadius: 12,
  },
  emptyCategoriesText: {
    marginTop: 12,
    fontSize: 14,
  },
  categoriesList: {
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  categoryLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryIcon: {
    fontSize: 20,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
  },
  categoryPercentage: {
    fontSize: 12,
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 12,
  },
  bottomSpacing: {
    height: 20,
  },
});
