import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator, ScrollView, Image, TouchableOpacity } from 'react-native';

// 1. Import all necessary Firebase and Image Picker functions
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../utils/firebaseConfig';
import { launchImageLibrary, ImagePickerResponse, Asset } from 'react-native-image-picker';
import storage from '@react-native-firebase/storage';

const ClientRegisterScreen = ({ navigation }: any) => {
  // State for form inputs
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Added password field

  // State for loading and image
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<Asset | null>(null);

  // Function to handle image selection from the device's gallery
  const handleChoosePhoto = () => {
    launchImageLibrary({ mediaType: 'photo' }, (response: ImagePickerResponse) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        Alert.alert('ImagePicker Error', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        setProfileImage(response.assets[0]);
      }
    });
  };

  // Function to upload the selected image to Firebase Storage
  const uploadImage = async (imageAsset: Asset, path: string): Promise<string> => {
    if (!imageAsset.uri) {
      throw new Error("Image URI is missing.");
    }
    const reference = storage().ref(path);
    await reference.putFile(imageAsset.uri);
    const url = await reference.getDownloadURL();
    return url;
  };

  // Main function to handle the entire registration process
  const handleRegister = async () => {
    // Validate all fields are filled
    if (!name || !phone || !email || !password || !profileImage) {
      Alert.alert('Validation Error', 'Please fill in all fields and select a profile photo.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Create the user in Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Upload the profile image to Firebase Storage
      const profilePhotoPath = `clients/${user.uid}/profile.jpg`;
      const profilePhotoUrl = await uploadImage(profileImage, profilePhotoPath);

      // 3. Save the client's data (including the image URL) to Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        name,
        phone,
        role: 'client', // Assign the 'client' role
        profilePhotoUrl, // Save the public URL of the uploaded photo
        createdAt: new Date(),
      });

      console.log('✅ Client registered with photo!');
      // Navigate to the login screen after successful registration
      navigation.navigate('Login');

    } catch (error: any) {
      // Provide user-friendly error messages
      let errorMessage = 'An unexpected error occurred.';
      if (error.code?.includes('auth/')) {
        if (error.code === 'auth/email-already-in-use') errorMessage = 'This email is already registered.';
        else if (error.code === 'auth/weak-password') errorMessage = 'Password is too weak (min. 6 characters).';
        else if (error.code === 'auth/invalid-email') errorMessage = 'The email address is not valid.';
      } else {
        errorMessage = error.message;
      }
      console.error('❌ Registration error:', error);
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Client Registration</Text>

      {/* Image Picker */}
      <TouchableOpacity onPress={handleChoosePhoto} style={styles.profilePicker}>
        {profileImage?.uri ? (
          <Image source={{ uri: profileImage.uri }} style={styles.profileImagePreview} />
        ) : (
          <Text style={styles.pickerText}>Select Profile Photo</Text>
        )}
      </TouchableOpacity>

      {/* Text Inputs */}
      <TextInput placeholder="Full Name" value={name} onChangeText={setName} style={styles.input} editable={!isLoading} />
      <TextInput placeholder="Phone Number" value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" editable={!isLoading} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" editable={!isLoading} />
      <TextInput placeholder="Password (min. 6 characters)" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry editable={!isLoading} />
      
      {/* Loading Indicator or Button */}
      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />
      ) : (
        <Button title="Register as Client" onPress={handleRegister} />
      )}
    </ScrollView>
  );
};

// Updated styles to include the image picker
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  profilePicker: {
    width: 150,
    height: 150,
    borderRadius: 75, // Make it a circle
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    overflow: 'hidden', // Ensures the image stays within the circle
  },
  profileImagePreview: {
    width: '100%',
    height: '100%',
  },
  pickerText: {
    textAlign: 'center',
    color: '#555',
  },
});

export default ClientRegisterScreen;