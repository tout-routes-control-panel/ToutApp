import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../styles/theme';

interface Service {
  id: string;
  name_en: string;
  name_ar: string;
  description_en: string;
  description_ar: string;
  icon: string;
  type: 'ride' | 'scooter' | 'package' | 'captain';
}

const SERVICES: Service[] = [
  {
    id: '1',
    name_en: 'Economy',
    name_ar: 'علي قد الايد',
    description_en: 'Affordable and efficient rides for everyday use.',
    description_ar: 'رحلات اقتصادية وفعالة للاستخدام اليومي.',
    icon: '💰',
    type: 'ride',
  },
  {
    id: '2',
    name_en: 'Family',
    name_ar: 'توصيله الحبايب',
    description_en: 'Spacious and safe rides for your whole family.',
    description_ar: 'رحلات واسعة وآمنة لجميع أفراد عائلتك.',
    icon: '👨‍👩‍👧‍👦',
    type: 'ride',
  },
  {
    id: '3',
    name_en: 'School Trips',
    name_ar: 'توصيل المدرسه',
    description_en: 'Reliable transportation for school children.',
    description_ar: 'نقل موثوق به لأطفال المدارس.',
    icon: '🏫',
    type: 'ride',
  },
  {
    id: '4',
    name_en: 'Medical',
    name_ar: 'الطاقم الطبي',
    description_en: 'Specialized transport for medical staff and patients.',
    description_ar: 'نقل متخصص للطاقم الطبي والمرضى.',
    icon: '⚕️',
    type: 'ride',
  },
  {
    id: '5',
    name_en: 'Luxury',
    name_ar: 'درجه رجال الاعمال',
    description_en: 'Premium and comfortable rides for business and leisure.',
    description_ar: 'رحلات فاخرة ومريحة لرجال الأعمال والترفيه.',
    icon: '💎',
    type: 'ride',
  },
  {
    id: '6',
    name_en: 'Scooter',
    name_ar: 'سكوتر',
    description_en: 'Fast and efficient scooter rides.',
    description_ar: 'رحلات سكوتر سريعة وفعالة.',
    icon: '🛵',
    type: 'scooter',
  },
  {
    id: '7',
    name_en: 'Package Delivery',
    name_ar: 'توصيل الطرود',
    description_en: 'Safe and quick delivery for your packages.',
    description_ar: 'توصيل آمن وسريع لطرودك.',
    icon: '📦',
    type: 'package',
  },
  {
    id: '8',
    name_en: 'Book a Captain',
    name_ar: 'احجز كابتن',
    description_en: 'Professional driver for your own vehicle.',
    description_ar: 'سائق محترف لسيارتك الخاصة.',
    icon: '👨‍✈️',
    type: 'captain',
  },
];

interface UserServiceSelectionProps {
  navigation: any;
  route: any;
}

const UserServiceSelection: React.FC<UserServiceSelectionProps> = ({
  navigation,
  route,
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState(route.params?.selectedLanguage || 'English');
  const { userData, token, governorate } = route.params || {};

  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const getText = (en: string, ar: string) =>
    selectedLanguage === 'Arabic' ? ar : en;

  const handleContinue = () => {
    if (!selectedService) return;

    const commonParams = {
      selectedLanguage,
      token,
      userData,
      governorate,
      category: selectedService.name_en,
      serviceType: selectedService.type === 'ride' ? 'insideCity' : selectedService.type,
    };

    if (selectedService.type === 'scooter') {
      navigation.navigate('DestinationSelection', {
        ...commonParams,
        vehicleType: 'Scooter',
      });
    } else if (selectedService.type === 'package') {
      navigation.navigate('PackageDetails', commonParams);
    } else if (selectedService.type === 'captain') {
      navigation.navigate('CaptainBookingDetails', commonParams);
    } else {
      navigation.navigate('UserDashboard', {
        ...commonParams,
      });
    }
  };

  const renderServiceItem = ({ item }: { item: Service }) => (
    <TouchableOpacity
      style={[
        styles.serviceCard,
        selectedService?.id === item.id && styles.selectedCard,
      ]}
      onPress={() => setSelectedService(item)}
    >
      <Text style={styles.icon}>{item.icon}</Text>
      <Text
        style={[
          styles.serviceName,
          selectedService?.id === item.id && styles.selectedText,
        ]}
      >
        {getText(item.name_en, item.name_ar)}
      </Text>
      <Text
        style={[
          styles.serviceDescription,
          selectedService?.id === item.id && styles.selectedDescription,
        ]}
      >
        {getText(item.description_en, item.description_ar)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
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

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {getText('Select Service', 'اختر الخدمة')}
        </Text>
        <Text style={styles.headerSubtitle}>
          {getText('Choose your preferred service type', 'اختر نوع الخدمة المفضلة لديك')}
        </Text>
      </View>

      <FlatList
        data={SERVICES}
        renderItem={renderServiceItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        contentContainerStyle={styles.listContainer}
      />

      <TouchableOpacity
        style={[
          styles.continueButton,
          !selectedService && styles.disabledButton,
        ]}
        onPress={handleContinue}
        disabled={!selectedService}
      >
        <Text style={styles.continueButtonText}>
          {getText('Continue', 'متابعة')}
        </Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <View style={styles.divider} />
        <Text style={styles.footerText}>✦</Text>
        <View style={styles.divider} />
      </View>
    </ScrollView>
  );
};

export default UserServiceSelection;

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
  },
  listContainer: {
    marginBottom: SPACING.XL,
  },
  serviceCard: {
    backgroundColor: COLORS.PRIMARY_MEDIUM,
    borderWidth: 2,
    borderColor: COLORS.ACCENT_GOLD,
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.LG,
    marginBottom: SPACING.LG,
    alignItems: 'center',
  },
  selectedCard: {
    backgroundColor: COLORS.ACCENT_GOLD,
    borderColor: COLORS.ACCENT_GOLD,
  },
  icon: {
    fontSize: 40,
    marginBottom: SPACING.MD,
  },
  serviceName: {
    fontSize: TYPOGRAPHY.SIZE_H5,
    fontWeight: '700',
    color: COLORS.ACCENT_GOLD,
    marginBottom: SPACING.SM,
  },
  selectedText: {
    color: COLORS.PRIMARY_DARK,
  },
  serviceDescription: {
    fontSize: TYPOGRAPHY.SIZE_SMALL,
    color: COLORS.NEUTRAL_LIGHT,
    textAlign: 'center',
  },
  selectedDescription: {
    color: COLORS.PRIMARY_DARK,
  },
  continueButton: {
    backgroundColor: COLORS.ACCENT_GOLD,
    borderRadius: BORDER_RADIUS.LG,
    paddingVertical: SPACING.MD,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.XL,
    shadowColor: COLORS.ACCENT_GOLD,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  disabledButton: {
    opacity: 0.5,
  },
  continueButtonText: {
    fontSize: TYPOGRAPHY.SIZE_H4,
    fontWeight: '700',
    color: COLORS.PRIMARY_DARK,
    letterSpacing: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.LG,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.ACCENT_GOLD,
    opacity: 0.3,
  },
  footerText: {
    color: COLORS.ACCENT_GOLD,
    fontSize: TYPOGRAPHY.SIZE_H5,
    marginHorizontal: SPACING.MD,
  },
});