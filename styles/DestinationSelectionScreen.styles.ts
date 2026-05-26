import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, COMPONENTS } from './theme';

export const DestinationSelectionScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
    padding: SPACING.MD,
  },

  header: {
    marginBottom: SPACING.LG,
  },

  title: {
    fontSize: TYPOGRAPHY.SIZE_H1,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SERIF,
    color: COLORS.PRIMARY_LIGHT,
    marginBottom: SPACING.SM,
  },

  // Input fields for From and To locations
  locationInputContainer: {
    ...COMPONENTS.CARD,
    padding: SPACING.MD,
    marginBottom: SPACING.LG,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.SM,
  },

  icon: {
    fontSize: 20,
    marginRight: SPACING.SM,
  },

  fromIcon: {
    color: COLORS.ACCENT_TURQUOISE,
  },

  toIcon: {
    color: COLORS.ACCENT_GOLD,
  },

  locationInput: {
    flex: 1,
    ...COMPONENTS.INPUT_FIELD,
    backgroundColor: COLORS.PRIMARY_DARK,
    borderColor: COLORS.PRIMARY_MEDIUM,
    paddingVertical: SPACING.SM,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.PRIMARY_MEDIUM,
    marginVertical: SPACING.SM,
    marginLeft: SPACING.XL,
  },

  autocompleteContainer: {
    flex: 1,
    zIndex: 1,
  },

  textInputContainer: {
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    borderBottomWidth: 0,
  },

  textInput: {
    ...COMPONENTS.INPUT_FIELD,
    backgroundColor: COLORS.PRIMARY_DARK,
    borderColor: COLORS.PRIMARY_MEDIUM,
    height: 44,
  },

  listView: {
    backgroundColor: COLORS.PRIMARY_MEDIUM,
    borderBottomLeftRadius: COMPONENTS.CARD.borderRadius,
    borderBottomRightRadius: COMPONENTS.CARD.borderRadius,
  },

  savedPlacesContainer: {
    marginTop: SPACING.LG,
  },

  savedPlaceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.MD,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.PRIMARY_MEDIUM,
  },

  savedPlaceText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.PRIMARY_LIGHT,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SANS,
    marginLeft: SPACING.MD,
  },

  // =========================
  // ✅ DRIVER SELECTION ADD-ONS
  // =========================

  distance: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.ACCENT_GOLD,
    fontWeight: '600',
    marginTop: 4,
  },

  price: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.PRIMARY_LIGHT,
    fontWeight: '700',
    marginTop: 2,
  },
});