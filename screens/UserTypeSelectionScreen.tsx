import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  StatusBar,
} from 'react-native';

const toutLogo = require('../assets/images/tout-logo.png');
const captainIcon = require('../assets/images/captain-icon.png');
const userIcon = require('../assets/images/user-icon.png');

interface UserTypeSelectionScreenProps {
  navigation: any;
  route: any;
}

const { width, height } = Dimensions.get('window');

const UserTypeSelectionScreen: React.FC<UserTypeSelectionScreenProps> = ({ navigation, route }) => {
  const { selectedLanguage } = route.params || { selectedLanguage: 'English' };

  const handleUserTypeSelect = (userType: string) => {
    if (userType === 'Captain') {
      navigation.navigate('CaptainAuthSelection', {
        selectedLanguage,
      });
    } else {
      navigation.navigate('UserAuthSelection', { selectedLanguage });
    }
  };

  const getText = (en: string, ar: string) => {
    return selectedLanguage === 'Arabic' ? ar : en;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* Simulating a subtle overlay without LinearGradient */}
      <View style={styles.overlay} />

      <View style={styles.topLogoContainer}>
        <Image source={toutLogo} style={styles.toutLogo} />
      </View>

      {/* Language Toggle */}
      <View style={styles.languageToggle}>
        <TouchableOpacity
          style={[
            styles.languageToggleButton,
            selectedLanguage === 'English' && styles.activeLanguage,
          ]}
          onPress={() => navigation.setParams({ selectedLanguage: 'English' })}
        >
          <Text
            style={[
              styles.languageToggleText,
              selectedLanguage === 'English' && styles.activeLanguageText,
            ]}
          >
            EN
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.languageToggleButton,
            selectedLanguage === 'Arabic' && styles.activeLanguage,
          ]}
          onPress={() => navigation.setParams({ selectedLanguage: 'Arabic' })}
        >
          <Text
            style={[
              styles.languageToggleText,
              selectedLanguage === 'Arabic' && styles.activeLanguageText,
            ]}
          >
            AR
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>


        <View style={styles.buttonsWrapper}>
          {/* Captain */}
          <TouchableOpacity
            style={styles.selectionCard}
            onPress={() => handleUserTypeSelect('Captain')}
          >
            <Image source={captainIcon} style={styles.cardIcon} />
            <Text style={styles.cardTitle}>{getText('Captain', 'كابتن')}</Text>
            <Text style={styles.cardSubtitle}>{getText('Drive and earn money', 'قد واكسب المال')}</Text>
          </TouchableOpacity>

          {/* User */}
          <TouchableOpacity
            style={styles.selectionCard}
            onPress={() => handleUserTypeSelect('User')}
          >
            <Image source={userIcon} style={styles.cardIcon} />
            <Text style={styles.cardTitle}>{getText('User', 'مستخدم')}</Text>
            <Text style={styles.cardSubtitle}>{getText('Book rides and travel', 'احجز الرحلات وسافر')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5DC', // Papyrus background color
  },

  fullScreenBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.2)', // Subtle white overlay
  },

  topLogoContainer: {
    position: 'absolute',
    top: height * 0.1,
    width: '100%',
    alignItems: 'center',
    zIndex: 1,
  },

  toutLogo: {
    width: width * 0.3,
    height: width * 0.3 * (100 / 120), // Adjust ratio based on actual logo dimensions
    resizeMode: 'contain',
  },

  languageToggle: {
    position: 'absolute',
    top: 55,
    right: 20,
    flexDirection: 'row',
    backgroundColor: 'rgba(255,215,0,0.1)',
    borderRadius: 25,
    padding: 5,
    borderWidth: 1,
    borderColor: '#FFD700',
    zIndex: 1,
  },

  languageToggleButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  activeLanguage: {
    backgroundColor: '#FFD700',
  },

  languageToggleText: {
    color: '#FFD700',
    fontWeight: '700',
    fontSize: 14,
  },

  activeLanguageText: {
    color: '#000',
  },

  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: height * 0.1, // Adjust padding to center content after removing title/subtitle
  },

  title: {
    fontSize: width > 768 ? 38 : width > 480 ? 32 : 28,
    fontWeight: 'bold',
    color: '#B8860B', // Darker gold for better contrast
    marginBottom: 15,
    textAlign: 'center',
    // fontFamily: 'serif', // Assuming a serif font is available or can be loaded
  },

  subtitle: {
    fontSize: 16,
    color: '#8B4513', // Earthy tone for subtitle
    marginBottom: 40,
    textAlign: 'center',
    // fontFamily: 'serif',
  },

  buttonsWrapper: {
    width: '100%',
    alignItems: 'center',
  },

  selectionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)', // Semi-transparent white for card background
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 20,
    marginVertical: 15,
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFD700', // Gold border
    shadowColor: '#B8860B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },

  cardIcon: {
    width: 80,
    height: 80,
    marginBottom: 15,
    resizeMode: 'contain',
  },

  cardTitle: {
    fontSize: width > 768 ? 26 : width > 480 ? 22 : 20,
    fontWeight: 'bold',
    color: '#B8860B',
    marginBottom: 8,
    // fontFamily: 'serif',
  },

  cardSubtitle: {
    fontSize: 14,
    color: '#8B4513',
    textAlign: 'center',
    paddingHorizontal: 10,
    // fontFamily: 'serif',
  },
});

export default UserTypeSelectionScreen;