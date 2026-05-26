import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { GovernorateSelectionScreenStyles as styles } from '../styles/GovernorateSelectionScreen.styles';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'GovernorateSelection'
>;

interface Governorate {
  id: string;
  name_en: string;
  name_ar: string;
}

const GOVERNORATES: Governorate[] = [
  { id: '1', name_en: 'Cairo', name_ar: 'القاهرة' },
  { id: '2', name_en: 'Giza', name_ar: 'الجيزة' },
  { id: '3', name_en: 'Alexandria', name_ar: 'الإسكندرية' },
  { id: '4', name_en: 'Asyut', name_ar: 'أسيوط' },
  { id: '5', name_en: 'Red Sea', name_ar: 'البحر الأحمر' },
  { id: '6', name_en: 'South Sinai', name_ar: 'جنوب سيناء' },
];

const GovernorateSelectionScreen: React.FC<Props> = ({ navigation, route }) => {
  const { selectedLanguage, userData, token } = route.params;

  const [selectedGovernorate, setSelectedGovernorate] = useState<Governorate | null>(null);

  const getText = (en: string, ar: string) =>
    selectedLanguage === 'Arabic' ? ar : en;

  const handleContinue = () => {
    if (!selectedGovernorate) return;

    navigation.navigate('ServiceSelection', {
      selectedLanguage,
      token,
      userData,
      governorate: selectedGovernorate.name_en,
      category: '',
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.header}>
          {getText('Select Governorate', 'اختر المحافظة')}
        </Text>

        <FlatList
          data={GOVERNORATES}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.item,
                selectedGovernorate?.id === item.id && styles.selectedItem,
              ]}
              onPress={() => setSelectedGovernorate(item)}
            >
              <Text
                style={[
                  styles.title,
                  selectedGovernorate?.id === item.id && styles.selectedTitle,
                ]}
              >
                {getText(item.name_en, item.name_ar)}
              </Text>
            </TouchableOpacity>
          )}
        />

        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedGovernorate && styles.disabledButton,
          ]}
          disabled={!selectedGovernorate}
          onPress={handleContinue}
        >
          <Text style={styles.continueText}>
            {getText('Continue', 'متابعة')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default GovernorateSelectionScreen;