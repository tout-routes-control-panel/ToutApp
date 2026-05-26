import { StyleSheet, Dimensions } from 'react-native';
const { width } = Dimensions.get('window');

export const LoginScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 40,
    justifyContent: 'center',
  },
  logoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.05, // subtle background logo
  },
  logoImage: {
    width: width * 0.6,
    height: width * 0.6,
    resizeMode: 'contain',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: width > 768 ? 32 : width > 480 ? 26 : 22,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
    marginVertical: 10,
    width: '100%',
    fontSize: 16,
    color: '#FFD700',
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  loginButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 18,
    borderRadius: 10,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  faceIdButton: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 15,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  faceIdButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  registerLink: {
    marginTop: 25,
  },
  registerLinkText: {
    color: '#FFD700',
    fontSize: 16,
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
});
