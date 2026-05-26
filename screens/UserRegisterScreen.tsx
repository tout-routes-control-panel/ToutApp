import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../styles/theme';

interface UserRegisterScreenProps {
  navigation: any;
  route: any;
}

const UserRegisterScreen: React.FC<UserRegisterScreenProps> = ({ navigation, route }) => {
  const { selectedLanguage = 'English' } = route.params || {};

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    profileImage: null as any,
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const getText = (en: string, ar: string) =>
    selectedLanguage === 'Arabic' ? ar : en;

  const handlePickImage = () => {
    launchImageLibrary({ mediaType: 'photo', quality: 0.8 }, (response) => {
      if (response.didCancel) return;
      if (response.errorCode) {
        Alert.alert(getText('Error', 'خطأ'), response.errorMessage || 'Image picker error');
        return;
      }
      if (response.assets && response.assets.length > 0) {
        setFormData({ ...formData, profileImage: response.assets[0] });
      }
    });
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      Alert.alert(getText('Error', 'خطأ'), getText('Please enter your full name', 'يرجى إدخال اسمك الكامل'));
      return false;
    }
    if (!formData.email.trim()) {
      Alert.alert(getText('Error', 'خطأ'), getText('Please enter your email', 'يرجى إدخال بريدك الإلكتروني'));
      return false;
    }
    if (!formData.phone.trim()) {
      Alert.alert(getText('Error', 'خطأ'), getText('Please enter your phone number', 'يرجى إدخال رقم هاتفك'));
      return false;
    }
    if (formData.password.length < 6) {
      Alert.alert(getText('Error', 'خطأ'), getText('Password must be at least 6 characters', 'يجب أن تكون كلمة المرور 6 أحرف على الأقل'));
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert(getText('Error', 'خطأ'), getText('Passwords do not match', 'كلمات المرور غير متطابقة'));
      return false;
    }
    if (!agreedToTerms) {
      Alert.alert(getText('Error', 'خطأ'), getText('Please agree to terms and conditions', 'يرجى الموافقة على الشروط والأحكام'));
      return false;
    }
    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const data = {
        name: formData.fullName,
        email: formData.email,
        phone_number: formData.phone,
        password: formData.password,
      };

      const response = await fetch('https://toutsroutes.com/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Registration failed');
      }

      Alert.alert(
        getText('Success', 'نجاح'),
        getText('Registration successful! Please login.', 'تم التسجيل بنجاح! يرجى تسجيل الدخول.')
      );

      navigation.replace('UserLogin', { selectedLanguage });
    } catch (error: any) {
      Alert.alert(getText('Error', 'خطأ'), error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Logo */}
      <View style={styles.logoContainer}>
        <Image 
          source={require('../assets/images/tout-logo.png')} 
          style={styles.logo} 
          resizeMode="contain" 
        />
        <Text style={styles.appName}>TOUT</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>
        {getText('Create Account', 'إنشاء حساب')}
      </Text>

      <Text style={styles.subtitle}>
        {getText('Join our luxury experience', 'انضم إلى تجربتنا الفاخرة')}
      </Text>

      {/* Profile Photo Upload (Optional) */}
      <View style={styles.photoUploadContainer}>
        <TouchableOpacity 
          style={styles.photoCircle} 
          onPress={handlePickImage}
          disabled={loading}
        >
          {formData.profileImage ? (
            <Image source={{ uri: formData.profileImage.uri }} style={styles.profilePreview} />
          ) : (
            <View style={styles.photoPlaceholder}>
              <Text style={styles.photoPlaceholderText}>+</Text>
              <Text style={styles.photoLabel}>
                {getText('Add Photo', 'إضافة صورة')}
              </Text>
            </View>
          )}
        </TouchableOpacity>
        <Text style={styles.optionalText}>
          ({getText('Optional', 'اختياري')})
        </Text>
      </View>

      {/* Full Name Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{getText('Full Name', 'الاسم الكامل')}</Text>
        <TextInput
          style={styles.input}
          placeholder={getText('Enter your full name', 'أدخل اسمك الكامل')}
          placeholderTextColor={COLORS.NEUTRAL_MEDIUM}
          value={formData.fullName}
          onChangeText={(fullName) => setFormData({ ...formData, fullName })}
          editable={!loading}
        />
      </View>

      {/* Email Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{getText('Email', 'البريد الإلكتروني')}</Text>
        <TextInput
          style={styles.input}
          placeholder={getText('Enter your email', 'أدخل بريدك الإلكتروني')}
          placeholderTextColor={COLORS.NEUTRAL_MEDIUM}
          value={formData.email}
          onChangeText={(email) => setFormData({ ...formData, email })}
          keyboardType="email-address"
          editable={!loading}
        />
      </View>

      {/* Phone Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{getText('Phone Number', 'رقم الهاتف')}</Text>
        <TextInput
          style={styles.input}
          placeholder={getText('Enter your phone number', 'أدخل رقم هاتفك')}
          placeholderTextColor={COLORS.NEUTRAL_MEDIUM}
          value={formData.phone}
          onChangeText={(phone) => setFormData({ ...formData, phone })}
          keyboardType="phone-pad"
          editable={!loading}
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{getText('Password', 'كلمة المرور')}</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder={getText('Enter your password', 'أدخل كلمة المرور')}
            placeholderTextColor={COLORS.NEUTRAL_MEDIUM}
            secureTextEntry={!showPassword}
            value={formData.password}
            onChangeText={(password) => setFormData({ ...formData, password })}
            editable={!loading}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={styles.eyeText}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Confirm Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{getText('Confirm Password', 'تأكيد كلمة المرور')}</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder={getText('Confirm your password', 'أكد كلمة المرور')}
            placeholderTextColor={COLORS.NEUTRAL_MEDIUM}
            secureTextEntry={!showConfirmPassword}
            value={formData.confirmPassword}
            onChangeText={(confirmPassword) => setFormData({ ...formData, confirmPassword })}
            editable={!loading}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <Text style={styles.eyeText}>{showConfirmPassword ? '👁️' : '👁️‍🗨️'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Terms and Conditions */}
      <View style={styles.termsContainer}>
        <TouchableOpacity
          style={styles.checkbox}
          onPress={() => setAgreedToTerms(!agreedToTerms)}
          disabled={loading}
        >
          <View style={[styles.checkboxBox, agreedToTerms && styles.checkboxBoxChecked]}>
            {agreedToTerms && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </TouchableOpacity>
        <Text style={styles.termsText}>
          {getText('I agree to the Terms and Conditions', 'أوافق على الشروط والأحكام')}
        </Text>
      </View>

      {/* Register Button */}
      <TouchableOpacity
        style={[styles.registerButton, loading && styles.disabledButton]}
        onPress={handleRegister}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.PRIMARY_DARK} size="large" />
        ) : (
          <Text style={styles.registerButtonText}>
            {getText('REGISTER', 'تسجيل')}
          </Text>
        )}
      </TouchableOpacity>

      {/* Login Link */}
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>
          {getText('Already have an account? ', 'هل لديك حساب بالفعل؟ ')}
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('UserLogin', { selectedLanguage })}
          disabled={loading}
        >
          <Text style={styles.loginLink}>
            {getText('Login', 'دخول')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer Decoration */}
      <View style={styles.footer}>
        <View style={styles.divider} />
        <Text style={styles.footerText}>✦</Text>
        <View style={styles.divider} />
      </View>
    </ScrollView>
  );
};

export default UserRegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
  },
  contentContainer: {
    paddingHorizontal: SPACING.LG,
    paddingTop: SPACING.LG,
    paddingBottom: SPACING.XXL,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: SPACING.XL,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: SPACING.SM,
  },
  appName: {
    fontSize: TYPOGRAPHY.SIZE_H2,
    fontWeight: '800',
    color: COLORS.ACCENT_GOLD,
    letterSpacing: 4,
  },
  title: {
    fontSize: TYPOGRAPHY.SIZE_H2,
    fontWeight: '700',
    color: COLORS.PRIMARY_LIGHT,
    textAlign: 'center',
    marginBottom: SPACING.SM,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.NEUTRAL_LIGHT,
    textAlign: 'center',
    marginBottom: SPACING.XL,
  },
  photoUploadContainer: {
    alignItems: 'center',
    marginBottom: SPACING.XL,
  },
  photoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.PRIMARY_MEDIUM,
    borderWidth: 2,
    borderColor: COLORS.ACCENT_GOLD,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: SPACING.XS,
  },
  profilePreview: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    alignItems: 'center',
  },
  photoPlaceholderText: {
    fontSize: 32,
    color: COLORS.ACCENT_GOLD,
    fontWeight: 'bold',
  },
  photoLabel: {
    fontSize: 12,
    color: COLORS.ACCENT_GOLD,
    marginTop: -4,
  },
  optionalText: {
    fontSize: 12,
    color: COLORS.NEUTRAL_MEDIUM,
    fontStyle: 'italic',
  },
  inputContainer: {
    marginBottom: SPACING.LG,
  },
  inputLabel: {
    fontSize: TYPOGRAPHY.SIZE_H5,
    fontWeight: '600',
    color: COLORS.ACCENT_GOLD,
    marginBottom: SPACING.SM,
  },
  input: {
    backgroundColor: COLORS.PRIMARY_MEDIUM,
    borderWidth: 1,
    borderColor: COLORS.ACCENT_GOLD,
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.MD,
    color: COLORS.PRIMARY_LIGHT,
    fontSize: TYPOGRAPHY.SIZE_BODY,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.PRIMARY_MEDIUM,
    borderWidth: 1,
    borderColor: COLORS.ACCENT_GOLD,
    borderRadius: BORDER_RADIUS.LG,
  },
  passwordInput: {
    flex: 1,
    padding: SPACING.MD,
    color: COLORS.PRIMARY_LIGHT,
    fontSize: TYPOGRAPHY.SIZE_BODY,
  },
  eyeIcon: {
    paddingHorizontal: SPACING.MD,
  },
  eyeText: {
    fontSize: TYPOGRAPHY.SIZE_H4,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.XL,
  },
  checkbox: {
    marginRight: SPACING.MD,
  },
  checkboxBox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: COLORS.ACCENT_GOLD,
    borderRadius: BORDER_RADIUS.SM,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: COLORS.ACCENT_GOLD,
  },
  checkmark: {
    color: COLORS.PRIMARY_DARK,
    fontWeight: 'bold',
    fontSize: TYPOGRAPHY.SIZE_H5,
  },
  termsText: {
    flex: 1,
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.NEUTRAL_LIGHT,
  },
  registerButton: {
    backgroundColor: COLORS.ACCENT_GOLD,
    borderRadius: BORDER_RADIUS.LG,
    paddingVertical: SPACING.MD,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.LG,
    shadowColor: COLORS.ACCENT_GOLD,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  disabledButton: {
    opacity: 0.6,
  },
  registerButtonText: {
    fontSize: TYPOGRAPHY.SIZE_H4,
    fontWeight: '700',
    color: COLORS.PRIMARY_DARK,
    letterSpacing: 2,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    color: COLORS.NEUTRAL_LIGHT,
  },
  loginLink: {
    fontSize: TYPOGRAPHY.SIZE_BODY,
    fontWeight: '700',
    color: COLORS.ACCENT_GOLD,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.XXL,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.ACCENT_GOLD,
    opacity: 0.3,
  },
  footerText: {
    color: COLORS.ACCENT_GOLD,
    fontSize: TYPOGRAPHY.SIZE_H5,
    marginHorizontal: SPACING.MD,
  },
});