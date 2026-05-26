import { StyleSheet, Dimensions } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, COMPONENTS, BORDER_RADIUS, GLOBAL_STYLES } from './theme';

const { height } = Dimensions.get('window');

export const BookingStatusScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.XL,
  },

  statusIconContainer: {
    width: 150,
    height: 150,
    borderRadius: BORDER_RADIUS.CIRCLE,
    backgroundColor: COLORS.PRIMARY_MEDIUM,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.XXL,
    borderWidth: 5,
    borderColor: COLORS.ACCENT_GOLD,
  },

  statusIcon: {
    fontSize: 80,
    color: COLORS.ACCENT_GOLD,
  },

  // Success
  successTitle: {
    fontSize: TYPOGRAPHY.SIZE_H1,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SERIF,
    color: COLORS.ACCENT_TURQUOISE,
    textAlign: 'center',
    marginBottom: SPACING.MD,
  },

  successMessage: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    color: COLORS.PRIMARY_LIGHT,
    textAlign: 'center',
    marginBottom: SPACING.XXL,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
  },

  // Error
  errorIconContainer: {
    borderColor: COLORS.ACCENT_RED,
  },
  errorIcon: {
    color: COLORS.ACCENT_RED,
  },
  errorTitle: {
    color: COLORS.ACCENT_RED,
  },

  // Button
  button: {
    ...COMPONENTS.BUTTON_PRIMARY,
    width: '80%',
  },
  buttonText: {
    ...GLOBAL_STYLES.BUTTON_TEXT_PRIMARY,
    textAlign: 'center',
  },

  // Booking Details
  detailsSnippet: {
    ...COMPONENTS.CARD,
    width: '100%',
    padding: SPACING.MD,
    marginTop: SPACING.XL,
  },
  detailsText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.NEUTRAL_LIGHT,
    textAlign: 'center',
  },
});
