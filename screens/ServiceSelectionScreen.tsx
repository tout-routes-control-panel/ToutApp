import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../styles/theme';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ServiceSelection'
>;

const SERVICES = [
  { id: 'Economy', name_en: 'Economy', name_ar: 'اقتصادي' },
  { id: 'Medical', name_en: 'Medical', name_ar: 'طبي' },
  { id: 'SchoolTrips', name_en: 'School Trips', name_ar: 'رحلات مدرسية' },
  { id: 'Luxury', name_en: 'Luxury', name_ar: 'فاخر' },
  { id: 'Scooter', name_en: 'Scooter', name_ar: 'سكوتر' },
  { id: 'BookCaptain', name_en: 'Book a Captain', name_ar: 'احجز كابتن' },
  { id: 'PackageDelivery', name_en: 'Package Delivery', name_ar: 'توصيل طرود' },
];

const ServiceSelectionScreen: React.FC<Props> = ({ navigation, route }) => {
  const { token, governorate, userData, category } = route.params;

  const [selectedLanguage, setSelectedLanguage] = useState(route.params?.selectedLanguage || 'English');

  const getText = (en: string, ar: string) =>
    selectedLanguage === 'Arabic' ? ar : en;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Bar with Logo and Language Toggle */}
      <View style={styles.topBar}>
        <Image
          source={require('../assets/images/tout-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.languageToggleContainer}>
          <TouchableOpacity
            style={[
              styles.languageButton,
              selectedLanguage === 'English' && styles.selectedLanguageButton,
            ]}
            onPress={() => setSelectedLanguage('English')}
          >
            <Text style={styles.languageButtonText}>EN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.languageButton,
              selectedLanguage === 'Arabic' && styles.selectedLanguageButton,
            ]}
            onPress={() => setSelectedLanguage('Arabic')}
          >
            <Text style={styles.languageButtonText}>AR</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {getText('Choose Service Type', 'اختر نوع الرحلة')}
        </Text>
        <Text style={styles.headerSubtitle}>
          {getText(`Selected Category: ${category}`, `الفئة المختارة: ${category}`)}
        </Text>
      </View>

      {SERVICES.map(service => (
        <TouchableOpacity
          key={service.id}
          style={styles.button}
          onPress={() =>
  navigation.navigate('UserDashboard', {
    selectedLanguage,
    token,
    userData,
  })
}
        >
          <Text style={styles.text}>
            {getText(service.name_en, service.name_ar)}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default ServiceSelectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
  },
  contentContainer: {
    paddingHorizontal: SPACING.LG,
    paddingTop: SPACING.XL,
    paddingBottom: SPACING.XXL,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.LG,
    paddingTop: SPACING.MD,
    marginBottom: SPACING.LG,
  },
  logo: {
    width: 100,
    height: 50,
  },
  languageToggleContainer: {
    flexDirection: 'row',
    borderRadius: BORDER_RADIUS.SM,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.ACCENT_GOLD,
  },
  languageButton: {
    paddingVertical: SPACING.SM,
    paddingHorizontal: SPACING.MD,
    backgroundColor: COLORS.PRIMARY_MEDIUM,
  },
  selectedLanguageButton: {
    backgroundColor: COLORS.ACCENT_GOLD,
  },
  languageButtonText: {
    color: COLORS.PRIMARY_LIGHT,
    fontWeight: 'bold',
  },
  header: {
    marginBottom: SPACING.XXL,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.SIZE_H2,
    fontWeight: '700',
    color: COLORS.PRIMARY_LIGHT,
    marginBottom: SPACING.SM,
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.NEUTRAL_LIGHT,
    textAlign: 'center',
    marginTop: SPACING.SM,
  },
  button: {
    backgroundColor: COLORS.ACCENT_GOLD,
    padding: SPACING.MD,
    borderRadius: BORDER_RADIUS.LG,
    marginBottom: SPACING.MD,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.ACCENT_GOLD,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  text: {
    color: COLORS.PRIMARY_DARK,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: TYPOGRAPHY.SIZE_H5,
  },
});
