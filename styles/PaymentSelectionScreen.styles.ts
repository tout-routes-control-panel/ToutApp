import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, COMPONENTS, BORDER_RADIUS } from './theme';

export const PaymentSelectionScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
    padding: SPACING.MD,
  },

  /* Logo */
  logoContainer: {
    alignItems: 'center',
    marginVertical: SPACING.MD,
  },
  logoImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },

  /* Header / Titles */
  header: {
    marginBottom: SPACING.LG,
  },
  title: {
    fontSize: TYPOGRAPHY.SIZE_H1,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SERIF,
    color: COLORS.PRIMARY_LIGHT,
    marginBottom: SPACING.SM,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    color: COLORS.ACCENT_TURQUOISE,
    textAlign: 'center',
    marginBottom: SPACING.MD,
  },

  /* Language Toggle */
  languageToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: SPACING.MD,
  },
  languageToggleButton: {
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
    borderRadius: BORDER_RADIUS.SM,
    marginHorizontal: SPACING.XS,
    backgroundColor: COLORS.PRIMARY_DARK,
  },
  activeLanguage: {
    backgroundColor: COLORS.ACCENT_GOLD,
  },
  languageToggleText: {
    color: COLORS.PRIMARY_LIGHT,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
  },
  activeLanguageText: {
    color: COLORS.PRIMARY_DARK,
  },

  /* Scroll */
  scrollContainer: {
    paddingBottom: SPACING.XL,
  },
  contentContainer: {
    flex: 1,
  },

  /* Booking Summary */
  bookingSummary: {
    ...COMPONENTS.CARD,
    marginBottom: SPACING.LG,
  },
  summaryTitle: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
    marginBottom: SPACING.SM,
    color: COLORS.PRIMARY_LIGHT,
  },
  summaryText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.PRIMARY_LIGHT,
    marginBottom: SPACING.XS,
  },
  summaryPrice: {
    fontSize: TYPOGRAPHY.SIZE_H2,
    color: COLORS.ACCENT_GOLD,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
    marginTop: SPACING.SM,
  },

  /* Payment Options */
  paymentContainer: {
    marginBottom: SPACING.LG,
  },
  paymentTitle: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    color: COLORS.PRIMARY_LIGHT,
    marginBottom: SPACING.SM,
  },
  paymentOption: {
    ...COMPONENTS.CARD,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.SM,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPaymentOption: {
    borderColor: COLORS.ACCENT_GOLD,
  },
  paymentOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    fontSize: 22,
    marginRight: SPACING.SM,
  },
  paymentText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.PRIMARY_LIGHT,
  },
  selectedIcon: {
    fontSize: 18,
  },

  /* Confirm Button */
  confirmButton: {
    ...COMPONENTS.BUTTON_PRIMARY,
    marginTop: SPACING.MD,
  },
  disabledButton: {
    opacity: 0.6,
  },
  confirmButtonText: {
    ...StyleSheet.flatten(COMPONENTS.BUTTON_PRIMARY.text),
  },

  /* InstaPay Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  instaPayModalContent: {
    width: '90%',
    backgroundColor: COLORS.PRIMARY_LIGHT,
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.LG,
  },
  instaPayTitle: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
    marginBottom: SPACING.MD,
    textAlign: 'center',
  },
  instaPayInfoContainer: {
    marginBottom: SPACING.MD,
  },
  instaPayInfoItem: {
    marginBottom: SPACING.SM,
  },
  instaPayLabel: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
    marginBottom: SPACING.XS,
  },
  copyableField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.SM,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.SM,
    borderColor: COLORS.ACCENT_GOLD,
  },
  instaPayValue: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    flex: 1,
  },
  copyIcon: {
    fontSize: 16,
    marginLeft: SPACING.SM,
  },
  amountContainer: {
    marginTop: SPACING.SM,
  },
  amountLabel: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
  },
  amountValue: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    color: COLORS.ACCENT_GOLD,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
  },
  instaPayInstructions: {
    marginTop: SPACING.MD,
  },
  instructionsTitle: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
    marginBottom: SPACING.XS,
  },
  instructionsText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    lineHeight: 20,
  },
  instaPayModalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.MD,
  },
  instaPayConfirmButton: {
    flex: 1,
    backgroundColor: COLORS.ACCENT_GOLD,
    padding: SPACING.SM,
    borderRadius: BORDER_RADIUS.SM,
    marginRight: SPACING.XS,
  },
  instaPayConfirmText: {
    textAlign: 'center',
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
  },
  instaPayCancelButton: {
    flex: 1,
    backgroundColor: COLORS.ACCENT_GOLD,
    padding: SPACING.SM,
    borderRadius: BORDER_RADIUS.SM,
    marginLeft: SPACING.XS,
  },
  instaPayCancelText: {
    textAlign: 'center',
    color: COLORS.PRIMARY_LIGHT,
    fontWeight: TYPOGRAPHY.WEIGHT_BOLD,
  },
});
