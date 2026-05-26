// screens/PaymentSelectionScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Modal,
  Clipboard,
  ActivityIndicator,
} from 'react-native';
import { PaymentSelectionScreenStyles as styles } from '../styles/PaymentSelectionScreen.styles';

const pharaohHead = require('../assets/lottie/images/pharaoh-head.png');


interface PaymentSelectionScreenProps {
  navigation: any;
  route: any;
}

const INSTAPAY_INFO = {
  phoneNumber: '01100650070',
  companyName: 'شركه المصريه لنقل الركاب',
  companyNameEn: 'Egyptian Passenger Transport Company',
};

const PaymentSelectionScreen: React.FC<PaymentSelectionScreenProps> = ({ navigation, route }) => {
  const {
    selectedLanguage,
    token,
    serviceType,
    fromLocation,
    toLocation,
    selectedDateTime,
    driverDetails,
  } = route.params;

  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [showInstaPayModal, setShowInstaPayModal] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  const getText = (englishText: string, arabicText: string) =>
    selectedLanguage === 'Arabic' ? arabicText : englishText;

  const getServiceTitle = () => {
    switch (serviceType) {
      case 'InsideCity':
        return getText('Inside City Trip', 'رحلة داخل المدينة');
      case 'CrossCity':
        return getText('Cross City Trip', 'رحلة عبر المدن');
      case 'AirportDropoff':
        return getText('Airport Drop-off', 'توصيل المطار');
      case 'BookCaptain':
        return getText('Book a Captain', 'احجز كابتن');
      case 'PackageDelivery':
        return getText('Package Delivery', 'توصيل الطرود');
      default:
        return getText('Trip Payment', 'دفع الرحلة');
    }
  };

  const handlePaymentSelect = (paymentType: string) => {
    setSelectedPayment(paymentType);
    if (paymentType === 'InstaPay') {
      setShowInstaPayModal(true);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    Clipboard.setString(text);
    Alert.alert(
      getText('Copied!', 'تم النسخ!'),
      getText(`${label} copied to clipboard`, `تم نسخ ${label} للحافظة`)
    );
  };

  const handleConfirmBooking = async () => {
    if (!selectedPayment) {
      Alert.alert(getText('Error', 'خطأ'), getText('Please select a payment method', 'يرجى اختيار طريقة الدفع'));
      return;
    }
    if (!token) {
      Alert.alert(getText('Error', 'خطأ'), getText('Authentication token is missing.', 'رمز المصادقة مفقود.'));
      return;
    }

    setIsBooking(true);

    try {
      const formattedDateTime =
        selectedDateTime instanceof Date ? selectedDateTime.toISOString() : selectedDateTime;

      const bookingPayload = {
        captain_id: driverDetails.captain_id,
        serviceType: serviceType,
        fromLocation: fromLocation,
        toLocation: toLocation,
        selectedDateTime: formattedDateTime,
        estimatedFare: driverDetails.price,
        paymentMethod: selectedPayment,
      };

      const response = await fetch('https://toutsroutes.com/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bookingPayload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create booking.');
      }

      navigation.replace('BookingStatusScreen', {
        bookingDetails: data.booking,
        token: token,
        selectedLanguage: selectedLanguage,
      });
    } catch (error: any) {
      Alert.alert(getText('Booking Failed', 'فشل الحجز'), error.message);
    } finally {
      setIsBooking(false);
    }
  };

  const renderInstaPayModal = () => (
    <Modal
      visible={showInstaPayModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowInstaPayModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.instaPayModalContent}>
          <Text style={styles.instaPayTitle}>{getText('InstaPay Transfer Details', 'تفاصيل التحويل عبر إنستاباي')}</Text>

          <View style={styles.instaPayInfoContainer}>
            <View style={styles.instaPayInfoItem}>
              <Text style={styles.instaPayLabel}>{getText('Company Name:', 'اسم الشركة:')}</Text>
              <TouchableOpacity
                style={styles.copyableField}
                onPress={() =>
                  copyToClipboard(
                    selectedLanguage === 'Arabic' ? INSTAPAY_INFO.companyName : INSTAPAY_INFO.companyNameEn,
                    getText('Company Name', 'اسم الشركة')
                  )
                }
              >
                <Text style={styles.instaPayValue}>
                  {selectedLanguage === 'Arabic' ? INSTAPAY_INFO.companyName : INSTAPAY_INFO.companyNameEn}
                </Text>
                <Text style={styles.copyIcon}>📋</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.instaPayInfoItem}>
              <Text style={styles.instaPayLabel}>{getText('Mobile Number:', 'رقم الموبايل:')}</Text>
              <TouchableOpacity
                style={styles.copyableField}
                onPress={() => copyToClipboard(INSTAPAY_INFO.phoneNumber, getText('Mobile Number', 'رقم الموبايل'))}
              >
                <Text style={styles.instaPayValue}>{INSTAPAY_INFO.phoneNumber}</Text>
                <Text style={styles.copyIcon}>📋</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.amountContainer}>
              <Text style={styles.amountLabel}>{getText('Amount to Transfer:', 'المبلغ المطلوب تحويله:')}</Text>
              <Text style={styles.amountValue}>{driverDetails?.price || '0'} EGP</Text>
            </View>
          </View>

          <View style={styles.instaPayInstructions}>
            <Text style={styles.instructionsTitle}>{getText('Instructions:', 'التعليمات:')}</Text>
            <Text style={styles.instructionsText}>
              {getText(
                '1. Open your InstaPay app\n2. Transfer the amount to the mobile number above\n3. Keep the transfer receipt\n4. Show the receipt to the driver\n5. Tap "Copy" buttons to copy details easily',
                '١. افتح تطبيق إنستاباي\n٢. حول المبلغ لرقم الموبايل أعلاه\n٣. احتفظ بإيصال التحويل\n٤. أظهر الإيصال للسائق\n٥. اضغط على أزرار "نسخ" لنسخ التفاصيل بسهولة'
              )}
            </Text>
          </View>

          <View style={styles.instaPayModalButtons}>
            <TouchableOpacity
              style={styles.instaPayConfirmButton}
              onPress={() => {
                setShowInstaPayModal(false);
                setSelectedPayment('InstaPay');
              }}
            >
              <Text style={styles.instaPayConfirmText}>{getText('I Understand', 'فهمت')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.instaPayCancelButton}
              onPress={() => {
                setShowInstaPayModal(false);
                setSelectedPayment(null);
              }}
            >
              <Text style={styles.instaPayCancelText}>{getText('Cancel', 'إلغاء')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={pharaohHead} style={styles.logoImage} />
      </View>

      <View style={styles.languageToggle}>
        <TouchableOpacity style={[styles.languageToggleButton, selectedLanguage === 'English' && styles.activeLanguage]}>
          <Text style={[styles.languageToggleText, selectedLanguage === 'English' && styles.activeLanguageText]}>EN</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.languageToggleButton, selectedLanguage === 'Arabic' && styles.activeLanguage]}>
          <Text style={[styles.languageToggleText, selectedLanguage === 'Arabic' && styles.activeLanguageText]}>AR</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{getText('Select Payment Method', 'اختر طريقة الدفع')}</Text>
          <Text style={styles.subtitle}>{getServiceTitle()}</Text>

          <View style={styles.bookingSummary}>
            <Text style={styles.summaryTitle}>{getText('Booking Summary', 'ملخص الحجز')}</Text>
            <Text style={styles.summaryText}>
              {getText('Service:', 'الخدمة:')} {getServiceTitle()}
            </Text>
            <Text style={styles.summaryText}>
              {getText('Date & Time:', 'التاريخ والوقت:')} {selectedDateTime}
            </Text>

            {driverDetails && (
              <>
                <Text style={styles.summaryText}>
                  {getText('Driver:', 'السائق:')} {driverDetails.name}
                </Text>
                <Text style={styles.summaryText}>
                  {getText('Vehicle:', 'المركبة:')} {driverDetails.vehicle_model}
                </Text>
                <Text style={styles.summaryPrice}>
                  {getText('Total Amount:', 'المبلغ الإجمالي:')} {driverDetails.price} EGP
                </Text>
              </>
            )}
          </View>

          <View style={styles.paymentContainer}>
            <Text style={styles.paymentTitle}>{getText('Choose Payment Method', 'اختر طريقة الدفع')}</Text>

            {['Cash', 'InstaPay', 'CreditCard'].map((method) => (
              <TouchableOpacity
                key={method}
                style={[styles.paymentOption, selectedPayment === method && styles.selectedPaymentOption]}
                onPress={() => handlePaymentSelect(method)}
              >
                <View style={styles.paymentOptionContent}>
                  <Text style={styles.paymentIcon}>
                    {method === 'Cash' ? '💵' : method === 'InstaPay' ? '📱' : '💳'}
                  </Text>
                  <Text style={styles.paymentText}>
                    {method === 'Cash'
                      ? getText('Cash', 'نقداً')
                      : method === 'InstaPay'
                      ? getText('InstaPay', 'إنستاباي')
                      : getText('Credit Card', 'بطاقة ائتمان')}
                  </Text>
                </View>
                {selectedPayment === method && <Text style={styles.selectedIcon}>✅</Text>}
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.confirmButton, (!selectedPayment || isBooking) && styles.disabledButton]}
            onPress={handleConfirmBooking}
            disabled={!selectedPayment || isBooking}
          >
            {isBooking ? (
              <ActivityIndicator color={styles.confirmButtonText.color} />
            ) : (
              <Text style={styles.confirmButtonText}>{getText('Confirm Booking', 'تأكيد الحجز')}</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      {renderInstaPayModal()}
    </View>
  );
};

export default PaymentSelectionScreen;
