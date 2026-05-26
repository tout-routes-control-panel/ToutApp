import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = () => {
  const navigation = useNavigation();

  const handleGetStarted = () => {
    navigation.replace('UserLoginScreen'); // Navigate to the user login screen
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#FDF5E6', '#F0E68C']} style={styles.gradientBackground}> {/* Light sand to light gold gradient */}
        {/* Top Hieroglyph Pattern */}
        <Image
          source={require('../assets/images/hieroglyph_pattern.png')}
          style={styles.topPattern}
        />

        <View style={styles.contentContainer}>
          <Image
            source={require('../assets/images/tout-logo.png')} // Your main logo
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>TOUT</Text>
          <Text style={styles.subtitle}>Your Journey, Reimagined with Ancient Elegance</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={handleGetStarted}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Hieroglyph Pattern */}
        <Image
          source={require('../assets/images/hieroglyph_pattern.png')}
          style={styles.bottomPattern}
        />
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDF5E6',
  },
  gradientBackground: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: height * 0.05,
  },
  topPattern: {
    width: '100%',
    height: height * 0.1,
    resizeMode: 'repeat',
    opacity: 0.1,
    position: 'absolute',
    top: 0,
  },
  bottomPattern: {
    width: '100%',
    height: height * 0.1,
    resizeMode: 'repeat',
    opacity: 0.1,
    position: 'absolute',
    bottom: 0,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: width * 0.5,
    height: width * 0.5,
    marginBottom: 20,
    tintColor: '#8B4513', // Earthy brown for the logo
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#4A2C2A', // Dark earthy tone
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: 'serif', // Using a generic serif for now, custom font can be added later
  },
  subtitle: {
    fontSize: 18,
    color: '#6F4E37', // Lighter earthy tone
    marginBottom: 50,
    textAlign: 'center',
    lineHeight: 24,
    fontFamily: 'serif',
  },
  button: {
    backgroundColor: '#D4AF37', // Gold color
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
});

export default WelcomeScreen;
