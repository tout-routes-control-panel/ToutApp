import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Image, Alert } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import firestore from '@react-native-firebase/firestore';
import * as geolib from 'geolib';

// ✅ Import styles
import { LiveDriversMapScreenStyles as styles } from '../styles/LiveDriversMapScreen.styles';

// Assuming LiveDriversMapScreen.tsx is in the 'screens' folder
const captainCarIcon = require('../assets/lottie/images/captain-car-icon.png');

const GOOGLE_MAPS_API_KEY = "AIzaSyC09p4-3IhSac_zt_2C_fd-ML8kFaRAXes";

const LiveDriversMapScreen: React.FC<any> = ({ navigation, route }) => {
  const { selectedLanguage, fromLocation, token, userData } = route.params;

  const [captains, setCaptains] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCaptain, setSelectedCaptain] = useState<any>(null);

  const getText = (en: string, ar: string) => selectedLanguage === 'Arabic' ? ar : en;

  useEffect(() => {
    const subscriber = firestore()
      .collection('captains')
      .where('is_online', '==', true)
      .onSnapshot(snapshot => {
        const nearbyCaptains: any[] = [];
        snapshot.forEach(doc => {
          const data = doc.data();
          if (data.currentLocation && data.currentLocation.latitude && data.currentLocation.longitude) {
            const distance = geolib.getDistance(
              fromLocation,
              data.currentLocation
            );
            if (distance <= 5000) {
              nearbyCaptains.push({
                id: doc.id,
                ...data,
                distance: (distance / 1000).toFixed(2),
              });
            }
          }
        });
        setCaptains(nearbyCaptains);
        setLoading(false);
      }, () => setLoading(false));

    return () => subscriber();
  }, [fromLocation]);

  const handleSelectCaptain = (captain: any) => setSelectedCaptain(captain);

  const handleConfirmBooking = async () => {
    if (!selectedCaptain) return;
    setLoading(true);
    try {
      const fakeBookingId = `booking_${new Date().getTime()}`;
      await firestore().collection('bookings').doc(fakeBookingId).set({
        userId: userData.user.id,
        captainId: selectedCaptain.id,
        status: 'PENDING',
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      Alert.alert(
        getText('Booking Requested', 'تم طلب الحجز'),
        getText('Waiting for the captain to accept.', 'في انتظار قبول الكابتن.')
      );

      navigation.replace('TripInProgress', { bookingId: fakeBookingId, selectedLanguage });
    } catch (err: any) {
      Alert.alert(getText('Error', 'خطأ'), err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE} // force Google Maps
        style={styles.map}
        initialRegion={{
          latitude: fromLocation.latitude,
          longitude: fromLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        <Marker
          coordinate={fromLocation}
          title={getText('Your Location', 'موقعك')}
          pinColor="blue"
        />
        {captains.map(c => (
          <Marker
            key={c.id}
            coordinate={c.currentLocation}
            onPress={() => handleSelectCaptain(c)}
          >
            <Image
              source={captainCarIcon}
              style={{ width: 40, height: 40 }}
            />
          </Marker>
        ))}
      </MapView>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{getText('Nearby Captains', 'الكباتن القريبون')}</Text>
        <View style={{ width: 40 }} />
      </View>

      {selectedCaptain && (
        <View style={styles.captainInfoContainer}>
          <Text style={styles.captainName}>{selectedCaptain.name || 'Captain'}</Text>
          <Text style={styles.captainDistance}>
            {getText('Distance:', 'المسافة:')} {selectedCaptain.distance} km
          </Text>
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmBooking}>
            <Text style={styles.confirmButtonText}>
              {getText('Confirm Booking', 'تأكيد الحجز')}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#FFD700" />
          <Text style={styles.loadingText}>
            {getText('Finding Captains...', 'جاري البحث عن كباتن...')}
          </Text>
        </View>
      )}
    </View>
  );
};

export default LiveDriversMapScreen;
