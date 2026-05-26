// styles/LiveDriversMapScreen.styles.ts
import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, COMPONENTS } from './theme';

export const LiveDriversMapScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    position: 'absolute',
    top: SPACING.XL,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.MD,
    zIndex: 10,
  },
  backButton: {
    padding: SPACING.SM,
    borderRadius: 5,
    backgroundColor: COLORS.PRIMARY_MEDIUM,
  },
  backButtonText: {
    color: COLORS.ACCENT_GOLD,
    fontSize: TYPOGRAPHY.SIZE_H3,
    fontWeight: 'bold',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: TYPOGRAPHY.SIZE_H3,
    fontFamily: TYPOGRAPHY.FONT_FAMILY_SERIF,
    color: COLORS.PRIMARY_LIGHT,
    marginRight: 40, // to center title with back button
  },
  captainInfoContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(139, 69, 19, 0.9)',
    padding: SPACING.LG,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
  },
  captainName: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    fontWeight: 'bold',
    color: COLORS.ACCENT_GOLD,
    marginBottom: SPACING.SM,
  },
  captainDistance: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.ACCENT_GOLD,
    marginBottom: SPACING.MD,
  },
  confirmButton: {
    backgroundColor: COLORS.ACCENT_GOLD,
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.XL,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: TYPOGRAPHY.SIZE_H3,
    fontWeight: 'bold',
    color: COLORS.PRIMARY_DARK,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: COLORS.PRIMARY_LIGHT,
    marginTop: SPACING.SM,
    fontSize: TYPOGRAPHY.SIZE_BODY,
  },
});
