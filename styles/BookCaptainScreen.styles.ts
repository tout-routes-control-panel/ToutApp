import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
import { COLORS, TYPOGRAPHY, SPACING, COMPONENTS, BORDER_RADIUS } from './theme';

export const BookCaptainScreenStyles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingTop: SPACING.XL * 2,
    paddingBottom: SPACING.XL,
    paddingHorizontal: SPACING.LG,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
  },

  // Header / Titles
  title: {
    fontSize: TYPOGRAPHY.SIZE_H1,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SERIF,
    fontWeight: '700',
    color: COLORS.ACCENT_GOLD,
    marginBottom: SPACING.MD,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SERIF,
    fontWeight: '500',
    color: COLORS.ACCENT_GOLD,
    marginBottom: SPACING.LG,
    textAlign: 'center',
    opacity: 0.9,
  },

  // Logo
  logoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.1,
  },
  logoImage: {
    width: width * 0.6,
    height: width * 0.6,
    resizeMode: 'contain',
  },

  // Language Toggle
  languageToggle: {
    position: 'absolute',
    top: SPACING.LG * 3,
    right: SPACING.LG,
    flexDirection: 'row',
    backgroundColor: 'rgba(255,215,0,0.2)',
    borderRadius: 20,
    padding: 5,
    zIndex: 1000,
  },
  languageToggleButton: {
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.SM,
    borderRadius: 15,
  },
  activeLanguage: {
    backgroundColor: COLORS.ACCENT_GOLD,
  },
  languageToggleText: {
    color: COLORS.ACCENT_GOLD,
    fontWeight: '700',
    fontSize: TYPOGRAPHY.SIZE_BODY,
  },
  activeLanguageText: {
    color: COLORS.PRIMARY_DARK,
  },

  // Form / Inputs
  formContainer: {
    width: '100%',
    alignItems: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: SPACING.LG,
  },
  inputLabel: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
    fontWeight: '600',
    color: COLORS.ACCENT_GOLD,
    marginBottom: SPACING.SM,
  },
  input: {
    backgroundColor: 'rgba(255,215,0,0.9)',
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.MD,
    borderRadius: BORDER_RADIUS.MD,
    width: '100%',
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.PRIMARY_DARK,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },

  // Info Section
  infoContainer: {
    backgroundColor: 'rgba(255,215,0,0.2)',
    padding: SPACING.LG,
    borderRadius: BORDER_RADIUS.MD,
    marginBottom: SPACING.XL,
    width: '100%',
  },
  infoTitle: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
    fontWeight: '600',
    color: COLORS.ACCENT_GOLD,
    marginBottom: SPACING.SM,
    textAlign: 'center',
  },
  infoText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
    color: COLORS.ACCENT_GOLD,
    lineHeight: 20,
  },

  // Buttons
  button: {
    ...COMPONENTS.BUTTON_PRIMARY,
    marginTop: SPACING.LG,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
    fontWeight: '600',
    color: COLORS.PRIMARY_DARK,
    textAlign: 'center',
  },
});
