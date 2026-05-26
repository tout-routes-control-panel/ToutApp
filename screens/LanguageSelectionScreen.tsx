// screens/LanguageSelectionScreen.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Image, StatusBar, Dimensions } from 'react-native';

// ✅ Import the styles properly
import { LanguageSelectionScreenStyles as styles } from '../styles/LanguageSelectionScreen.styles';

const pharaohHead = require('../assets/lottie/images/pharaoh-head.png');

interface LanguageSelectionScreenProps {
  navigation: any;
}

const { width, height } = Dimensions.get('window');

const LanguageSelectionScreen: React.FC<LanguageSelectionScreenProps> = ({ navigation }) => {
  const handleLanguageSelect = (language: string) => {
    navigation.navigate('UserTypeSelection', { selectedLanguage: language });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* Full-screen Background */}
      <Image source={pharaohHead} style={[styles.backgroundImage, { width, height }]} />

      {/* Content */}
      <View style={styles.contentContainer}>
        <Text style={styles.title}>Select Your Language</Text>
        <Text style={styles.subtitle}>اختر اللغة</Text>

        <View style={styles.languageContainer}>
          <TouchableOpacity
            style={[styles.languageButton, { backgroundColor: '#FFFFFF' }]}
            onPress={() => handleLanguageSelect('English')}
          >
            <Text style={[styles.languageText, { color: '#FF0000' }]}>English</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.languageButton, { backgroundColor: '#000000' }]}
            onPress={() => handleLanguageSelect('Arabic')}
          >
            <Text style={[styles.languageTextArabic, { color: '#FFD700' }]}>العربية</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LanguageSelectionScreen;
