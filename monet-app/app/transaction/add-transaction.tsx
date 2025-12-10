// app/transaction/add-transaction.tsx
import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemedView } from "@/components/themed-view";
import { useAddTransactionViewModel } from "@/src/viewmodels/tabs/transactions/useAddTransactionViewModel";
import { useTheme } from "@/src/context/ThemeContext";

export default function AddTransactionScreen() {
  const { colors } = useTheme();
  const {
    type,
    amount,
    description,
    setDescription,
    selectedCategory,
    categories,
    loading,
    handleTypeChange,
    handleAmountChange,
    handleCategorySelect,
    handleSave,
    handleClose,
  } = useAddTransactionViewModel();

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <TouchableOpacity
            onPress={handleClose}
            style={styles.headerButton}
            disabled={loading}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Nueva Transacción</Text>
          <View style={styles.headerButton} />
        </View>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Content */}
          <View style={styles.content}>
            {/* Tipo */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Tipo</Text>
              <View style={styles.typeContainer}>
                <TouchableOpacity
                  style={[
                    styles.typeButton,
                    { backgroundColor: type === "expense" ? colors.error : colors.surface, borderColor: type === "expense" ? colors.error : colors.border },
                    type === "expense" && styles.typeButtonActiveExpense,
                  ]}
                  onPress={() => handleTypeChange("expense")}
                  disabled={loading}
                >
                  <Ionicons
                    name="remove-circle-outline"
                    size={24}
                    color={type === "expense" ? "#fff" : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.typeButtonText,
                      { color: type === "expense" ? "#fff" : colors.text },
                      type === "expense" && styles.typeButtonTextActive,
                    ]}
                  >
                    Gasto
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.typeButton,
                    { backgroundColor: type === "income" ? colors.success : colors.surface, borderColor: type === "income" ? colors.success : colors.border },
                    type === "income" && styles.typeButtonActiveIncome,
                  ]}
                  onPress={() => handleTypeChange("income")}
                  disabled={loading}
                >
                  <Ionicons
                    name="add-circle-outline"
                    size={24}
                    color={type === "income" ? "#fff" : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.typeButtonText,
                      { color: type === "income" ? "#fff" : colors.text },
                      type === "income" && styles.typeButtonTextActive,
                    ]}
                  >
                    Ingreso
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Monto */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Monto</Text>
              <View style={[styles.amountContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.amountSymbol, { color: colors.text }]}>$</Text>
                <TextInput
                  style={[styles.amountInput, { color: colors.text }]}
                  value={amount}
                  onChangeText={handleAmountChange}
                  keyboardType="decimal-pad"
                  placeholder="0"
                  placeholderTextColor={colors.textTertiary}
                  editable={!loading}
                />
                <Text style={[styles.currencyLabel, { color: colors.textSecondary }]}>COP</Text>
              </View>
            </View>

            {/* Descripción */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Descripción</Text>
              <TextInput
                style={[styles.descriptionInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]}
                value={description}
                onChangeText={setDescription}
                placeholder={
                  type === "income"
                    ? "¿De dónde proviene el ingreso?"
                    : "¿En qué gastaste?"
                }
                placeholderTextColor={colors.textTertiary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                editable={!loading}
              />
            </View>

            {/* Categoría - Solo mostrar si es gasto */}
            {type === "expense" && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Categoría</Text>
                <View style={styles.categoriesContainer}>
                  {categories.map((category) => (
                    <TouchableOpacity
                      key={category.name}
                      style={[
                        styles.categoryButton,
                        { backgroundColor: category.color },
                        selectedCategory === category.name &&
                          styles.categoryButtonSelected,
                      ]}
                      onPress={() => handleCategorySelect(category.name)}
                      disabled={loading}
                    >
                      <Text style={styles.categoryButtonText}>
                        {category.displayName}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Info adicional para ingresos */}
            {type === "income" && (
              <View style={[styles.infoBox, { backgroundColor: colors.successLight }]}>
                <Ionicons
                  name="information-circle-outline"
                  size={20}
                  color={colors.success}
                />
                <Text style={[styles.infoText, { color: colors.success }]}>
                  Los ingresos no requieren categoría. Se registrarán
                  automáticamente.
                </Text>
              </View>
            )}
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.cancelButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={handleClose}
              disabled={loading}
            >
              <Text style={[styles.cancelButtonText, { color: colors.text }]}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.createButton, { backgroundColor: colors.primary }, loading && styles.createButtonDisabled]}
              onPress={handleSave}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <>
                  <Ionicons name="checkmark-circle" size={20} color="#fff" />
                  <Text style={styles.createButtonText}>Guardar</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.bottomSpacing} />
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerButton: {
    padding: 4,
    width: 32,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1F2937",
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
  },
  typeContainer: {
    flexDirection: "row",
    gap: 12,
  },
  typeButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
  },
  typeButtonActiveExpense: {
    backgroundColor: "#EF4444",
  },
  typeButtonActiveIncome: {
    backgroundColor: "#10B981",
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  typeButtonTextActive: {
    color: "#fff",
  },
  amountContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  amountSymbol: {
    fontSize: 40,
    fontWeight: "bold",
    marginRight: 8,
  },
  amountInput: {
    fontSize: 40,
    fontWeight: "bold",
    minWidth: 100,
    textAlign: "left",
  },
  currencyLabel: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 8,
  },
  descriptionInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    minHeight: 100,
    textAlignVertical: "top",
  },
  categoriesContainer: {
    justifyContent: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "transparent",
  },
  categoryButtonSelected: {
    borderColor: "#1F2937",
    borderWidth: 2,
  },
  categoryEmoji: {
    fontSize: 18,
  },
  categoryButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: 32,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  createButton: {
    flex: 1,
    flexDirection: "row",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  createButtonDisabled: {
    opacity: 0.5,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  bottomSpacing: {
    height: 40,
  },
});
