import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { db, auth } from '../utils/firebaseConfig';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';

const serviceTypes = ['Inside City', 'Cross City', 'Airport Drop-off'];

const ClientBookingScreen = () => {
  const [serviceType, setServiceType] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [availableVehicles, setAvailableVehicles] = useState<any[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);
  const [loadingVehicles, setLoadingVehicles] = useState(false);
  const [loadingBooking, setLoadingBooking] = useState(false);

  const currentUserId = auth.currentUser?.uid; // Get current logged-in user ID

  // Function to fetch available vehicles from Firestore
  const fetchAvailableVehicles = async () => {
    if (!selectedTime) return;

    setLoadingVehicles(true);
    try {
      // In a real scenario, you'd query based on time, location, and availability status
      // For simplicity, we'll fetch all vehicles and filter mockingly.
      const vehiclesRef = collection(db, 'vehicles');
      const q = query(vehiclesRef, where('isAvailable', '==', true)); // Assuming 'isAvailable' field
      const querySnapshot = await getDocs(q);
      const vehiclesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // Further filter based on serviceType or other criteria if needed
      setAvailableVehicles(vehiclesData);
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      Alert.alert('Error', 'Failed to fetch available vehicles.');
    } finally {
      setLoadingVehicles(false);
    }
  };

  useEffect(() => {
    fetchAvailableVehicles();
  }, [selectedTime]); // Refetch when selected time changes

  const onTimeChange = (event: any, newTime: Date | undefined) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (newTime) {
      setSelectedTime(newTime);
    }
  };

  const calculateCost = () => {
    if (selectedVehicle && pickupLocation && destination) {
      // This is a simplified cost calculation. In a real app, you'd use a mapping service API
      // (e.g., Google Maps Distance Matrix API) to get actual distance and then calculate.
      // For now, let's use a mock distance.
      const mockDistance = 20; // km
      const cost = selectedVehicle.baseFare + (selectedVehicle.costPerKm * mockDistance);
      setEstimatedCost(cost);
    } else {
      setEstimatedCost(null);
    }
  };

  useEffect(() => {
    calculateCost();
  }, [selectedVehicle, pickupLocation, destination]);

  const handleRequest = async () => {
    if (!currentUserId) {
      Alert.alert('Authentication Required', 'Please log in to book a ride.');
      return;
    }
    if (!serviceType || !pickupLocation || !destination || !selectedTime || !selectedVehicle) {
      Alert.alert('Booking Error', 'Please fill in all details and select a vehicle.');
      return;
    }

    setLoadingBooking(true);
    try {
      const bookingDetails = {
        clientId: currentUserId,
        driverId: selectedVehicle.driverId || null, // Assuming vehicle data includes driverId
        serviceType,
        pickupLocation,
        destination,
        pickupTime: selectedTime, // Store as Date object for Firestore Timestamp
        vehicleId: selectedVehicle.id,
        estimatedCost: estimatedCost,
        status: 'pending', // Initial status
        createdAt: new Date(),
      };

      await addDoc(collection(db, 'bookings'), bookingDetails);

      Alert.alert('Booking Confirmed', `Your ${selectedVehicle.name} is booked for ${destination} at ${selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. Estimated cost: $${estimatedCost?.toFixed(2)}`);

      // Reset form
      setServiceType('');
      setPickupLocation('');
      setDestination('');
      setSelectedTime(new Date());
      setSelectedVehicle(null);
      setEstimatedCost(null);
      setAvailableVehicles([]);

    } catch (error) {
      console.error('Booking failed:', error);
      Alert.alert('Booking Failed', 'Could not complete your booking. Please try again.');
    } finally {
      setLoadingBooking(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Client Booking</Text>

      <Text style={styles.label}>Select Service Type</Text>
      <View style={styles.serviceRow}>
        {serviceTypes.map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.serviceButton,
              serviceType === type && styles.selectedService,
            ]}
            onPress={() => setServiceType(type)}
          >
            <Text>{type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        placeholder="Pickup Location"
        value={pickupLocation}
        onChangeText={setPickupLocation}
        style={styles.input}
      />

      <TextInput
        placeholder="Destination"
        value={destination}
        onChangeText={setDestination}
        style={styles.input}
      />

      <Text style={styles.label}>Select Time</Text>
      <TouchableOpacity onPress={() => setShowTimePicker(true)} style={styles.timePickerButton}>
        <Text style={styles.timePickerButtonText}>
          {selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </TouchableOpacity>

      {showTimePicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={selectedTime}
          mode="time"
          is24Hour={true}
          display="default"
          onChange={onTimeChange}
        />
      )}

      <Text style={styles.subtitle}>Available Vehicles</Text>
      {loadingVehicles ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={availableVehicles}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.vehicleItem,
                selectedVehicle?.id === item.id && styles.selectedVehicle,
              ]}
              onPress={() => setSelectedVehicle(item)}
            >
              <Text style={styles.vehicleName}>{item.name} ({item.type})</Text>
              <Text style={styles.vehicleCost}>Base Fare: ${item.baseFare} | Per Km: ${item.costPerKm}</Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={<Text>No vehicles available for the selected time.</Text>}
        />
      )}

      {selectedVehicle && estimatedCost !== null && (
        <Text style={styles.costText}>
          Estimated Trip Cost: ${estimatedCost.toFixed(2)}
        </Text>
      )}

      <Button
        title={loadingBooking ? 'Booking...' : 'Send Request'}
        onPress={handleRequest}
        disabled={
          loadingBooking ||
          !serviceType ||
          !pickupLocation ||
          !destination ||
          !selectedTime ||
          !selectedVehicle ||
          estimatedCost === null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f8f8' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 25, textAlign: 'center', color: '#333' },
  label: { fontSize: 16, marginBottom: 8, color: '#555' },
  input: {
    borderWidth: 1, borderColor: '#ddd', padding: 12, marginBottom: 15, borderRadius: 8, backgroundColor: '#fff',
    fontSize: 16,
  },
  timePickerButton: {
    borderWidth: 1, borderColor: '#ddd', padding: 12, marginBottom: 15, borderRadius: 8, backgroundColor: '#fff',
    alignItems: 'center',
  },
  timePickerButtonText: {
    fontSize: 16,
    color: '#333',
  },
  subtitle: { fontSize: 20, fontWeight: 'bold', marginTop: 10, marginBottom: 15, color: '#333' },
  serviceRow: {
    flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20,
  },
  serviceButton: {
    paddingVertical: 12, paddingHorizontal: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, flex: 1, marginHorizontal: 4,
    alignItems: 'center', backgroundColor: '#fff',
  },
  selectedService: {
    backgroundColor: '#e0f7fa', borderColor: '#00bcd4',
  },
  vehicleItem: {
    padding: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, marginBottom: 10, backgroundColor: '#fff',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 1.41, elevation: 2,
  },
  vehicleName: {
    fontSize: 16, fontWeight: '600', marginBottom: 5, color: '#333',
  },
  vehicleCost: {
    fontSize: 14, color: '#666',
  },
  selectedVehicle: {
    backgroundColor: '#e8f5e9', borderColor: '#4caf50',
  },
  costText: {
    fontSize: 18, fontWeight: '700', marginTop: 20, marginBottom: 10, textAlign: 'center', color: '#00796b',
  },
});

export default ClientBookingScreen;
