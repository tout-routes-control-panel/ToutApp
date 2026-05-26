import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  Alert,
  Modal,
  Keyboard,
  ScrollView,
  SafeAreaView,
  Image,
  Dimensions,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../styles/theme';

const { width } = Dimensions.get('window');
const GOOGLE_MAPS_API_KEY = 'AIzaSyC09p4-3IhSac_zt_2C_fd-ML8kFaRAXes';

const DEFAULT_REGION = {
  latitude: 30.0444,
  longitude: 31.2357,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

const DestinationSelectionScreen: React.FC<any> = ({ navigation, route }) => {
  const { selectedLanguage, userData, governorate, serviceType, token, category } = route.params || {};

  const [fromLocation, setFromLocation] = useState<any>(null);
  const [toLocation, setToLocation] = useState<any>(null);
  const [showFromMap, setShowFromMap] = useState(false);
  const [showToMap, setShowToMap] = useState(false);
  
  // New State for Saved Places
  const [savedPlaces, setSavedPlaces] = useState([
    { id: 'home', name_en: 'Home', name_ar: 'المنزل', icon: '🏠', coords: { latitude: 30.0444, longitude: 31.2357 } },
    { id: 'work', name_en: 'Work', name_ar: 'العمل', icon: '💼', coords: { latitude: 30.0666, longitude: 31.2111 } },
  ]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);

  const fromMapRef = useRef<MapView>(null);
  const toMapRef = useRef<MapView>(null);

  const getText = (en: string, ar: string) =>
    selectedLanguage === 'Arabic' ? ar : en;

  const handleContinue = () => {
    if (!fromLocation || !toLocation) {
      Alert.alert(
        getText('Error', 'خطأ'),
        getText(
          'Please select both pickup and destination locations.',
          'يرجى اختيار موقعي الانطلاق والوجهة.'
        )
      );
      return;
    }

    navigation.navigate('TimeSelection', {
      selectedLanguage,
      userData,
      serviceType,
      fromLocation,
      toLocation,
      governorate: {
        name_en: governorate,
        name_ar: governorate,
      },
      token,
      category,
    });
  };

  const handleAddressPress = (place: any) => {
    setSelectedAddressId(place.id);
    setToLocation(place.coords);
    Alert.alert(
      getText('Location Selected', 'تم اختيار الموقع'),
      `${getText(place.name_en, place.name_ar)} ${getText('selected as destination', 'تم اختياره كوجهة')}`
    );
  };

  const handleAddNewAddress = () => {
    // Open the map for picking a new address to save
    setShowToMap(true);
    Alert.alert(
      getText('Add New Place', 'إضافة مكان جديد'),
      getText('Pick a location on the map to save it.', 'اختر موقعاً على الخريطة لحفظه.')
    );
  };

  // ---------- Search ----------
  const ManualSearchComponent = ({ onLocationSelect, isVisible }: any) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const debounceTimeout = useRef<any>(null);

    useEffect(() => {
      if (!isVisible) {
        setQuery('');
        setResults([]);
      }
    }, [isVisible]);

    const fetchPlaces = async (text: string) => {
      if (text.length < 3) {
        setResults([]);
        return;
      }

      const url =
        'https://maps.googleapis.com/maps/api/place/autocomplete/json' +
        '?input=' + encodeURIComponent(text) +
        '&key=' + GOOGLE_MAPS_API_KEY +
        '&components=country:eg';

      try {
        const response = await fetch(url);
        const json = await response.json();
        if (json.status === 'OK') setResults(json.predictions);
        else setResults([]);
      } catch {
        setResults([]);
      }
    };

    const onQueryChange = (text: string) => {
      setQuery(text);
      clearTimeout(debounceTimeout.current);
      debounceTimeout.current = setTimeout(() => fetchPlaces(text), 400);
    };

    const onPlacePress = async (place: any) => {
      Keyboard.dismiss();
      setResults([]);
      setQuery(place.description);

      const detailsUrl =
        'https://maps.googleapis.com/maps/api/place/details/json' +
        '?place_id=' + place.place_id +
        '&key=' + GOOGLE_MAPS_API_KEY +
        '&fields=geometry';

      try {
        const response = await fetch(detailsUrl);
        const json = await response.json();
        if (json.status === 'OK') {
          onLocationSelect(json.result);
        }
      } catch {}
    };

    return (
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder={getText('Search location', 'ابحث عن موقع')}
          placeholderTextColor="#999"
          value={query}
          onChangeText={onQueryChange}
        />

        {results.length > 0 && (
          <FlatList
            data={results}
            keyExtractor={(item) => item.place_id}
            style={styles.searchList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.searchItem}
                onPress={() => onPlacePress(item)}
              >
                <Text style={styles.searchText}>{item.description}</Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    );
  };

  // ---------- Map Modal ----------
  const renderMapModal = (isFrom: boolean) => {
    const showMap = isFrom ? showFromMap : showToMap;
    const setShowMap = isFrom ? setShowFromMap : setShowToMap;
    const location = isFrom ? fromLocation : toLocation;
    const setLocation = isFrom ? setFromLocation : setToLocation;
    const currentMapRef = isFrom ? fromMapRef : toMapRef;

    const handleLocationSelect = (d: any) => {
      const newCoords = {
        latitude: d.geometry.location.lat,
        longitude: d.geometry.location.lng,
      };

      setLocation(newCoords);

      currentMapRef.current?.animateToRegion(
        {
          ...newCoords,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        1000
      );
    };

    return (
      <Modal visible={showMap} animationType="slide">
        <View style={{ flex: 1 }}>
          <MapView
            ref={currentMapRef}
            style={StyleSheet.absoluteFillObject}
            provider={PROVIDER_GOOGLE}
            initialRegion={DEFAULT_REGION}
            onPress={(e) => setLocation(e.nativeEvent.coordinate)}
          >
            {location && <Marker coordinate={location} />}
          </MapView>

          <ManualSearchComponent
            isVisible={showMap}
            onLocationSelect={handleLocationSelect}
          />

          <View style={styles.mapFooter}>
            <TouchableOpacity
              style={[
                styles.confirmButton,
                !location && { opacity: 0.4 },
              ]}
              disabled={!location}
              onPress={() => setShowMap(false)}
            >
              <Text style={styles.confirmText}>
                {getText('Confirm Location', 'تأكيد الموقع')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Image 
            source={require('../assets/images/tout-logo.png')} 
            style={styles.headerLogo} 
            resizeMode="contain" 
          />
          <Text style={styles.headerTitle}>TOUT</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>{getText('Where to?', 'إلى أين؟')}</Text>
          <Text style={styles.subtitle}>{getText('Your luxury journey awaits', 'رحلتك الفاخرة في انتظارك')}</Text>
        </View>

        {/* Location Selection Card */}
        <View style={styles.locationCard}>
          <View style={styles.locationIndicator}>
            <View style={styles.pickupDot} />
            <View style={styles.verticalLine} />
            <View style={styles.destinationSquare} />
          </View>
          
          <View style={styles.locationInputs}>
            {/* Pickup */}
            <TouchableOpacity
              style={styles.locationButton}
              onPress={() => setShowFromMap(true)}
            >
              <Text style={[styles.locationLabel, fromLocation && styles.locationSelected]}>
                {fromLocation
                  ? getText('Pickup Location Selected', 'تم اختيار موقع الانطلاق')
                  : getText('Select Pickup Location', 'اختر موقع الانطلاق')}
              </Text>
            </TouchableOpacity>

            <View style={styles.inputDivider} />

            {/* Destination */}
            <TouchableOpacity
              style={styles.locationButton}
              onPress={() => setShowToMap(true)}
            >
              <Text style={[styles.locationLabel, toLocation && styles.locationSelected]}>
                {toLocation
                  ? getText('Destination Selected', 'تم اختيار الوجهة')
                  : getText('Select Destination', 'اختر الوجهة')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Saved Places */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{getText('Saved Places', 'الأماكن المحفوظة')}</Text>
          <View style={styles.savedPlacesRow}>
            {savedPlaces.map((place) => (
              <TouchableOpacity 
                key={place.id}
                style={[styles.savedPlaceItem, selectedAddressId === place.id && styles.activeSavedPlace]}
                onPress={() => handleAddressPress(place)}
              >
                <View style={styles.savedPlaceIconContainer}>
                  <Text style={styles.savedPlaceIcon}>{place.icon}</Text>
                </View>
                <Text style={styles.savedPlaceName}>{getText(place.name_en, place.name_ar)}</Text>
              </TouchableOpacity>
            ))}
            
            <TouchableOpacity 
              style={styles.savedPlaceItem}
              onPress={handleAddNewAddress}
            >
              <View style={[styles.savedPlaceIconContainer, styles.addIconContainer]}>
                <Text style={styles.addIcon}>+</Text>
              </View>
              <Text style={styles.savedPlaceName}>{getText('Add', 'إضافة')}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity 
          style={[styles.mainButton, (!fromLocation || !toLocation) && styles.disabledButton]} 
          onPress={handleContinue}
        >
          <Text style={styles.mainButtonText}>{getText('CONTINUE', 'استمرار')}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Map Modals */}
      {renderMapModal(true)}
      {renderMapModal(false)}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F1E6' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
    backgroundColor: '#F5F1E6',
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  backIcon: { fontSize: 28, color: '#001F3F' },
  headerTitleContainer: { alignItems: 'center' },
  headerLogo: { width: 40, height: 25 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#C5A572', letterSpacing: 2 },
  content: { padding: 20 },
  titleSection: { marginBottom: 30 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#001F3F' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 5 },
  locationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 30,
  },
  locationIndicator: { alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  pickupDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#C5A572' },
  verticalLine: { width: 2, height: 40, backgroundColor: '#E0E0E0', marginVertical: 5 },
  destinationSquare: { width: 10, height: 10, backgroundColor: '#001F3F' },
  locationInputs: { flex: 1 },
  locationButton: { height: 40, justifyContent: 'center' },
  locationLabel: { fontSize: 16, color: '#999' },
  locationSelected: { color: '#001F3F', fontWeight: '600' },
  inputDivider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 10 },
  section: { marginBottom: 30 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#001F3F', marginBottom: 15 },
  savedPlacesRow: { flexDirection: 'row', justifyContent: 'flex-start', flexWrap: 'wrap' },
  savedPlaceItem: { alignItems: 'center', width: (width - 40) / 4, marginBottom: 15 },
  activeSavedPlace: { opacity: 0.7 },
  savedPlaceIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  addIconContainer: { backgroundColor: '#F5F1E6', borderStyle: 'dashed', borderWidth: 2, borderColor: '#C5A572' },
  savedPlaceIcon: { fontSize: 24 },
  addIcon: { fontSize: 24, color: '#C5A572' },
  savedPlaceName: { fontSize: 14, color: '#666', textAlign: 'center' },
  mainButton: {
    backgroundColor: '#001F3F',
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: { backgroundColor: '#CCCCCC' },
  mainButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  
  // Search Modal Styles
  searchContainer: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 10,
  },
  searchInput: {
    height: 50,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#001F3F',
    fontWeight: '700',
  },
  searchList: { maxHeight: 250, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  searchItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#F9F9F9' },
  searchText: { fontSize: 14, color: '#333' },
  mapFooter: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  confirmButton: {
    backgroundColor: '#001F3F',
    height: 55,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  confirmText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});

export default DestinationSelectionScreen;