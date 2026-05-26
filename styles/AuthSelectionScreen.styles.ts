import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
import { COLORS, TYPOGRAPHY, SPACING, COMPONENTS, GLOBAL_STYLES } from './theme';

export const AuthSelectionScreenStyles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
    padding: SPACING.LG,
    justifyContent: 'center',
  },

  // Header
  header: {
    marginBottom: SPACING.XXL,
    alignItems: 'center',
  },
  title: {
    fontSize: TYPOGRAPHY.SIZE_H1,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SERIF,
    fontWeight: '700',
    color: COLORS.PRIMARY_LIGHT,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
    fontWeight: '500',
    color: COLORS.NEUTRAL_LIGHT,
    textAlign: 'center',
    marginTop: SPACING.SM,
  },

  // Buttons container
  buttonContainer: {
    marginTop: SPACING.XL,
    width: '100%',
    alignItems: 'center',
  },

  // Primary action: Login
  loginButton: {
    ...COMPONENTS.BUTTON_PRIMARY,
    width: '80%',
    marginBottom: SPACING.MD,
  },
  loginButtonText: {
    ...GLOBAL_STYLES.BUTTON_TEXT_PRIMARY,
    textAlign: 'center',
  },

  // Secondary action: Register
  registerButton: {
    ...COMPONENTS.BUTTON_SECONDARY,
    width: '80%',
    marginBottom: SPACING.MD,
  },
  registerButtonText: {
    ...GLOBAL_STYLES.BUTTON_TEXT_SECONDARY,
    textAlign: 'center',
  },

  // Tertiary action: Biometric login
  biometricButton: {
    marginTop: SPACING.LG,
    flexDirection: 'row',
    alignItems: 'center',
  },
  biometricIcon: {
    fontSize: 24,
    color: COLORS.ACCENT_GOLD,
    marginRight: SPACING.SM,
  },
  biometricText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
    fontWeight: '500',
    color: COLORS.ACCENT_GOLD,
  },
});
