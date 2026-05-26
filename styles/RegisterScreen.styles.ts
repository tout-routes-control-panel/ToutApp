import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, COMPONENTS } from './theme';

export const RegisterScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
    padding: SPACING.LG,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: SPACING.XL,
  },
  header: {
    marginBottom: SPACING.XL,
    alignItems: 'center',
  },
  title: {
    fontSize: TYPOGRAPHY.SIZE_H1,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SERIF,
    color: COLORS.PRIMARY_LIGHT,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  input: {
    ...COMPONENTS.INPUT_FIELD,
    marginBottom: SPACING.MD,
  },
  // Specific style for Captain's vehicle type selection
  vehicleTypeContainer: {
    marginBottom: SPACING.MD,
  },
  vehicleTypeLabel: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.NEUTRAL_LIGHT,
    marginBottom: SPACING.SM,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
  },
  vehicleTypePicker: {
    backgroundColor: COLORS.PRIMARY_MEDIUM,
    borderRadius: COMPONENTS.INPUT_FIELD.borderRadius,
    color: COLORS.PRIMARY_LIGHT,
    height: 50, // Standard height for input fields
  },
  registerButton: {
    ...COMPONENTS.BUTTON_PRIMARY,
    marginTop: SPACING.LG,
  },
  registerButtonText: {
    ...StyleSheet.flatten(COMPONENTS.BUTTON_PRIMARY.text),
    textAlign: 'center',
  },
  loginLink: {
    marginTop: SPACING.XL,
    alignItems: 'center',
  },
  loginText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.NEUTRAL_LIGHT,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
  },
  loginLinkText: {
    color: COLORS.ACCENT_GOLD,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
  },
});