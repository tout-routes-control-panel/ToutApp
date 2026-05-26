import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';

const PackageDetailsScreen: React.FC<any> = ({ navigation, route }) => {
  const { selectedLanguage } = route.params || {};

  const [packageDescription, setPackageDescription] = useState('');
  const [receiverName, setReceiverName] = useState('');
  const [receiverPhone, setReceiverPhone] = useState('');

  const getText = (en: string, ar: string) =>
    selectedLanguage === 'Arabic' ? ar : en;

  const handleContinue = () => {
    if (!packageDescription || !receiverName || !receiverPhone) {
      Alert.alert(
        getText('Error', 'خطأ'),
        getText('Please fill in all details', 'يرجى ملء جميع التفاصيل')
      );
      return;
    }

    navigation.navigate('DestinationSelection', {
      ...route.params,
      packageDetails: {
        description: packageDescription,
        receiverName,
        receiverPhone,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{getText('Package Details', 'تفاصيل الطرد')}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{getText('What are you sending?', 'ماذا ترسل؟')}</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder={getText('e.g. Documents, Food, etc.', 'مثلاً: مستندات، طعام، إلخ.')}
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
            value={packageDescription}
            onChangeText={setPackageDescription}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>{getText('Receiver Name', 'اسم المستلم')}</Text>
          <TextInput
            style={styles.input}
            placeholder={getText('Enter receiver name', 'أدخل اسم المستلم')}
            placeholderTextColor="#999"
            value={receiverName}
            onChangeText={setReceiverName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>{getText('Receiver Phone', 'رقم هاتف المستلم')}</Text>
          <TextInput
            style={styles.input}
            placeholder={getText('Enter receiver phone', 'أدخل رقم هاتف المستلم')}
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            value={receiverPhone}
            onChangeText={setReceiverPhone}
          />
        </View>

        <TouchableOpacity style={styles.mainButton} onPress={handleContinue}>
          <Text style={styles.mainButtonText}>{getText('CONTINUE', 'استمرار')}</Text>
        </TouchableOpacity>
      </ScrollView>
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
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  backIcon: { fontSize: 28, color: '#001F3F' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#001F3F' },
  content: { padding: 20 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#001F3F', marginBottom: 8 },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#001F3F',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  mainButton: {
    backgroundColor: '#001F3F',
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  mainButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
});

export default PackageDetailsScreen;