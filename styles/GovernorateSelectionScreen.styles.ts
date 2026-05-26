import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from './theme';

export const GovernorateSelectionScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
  },

  headerContainer: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1000,
  },

  headerButtonIcon: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    color: COLORS.ACCENT_GOLD,
  },

  contentContainer: {
    paddingTop: 120,
    paddingBottom: 40,
  },

  header: {
    fontSize: TYPOGRAPHY.SIZE_H2,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: SPACING.SM,
    color: COLORS.ACCENT_GOLD,
  },

  list: {
    paddingHorizontal: SPACING.SM,
  },

  item: {
    backgroundColor: '#111',
    paddingVertical: SPACING.SM,
    paddingHorizontal: SPACING.MD,
    marginHorizontal: 5,
    borderRadius: 25,
  },

  selectedItem: {
    backgroundColor: COLORS.ACCENT_GOLD,
  },

  title: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.ACCENT_GOLD,
    fontWeight: '600',
    textAlign: 'center',
  },

  selectedTitle: {
    color: COLORS.PRIMARY_DARK,
  },

  // ✅ FIXED MISSING STYLES
  continueButton: {
    marginTop: 30,
    backgroundColor: COLORS.ACCENT_GOLD,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 20,
  },

  continueText: {
    color: COLORS.PRIMARY_DARK,
    fontWeight: 'bold',
    fontSize: TYPOGRAPHY.SIZE_BODY,
  },

  disabledButton: {
    opacity: 0.4,
  },
});