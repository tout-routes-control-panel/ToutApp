import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, TYPOGRAPHY, SPACING, COMPONENTS, BORDER_RADIUS, GLOBAL_STYLES } from '../styles/theme';

const pharaohHead = require('../assets/lottie/images/pharaoh-head.png');


interface UserAuthSelectionScreenProps {
  navigation: any;
  route: any;
}

const UserAuthSelectionScreen: React.FC<UserAuthSelectionScreenProps> = ({
  navigation,
  route,
}) => {
  const { selectedLanguage } = route.params || { selectedLanguage: 'English' };

  const handleAuthSelect = (authType: string) => {
    navigation.navigate(authType, { selectedLanguage, userType: 'User' });
  };

  const getText = (en: string, ar: string) => selectedLanguage === 'Arabic' ? ar : en;

  return (
    <LinearGradient colors={[COLORS.PRIMARY_DARK, COLORS.PRIMARY_MEDIUM]} style={styles.container}>
      {/* Full Screen Pharaoh Background */}
      <Image
        source={pharaohHead}
        style={styles.backgroundPharaoh}
        accessible={false}
      />

      {/* Language Toggle */}
      <View style={styles.languageToggle}>
        <TouchableOpacity
          style={[styles.languageToggleButton, selectedLanguage === 'English' && styles.activeLanguage]}
        >
          <Text style={[GLOBAL_STYLES.BUTTON_TEXT_PRIMARY, selectedLanguage === 'English' && styles.activeLanguageText]}>
            EN
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.languageToggleButton, selectedLanguage === 'Arabic' && styles.activeLanguage]}
        >
          <Text style={[GLOBAL_STYLES.BUTTON_TEXT_PRIMARY, selectedLanguage === 'Arabic' && styles.activeLanguageText]}>
            AR
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.contentContainer}>
        <Text style={GLOBAL_STYLES.TEXT_H1}>
          {getText('User Access', 'دخول المستخدم')}
        </Text>

        <View style={styles.authContainer}>
          <TouchableOpacity style={styles.authButton} onPress={() => handleAuthSelect('UserRegister')}>
            <Text style={GLOBAL_STYLES.BUTTON_TEXT_PRIMARY}>{getText('Register', 'تسجيل جديد')}</Text>
            <Text style={styles.authSubtext}>{getText('Create new user account', 'إنشاء حساب مستخدم جديد')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.authButton} onPress={() => handleAuthSelect('UserLogin')}>
            <Text style={GLOBAL_STYLES.BUTTON_TEXT_SECONDARY}>{getText('Login', 'تسجيل الدخول')}</Text>
            <Text style={styles.authSubtext}>{getText('Access existing account', 'الدخول للحساب الموجود')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  /* FULL SCREEN PHARAOH */
  backgroundPharaoh: {
    position: 'absolute',
    width: width,
    height: height,
    top: 0,
    left: 0,
    resizeMode: 'cover',
    opacity: 0.25,
  },

  /* LANGUAGE TOGGLE */
  languageToggle: {
    position: 'absolute',
    top: SPACING.XL,
    right: SPACING.LG,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 215, 0, 0.18)',
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.SM,
  },
  languageToggleButton: {
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
    borderRadius: BORDER_RADIUS.MD,
    alignItems: 'center',
  },
  activeLanguage: {
    backgroundColor: COLORS.ACCENT_GOLD,
  },
  activeLanguageText: {
    color: COLORS.PRIMARY_DARK,
  },

  /* MAIN CONTENT */
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.XL,
  },

  /* AUTH BUTTONS */
  authContainer: {
    width: '100%',
    alignItems: 'center',
  },
  authButton: {
    ...COMPONENTS.BUTTON_PRIMARY,
    width: '80%',
    alignItems: 'center',
    marginVertical: SPACING.LG,
  },
  authSubtext: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
    color: COLORS.PRIMARY_LIGHT,
    textAlign: 'center',
    opacity: 0.8,
    marginTop: SPACING.SM,
  },
});

export default UserAuthSelectionScreen;
