import { StyleSheet } from 'react-native';

export const DriverSelectionScreenStyles = StyleSheet.create({
  background: { flex: 1 },

  backgroundImage: {
    resizeMode: 'cover',
    opacity: 0.1,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(5,8,15,0.9)',
    padding: 20,
    paddingTop: 80,
  },

  title: {
    color: '#FFD700',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 25,
    textAlign: 'center',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121826',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
  },

  selectedCard: {
    borderColor: '#FFD700',
    backgroundColor: '#1A2238',
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 15,
  },

  info: {
    flex: 1,
  },

  name: {
    color: '#FFD700',
    fontWeight: '700',
    fontSize: 16,
  },

  rating: {
    color: '#AAA',
    marginTop: 4,
  },

  price: {
    color: '#FFD700',
    marginTop: 6,
    fontWeight: '600',
  },

   distance: {
    color: '#AAA',
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
  },

  selectedMark: {
    color: '#FFD700',
    fontSize: 22,
    fontWeight: 'bold',
  },

  bookBtn: {
    backgroundColor: '#FFD700',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
  },

  disabledBtn: {
    opacity: 0.4,
  },

  bookText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});