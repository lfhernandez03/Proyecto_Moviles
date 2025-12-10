// app/(tabs)/config.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedView } from '@/components/themed-view';
import { PageHeader } from '@/components/ui';
import { useConfigViewModel } from '@/src/viewmodels/tabs/useSettingsViewModel';
import { useTheme } from '@/src/context/ThemeContext';

export default function ConfigScreen() {
  const {
    currentUser,
    settings,
    loading,
    handleToggleSetting,
    handleLogout,
    handleDeleteAccount,
    handleExportData,
  } = useConfigViewModel();
  
  const { isDarkMode, toggleTheme, colors } = useTheme();

  return (
    <ThemedView style={styles.container}>
      <PageHeader
        title="Configuración"
        subtitle="Personaliza tu experiencia"
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* User Profile */}
        <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
          <View style={styles.profileIconContainer}>
            <Ionicons name="person-circle" size={64} color={colors.primary} />
          </View>
          <Text style={[styles.profileName, { color: colors.text }]}>
            {currentUser?.displayName || 'Usuario'}
          </Text>
          <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>{currentUser?.email}</Text>
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Apariencia</Text>

          <View style={[styles.settingCard, { backgroundColor: colors.surface }]}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
                  <Ionicons 
                    name={isDarkMode ? "moon" : "sunny"} 
                    size={24} 
                    color={colors.primary} 
                  />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Modo oscuro
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Tema oscuro para ambientes con poca luz
                  </Text>
                </View>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
              />
            </View>
          </View>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Notificaciones</Text>

          <View style={[styles.settingCard, { backgroundColor: colors.surface }]}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: colors.infoLight }]}>
                  <Ionicons name="notifications-outline" size={24} color={colors.info} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Notificaciones push
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Recibe alertas importantes
                  </Text>
                </View>
              </View>
              <Switch
                value={settings.pushNotifications}
                onValueChange={() => handleToggleSetting('pushNotifications')}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
              />
            </View>

            <View style={[styles.settingDivider, { backgroundColor: colors.border }]} />

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: colors.warningLight }]}>
                  <Ionicons name="flag-outline" size={24} color={colors.warning} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Objetivos vencidos
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Alerta cuando una meta está por vencer
                  </Text>
                </View>
              </View>
              <Switch
                value={settings.goalDeadlineNotifications}
                onValueChange={() => handleToggleSetting('goalDeadlineNotifications')}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
                disabled={!settings.pushNotifications}
              />
            </View>

            <View style={[styles.settingDivider, { backgroundColor: colors.border }]} />

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: colors.errorLight }]}>
                  <Ionicons name="wallet-outline" size={24} color={colors.error} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Presupuesto excedido
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Notifica cuando superes un límite
                  </Text>
                </View>
              </View>
              <Switch
                value={settings.budgetExceededNotifications}
                onValueChange={() => handleToggleSetting('budgetExceededNotifications')}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
                disabled={!settings.pushNotifications}
              />
            </View>

            <View style={[styles.settingDivider, { backgroundColor: colors.border }]} />

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#EDE9FE' }]}>
                  <Ionicons name="calendar-outline" size={24} color="#8B5CF6" />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Recordatorio diario
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Revisa tus finanzas cada día
                  </Text>
                </View>
              </View>
              <Switch
                value={settings.dailyReminder}
                onValueChange={() => handleToggleSetting('dailyReminder')}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
                disabled={!settings.pushNotifications}
              />
            </View>
          </View>
        </View>

        {/* Privacy Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Privacidad</Text>

          <View style={[styles.settingCard, { backgroundColor: colors.surface }]}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: colors.border }]}>
                  <Ionicons name="eye-off-outline" size={24} color={colors.textSecondary} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Ocultar montos
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Ocultar saldos por defecto
                  </Text>
                </View>
              </View>
              <Switch
                value={settings.hideAmounts}
                onValueChange={() => handleToggleSetting('hideAmounts')}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
              />
            </View>
          </View>
        </View>

        {/* Data Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Datos</Text>

          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: colors.surface }]} 
            onPress={handleExportData}
          >
            <View style={styles.actionLeft}>
              <View style={[styles.actionIcon, { backgroundColor: colors.infoLight }]}>
                <Ionicons name="download-outline" size={24} color={colors.info} />
              </View>
              <View style={styles.actionInfo}>
                <Text style={[styles.actionTitle, { color: colors.text }]}>Exportar datos</Text>
                <Text style={[styles.actionDescription, { color: colors.textSecondary }]}>
                  Descarga tu información en CSV
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Acerca de</Text>

          <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Versión</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>1.0.0</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Desarrollador</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>MONET Team</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.linkButton}>
            <Ionicons name="document-text-outline" size={20} color={colors.textSecondary} />
            <Text style={[styles.linkText, { color: colors.textSecondary }]}>Términos y condiciones</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton}>
            <Ionicons name="shield-checkmark-outline" size={20} color={colors.textSecondary} />
            <Text style={[styles.linkText, { color: colors.textSecondary }]}>Política de privacidad</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton}>
            <Ionicons name="help-circle-outline" size={20} color={colors.textSecondary} />
            <Text style={[styles.linkText, { color: colors.textSecondary }]}>Centro de ayuda</Text>
          </TouchableOpacity>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Zona de peligro</Text>

          <TouchableOpacity
            style={[styles.dangerButton, { backgroundColor: colors.surface, borderColor: colors.error }]}
            onPress={handleLogout}
            disabled={loading}
          >
            <Ionicons name="log-out-outline" size={24} color={colors.error} />
            <Text style={[styles.dangerButtonText, { color: colors.error }]}>Cerrar sesión</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.dangerButton, styles.dangerButtonDelete, { backgroundColor: colors.error }]}
            onPress={handleDeleteAccount}
            disabled={loading}
          >
            <Ionicons name="trash-outline" size={24} color="#fff" />
            <Text style={styles.dangerButtonTextWhite}>Eliminar cuenta</Text>
          </TouchableOpacity>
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 16,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  profileIconContainer: {
    marginBottom: 12,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  settingCard: {
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
  settingDivider: {
    height: 1,
    marginLeft: 72,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  actionInfo: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  actionDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
  infoCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    gap: 12,
  },
  linkText: {
    fontSize: 15,
    color: '#1F2937',
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#EF4444',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 8,
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
  },
  dangerButtonDelete: {
    backgroundColor: '#EF4444',
    borderColor: '#EF4444',
  },
  dangerButtonTextWhite: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  bottomSpacing: {
    height: 40,
  },
});
