import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const timeSelectionScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070A12', // deeper modern night (Nile sky)
  },

  logoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.06,
  },

  logoImage: {
    width: width * 0.7,
    height: width * 0.7,
    resizeMode: 'contain',
  },

  scrollContainer: {
    flexGrow: 1,
    paddingTop: 90,
    paddingBottom: 40,
  },

  contentContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  /* ================= TITLE ================= */

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#E6C36A', // muted royal gold
    textAlign: 'center',
    marginBottom: 25,
    letterSpacing: 1.2,

    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
  },

  /* ================= LIVE BUTTON ================= */

  liveButton: {
    backgroundColor: 'rgba(20, 30, 45, 0.65)',
    paddingVertical: 18,
    borderRadius: 18,
    width: '100%',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: 'rgba(230, 195, 106, 0.25)',

    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },

  liveButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#7CFFB2', // Nile green accent
  },

  liveButtonSubtitle: {
    fontSize: 13,
    color: '#B0B8C9',
    marginTop: 6,
  },

  orText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E6C36A',
    marginVertical: 16,
    opacity: 0.8,
  },

  /* ================= SECTION ================= */

  sectionContainer: {
    width: '100%',
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#E6C36A',
    marginBottom: 12,
    textAlign: 'center',
  },

  /* ================= TIME CHIPS ================= */

  horizontalScroll: {
    flexDirection: 'row',
  },

  timeButton: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginHorizontal: 6,

    borderWidth: 1,
    borderColor: 'rgba(230,195,106,0.18)',
  },

  selectedTimeButton: {
    backgroundColor: '#E6C36A',
    borderColor: '#E6C36A',
  },

  timeButtonText: {
    color: '#E6C36A',
    fontSize: 15,
    fontWeight: '700',
  },

  selectedTimeButtonText: {
    color: '#0B0F1A',
  },

  /* ================= MINUTES ================= */

  minutesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },

  minuteButton: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 14,

    borderWidth: 1,
    borderColor: 'rgba(230,195,106,0.18)',
  },

  /* ================= CONTINUE ================= */

  continueButton: {
    backgroundColor: '#E6C36A',
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },

  continueButtonText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0B0F1A',
  },

  /* ================= BACK ================= */

  backButton: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 14,
    width: '100%',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#E6C36A',
  },

  backButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#E6C36A',
  },
});