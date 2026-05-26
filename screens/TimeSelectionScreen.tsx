import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
  Image,
  Dimensions,
  ImageBackground,
  NativeSyntheticEvent,
  NativeScrollEvent,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { COLORS } from '../styles/theme';

const { width, height } = Dimensions.get('window');
const ITEM_HEIGHT = 44;
const VISIBLE_ITEMS = 3;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;

const TimeSelectionScreen: React.FC<any> = ({ route }) => {
  const navigation = useNavigation();
  const {
    selectedLanguage,
    userData,
    token,
    serviceType,
    governorate,
    fromLocation,
    toLocation,
    category,
  } = route.params || {};

  // --- State ---
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedHour, setSelectedHour] = useState('11');
  const [selectedMinute, setSelectedMinute] = useState('30');
  const [selectedPeriod, setSelectedPeriod] = useState('PM');
  
  // New States

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAddressType, setSelectedAddressType] = useState<string | null>(null);
  


  const hourScrollRef = useRef<ScrollView>(null);
  const minuteScrollRef = useRef<ScrollView>(null);
  const periodScrollRef = useRef<ScrollView>(null);

  const getText = (en: string, ar: string) =>
    selectedLanguage === 'Arabic' ? ar : en;

  // --- Data ---
  const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
  const periods = ['AM', 'PM'];

  // --- Calendar Logic ---
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, currentMonth: false, date: new Date(year, month - 1, prevMonthLastDay - i) });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, currentMonth: true, date: new Date(year, month, i) });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, currentMonth: false, date: new Date(year, month + 1, i) });
    }
    return days;
  };

  const changeMonth = (offset: number) => {
    const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1);
    setCurrentMonth(newMonth);
  };

  const isSameDay = (d1: Date, d2: Date) => 
    d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();

  // --- Wheel Picker Logic ---
  const onScrollEnd = (type: 'hour' | 'minute' | 'period', event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = event.nativeEvent.contentOffset.y;
    const index = Math.round(y / ITEM_HEIGHT);
    
    if (type === 'hour') setSelectedHour(hours[index] || '12');
    else if (type === 'minute') setSelectedMinute(minutes[index] || '00');
    else if (type === 'period') setSelectedPeriod(periods[index] || 'AM');
  };

  const scrollToValue = (type: 'hour' | 'minute' | 'period', value: string) => {
    const data = type === 'hour' ? hours : type === 'minute' ? minutes : periods;
    const index = data.indexOf(value);
    const ref = type === 'hour' ? hourScrollRef : type === 'minute' ? minuteScrollRef : periodScrollRef;
    
    if (index !== -1) {
      ref.current?.scrollTo({ y: index * ITEM_HEIGHT, animated: true });
      if (type === 'hour') setSelectedHour(value);
      else if (type === 'minute') setSelectedMinute(value);
      else if (type === 'period') setSelectedPeriod(value);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollToValue('hour', selectedHour);
      scrollToValue('minute', selectedMinute);
      scrollToValue('period', selectedPeriod);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleAddressSelect = (type: string) => {
    setSelectedAddressType(type);
    if (type === 'new') {
      Alert.alert(getText('Add Address', 'إضافة عنوان'), getText('Opening address picker...', 'جاري فتح اختيار العنوان...'));
    } else {
      setSearchQuery(type === 'home' ? 'Home / المنزل' : 'Work / العمل');
    }
  };

  const handleConfirmTime = () => {
    const formattedDate = selectedDate.toISOString().split('T')[0];
    const selectedDateTime = `${formattedDate} ${selectedHour}:${selectedMinute} ${selectedPeriod}`;

    navigation.navigate('DriverSelection', {
      selectedLanguage,
      userData,
      token,
      serviceType,
      governorate,
      fromLocation,
      toLocation,
      selectedDateTime,
      category,

    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <View style={styles.logoWrapper}>
            <Image source={require('../assets/images/tout-logo-wings.png')} style={styles.wingsLogo} resizeMode="contain" />
            <Text style={styles.brandName}>TOUT</Text>
          </View>
          <View style={styles.ankhContainer}><Text style={styles.ankhIcon}>☥</Text></View>
        </View>

        {/* Place Search & Address Section */}
        <View style={styles.searchSection}>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder={getText('Search for a place...', 'ابحث عن مكان...')}
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          
          <View style={styles.addressOptionsRow}>
            <TouchableOpacity 
              style={[styles.addressButton, selectedAddressType === 'home' && styles.selectedAddressButton]} 
              onPress={() => handleAddressSelect('home')}
            >
              <Text style={styles.addressButtonIcon}>🏠</Text>
              <Text style={styles.addressButtonText}>{getText('Home', 'المنزل')}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.addressButton, selectedAddressType === 'work' && styles.selectedAddressButton]} 
              onPress={() => handleAddressSelect('work')}
            >
              <Text style={styles.addressButtonIcon}>💼</Text>
              <Text style={styles.addressButtonText}>{getText('Work', 'العمل')}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.addressButton, selectedAddressType === 'new' && styles.selectedAddressButton]} 
              onPress={() => handleAddressSelect('new')}
            >
              <Text style={styles.addressButtonIcon}>➕</Text>
              <Text style={styles.addressButtonText}>{getText('New', 'جديد')}</Text>
            </TouchableOpacity>
          </View>
        </View>



        {/* Calendar */}
        <View style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            <TouchableOpacity onPress={() => changeMonth(-1)}><Text style={styles.calendarArrow}>‹</Text></TouchableOpacity>
            <Text style={styles.calendarMonth}>
              {currentMonth.toLocaleString('default', { month: 'long' }).toUpperCase()} {currentMonth.getFullYear()}
            </Text>
            <TouchableOpacity onPress={() => changeMonth(1)}><Text style={styles.calendarArrow}>›</Text></TouchableOpacity>
          </View>
          <View style={styles.weekDaysRow}>
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => <Text key={day} style={styles.weekDayText}>{day}</Text>)}
          </View>
          <View style={styles.calendarGrid}>
            {getDaysInMonth(currentMonth).map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={[styles.dayCell, isSameDay(item.date, selectedDate) && styles.selectedDayCell]}
                onPress={() => setSelectedDate(item.date)}
              >
                <Text style={[styles.dayText, isSameDay(item.date, selectedDate) && styles.selectedDayText, !item.currentMonth && styles.otherMonthDay]}>
                  {item.day}
                </Text>
                {isSameDay(item.date, selectedDate) && <Text style={styles.scarabSmall}>𓆣</Text>}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Time Picker */}
        <View style={styles.timeSection}>
          <View style={styles.timeSectionHeader}>
            <View style={styles.columnIcon}><Text style={styles.columnIconText}>🏛️</Text></View>
            <Text style={styles.timeSectionTitle}>{getText('SELECT TIME', 'اختر الوقت')}</Text>
            <View style={styles.columnIcon}><Text style={styles.columnIconText}>🏛️</Text></View>
          </View>

          <View style={styles.pickerContainer}>
            <Image source={require('../assets/images/nefertiti-left.png')} style={styles.nefertitiImage} resizeMode="contain" />
            <View style={styles.wheelsRow}>
              
              {/* Hours Wheel */}
              <View style={styles.wheelColumn}>
                <ScrollView
                  ref={hourScrollRef}
                  showsVerticalScrollIndicator={false}
                  snapToInterval={ITEM_HEIGHT}
                  decelerationRate="fast"
                  onMomentumScrollEnd={(e) => onScrollEnd('hour', e)}
                  onScrollEndDrag={(e) => onScrollEnd('hour', e)}
                  contentContainerStyle={styles.wheelContent}
                  nestedScrollEnabled={true}
                >
                  {hours.map((h) => (
                    <TouchableOpacity key={h} style={styles.wheelItem} onPress={() => scrollToValue('hour', h)}>
                      <Text style={[styles.wheelText, selectedHour === h && styles.selectedWheelText]}>{h}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <Text style={styles.timeSeparator}>:</Text>

              {/* Minutes Wheel */}
              <View style={styles.wheelColumn}>
                <ScrollView
                  ref={minuteScrollRef}
                  showsVerticalScrollIndicator={false}
                  snapToInterval={ITEM_HEIGHT}
                  decelerationRate="fast"
                  onMomentumScrollEnd={(e) => onScrollEnd('minute', e)}
                  onScrollEndDrag={(e) => onScrollEnd('minute', e)}
                  contentContainerStyle={styles.wheelContent}
                  nestedScrollEnabled={true}
                >
                  {minutes.map((m) => (
                    <TouchableOpacity key={m} style={styles.wheelItem} onPress={() => scrollToValue('minute', m)}>
                      <Text style={[styles.wheelText, selectedMinute === m && styles.selectedWheelText]}>{m}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <Text style={styles.timeSeparator}>:</Text>

              {/* Period Wheel */}
              <View style={styles.wheelColumn}>
                <ScrollView
                  ref={periodScrollRef}
                  showsVerticalScrollIndicator={false}
                  snapToInterval={ITEM_HEIGHT}
                  decelerationRate="fast"
                  onMomentumScrollEnd={(e) => onScrollEnd('period', e)}
                  onScrollEndDrag={(e) => onScrollEnd('period', e)}
                  contentContainerStyle={styles.wheelContent}
                  nestedScrollEnabled={true}
                >
                  {periods.map((p) => (
                    <TouchableOpacity key={p} style={styles.wheelItem} onPress={() => scrollToValue('period', p)}>
                      <Text style={[styles.wheelText, selectedPeriod === p && styles.selectedWheelText]}>{p}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
              
              {/* Selection Overlay */}
              <View style={styles.selectionOverlay} pointerEvents="none">
                <View style={styles.overlayArrowLeft} />
                <View style={styles.overlayArrowRight} />
              </View>
            </View>
            <Image source={require('../assets/images/nefertiti-right.png')} style={styles.nefertitiImage} resizeMode="contain" />
          </View>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmTime}>
          <ImageBackground source={require('../assets/images/gold-button-bg.png')} style={styles.buttonBg} imageStyle={{ borderRadius: 30 }}>
            <View style={styles.buttonContent}>
              <Text style={styles.confirmButtonText}>{getText('CONFIRM TIME', 'تأكيد الوقت')}</Text>
              <Text style={styles.buttonWing}>𓅃</Text>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footerHieroglyphs}>
          <Image source={require('../assets/images/hieroglyph-border.png')} style={styles.footerBorder} resizeMode="repeat" />
          <View style={styles.footerScarab}><Text style={styles.footerScarabIcon}>𓆣</Text></View>
        </View>
      </ScrollView>

      {/* Side Borders */}
      <View style={styles.leftBorder}><Image source={require('../assets/images/side-hieroglyphs.png')} style={styles.sideImage} /></View>
      <View style={styles.rightBorder}><Image source={require('../assets/images/side-hieroglyphs.png')} style={styles.sideImage} /></View>
    </SafeAreaView>
  );
};

export default TimeSelectionScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F1E6' },
  content: { paddingHorizontal: 40, paddingTop: 20, paddingBottom: 40, alignItems: 'center' },
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 20 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E8E0CC', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(197, 165, 114, 0.3)' },
  backIcon: { fontSize: 24, color: '#001F3F' },
  logoWrapper: { alignItems: 'center' },
  wingsLogo: { width: 120, height: 40 },
  brandName: { fontSize: 24, fontWeight: '800', color: '#C5A572', letterSpacing: 4, marginTop: -10 },
  ankhContainer: { width: 40, alignItems: 'center' },
  ankhIcon: { fontSize: 32, color: '#C5A572' },
  titleSection: { alignItems: 'center', marginBottom: 20 },
  screenTitle: { fontSize: 28, fontWeight: 'bold', color: '#001F3F', letterSpacing: 2 },
  titleDivider: { flexDirection: 'row', alignItems: 'center', marginVertical: 5 },
  dividerLine: { width: 60, height: 1, backgroundColor: '#C5A572' },
  scarabIcon: { fontSize: 20, color: '#C5A572', marginHorizontal: 10 },
  screenSubtitle: { fontSize: 14, color: '#666', fontStyle: 'italic' },
  
  // Search Styles
  searchSection: { width: '100%', marginBottom: 20 },
  searchInputContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FDFBF7', 
    borderRadius: 15, 
    paddingHorizontal: 15, 
    height: 50, 
    borderWidth: 1, 
    borderColor: 'rgba(197, 165, 114, 0.4)',
    marginBottom: 10
  },
  searchIcon: { fontSize: 18, marginRight: 10 },
  searchInput: { 
    flex: 1, 
    fontSize: 16, 
    color: '#001F3F', 
    fontWeight: '700' 
  },
  addressOptionsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  addressButton: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#E8E0CC', 
    paddingVertical: 8, 
    borderRadius: 10, 
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(197, 165, 114, 0.2)'
  },
  selectedAddressButton: { backgroundColor: '#C5A572', borderColor: '#001F3F' },
  addressButtonIcon: { fontSize: 14, marginRight: 5 },
  addressButtonText: { fontSize: 12, fontWeight: '600', color: '#001F3F' },

  // Map Card Styles
  mapCard: { 
    width: '100%', 
    backgroundColor: '#FDFBF7', 
    borderRadius: 20, 
    overflow: 'hidden',
    borderWidth: 1, 
    borderColor: 'rgba(197, 165, 114, 0.4)', 
    marginBottom: 20 
  },
  mapHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(197, 165, 114, 0.1)'
  },
  mapTitle: { fontSize: 14, fontWeight: 'bold', color: '#001F3F', letterSpacing: 1 },
  nearbyToggle: { flexDirection: 'row', alignItems: 'center' },
  nearbyLabel: { fontSize: 12, fontWeight: 'bold', color: '#C5A572', marginRight: 8 },
  mapWrapper: { width: '100%', height: 200 },
  map: { flex: 1 },
  userMarker: { backgroundColor: 'white', padding: 5, borderRadius: 20, elevation: 5 },
  userMarkerIcon: { fontSize: 16 },
  carMarker: { width: 30, height: 30 },

  calendarCard: { width: '100%', backgroundColor: '#FDFBF7', borderRadius: 20, padding: 15, borderWidth: 1, borderColor: 'rgba(197, 165, 114, 0.4)', marginBottom: 20 },
  calendarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  calendarArrow: { fontSize: 24, color: '#C5A572', paddingHorizontal: 10 },
  calendarMonth: { fontSize: 18, fontWeight: 'bold', color: '#001F3F', letterSpacing: 1 },
  weekDaysRow: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: 'rgba(197, 165, 114, 0.2)', paddingBottom: 10, marginBottom: 10 },
  weekDayText: { width: (width - 110) / 7, textAlign: 'center', fontSize: 10, color: '#666', fontWeight: '600' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: (width - 110) / 7, height: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 5 },
  selectedDayCell: { backgroundColor: '#001F3F', borderRadius: 20, borderWidth: 1, borderColor: '#C5A572' },
  dayText: { fontSize: 14, color: '#001F3F', fontWeight: '500' },
  selectedDayText: { color: '#FFFFFF', fontWeight: 'bold' },
  otherMonthDay: { color: 'rgba(0,0,0,0.2)' },
  scarabSmall: { fontSize: 10, color: '#C5A572', position: 'absolute', bottom: 2 },
  timeSection: { width: '100%', backgroundColor: '#FDFBF7', borderRadius: 20, padding: 15, borderWidth: 1, borderColor: 'rgba(197, 165, 114, 0.4)', marginBottom: 20 },
  timeSectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  columnIcon: { width: 30, height: 30, justifyContent: 'center', alignItems: 'center' },
  columnIconText: { fontSize: 18 },
  timeSectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#001F3F', marginHorizontal: 15, letterSpacing: 1 },
  pickerContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nefertitiImage: { width: 60, height: 120 },
  wheelsRow: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: PICKER_HEIGHT },
  wheelColumn: { width: 50, height: PICKER_HEIGHT, backgroundColor: '#F5F1E6', borderRadius: 10, borderWidth: 1, borderColor: 'rgba(197, 165, 114, 0.2)', overflow: 'hidden' },
  wheelContent: { paddingVertical: ITEM_HEIGHT },
  wheelItem: { height: ITEM_HEIGHT, justifyContent: 'center', alignItems: 'center' },
  wheelText: { fontSize: 18, color: '#666' },
  selectedWheelText: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF' },
  timeSeparator: { fontSize: 24, fontWeight: 'bold', color: '#C5A572', marginHorizontal: 5 },
  selectionOverlay: { position: 'absolute', width: '100%', height: ITEM_HEIGHT, backgroundColor: '#001F3F', zIndex: -1, borderRadius: 5, borderWidth: 1, borderColor: '#C5A572' },
  overlayArrowLeft: { position: 'absolute', left: -10, top: 15, width: 0, height: 0, borderTopWidth: 7, borderBottomWidth: 7, borderRightWidth: 10, borderTopColor: 'transparent', borderBottomColor: 'transparent', borderRightColor: '#C5A572' },
  overlayArrowRight: { position: 'absolute', right: -10, top: 15, width: 0, height: 0, borderTopWidth: 7, borderBottomWidth: 7, borderLeftWidth: 10, borderTopColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: '#C5A572' },
  confirmButton: { width: '100%', height: 60, borderRadius: 30, overflow: 'hidden', marginTop: 10 },
  buttonBg: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  buttonContent: { flexDirection: 'row', alignItems: 'center' },
  buttonWing: { fontSize: 24, color: '#001F3F', marginHorizontal: 15 },
  confirmButtonText: { fontSize: 18, fontWeight: 'bold', color: '#001F3F', letterSpacing: 1 },
  footerHieroglyphs: { width: '100%', height: 40, marginTop: 30, alignItems: 'center', justifyContent: 'center' },
  footerBorder: { width: '100%', height: 10, opacity: 0.5 },
  footerScarab: { position: 'absolute', backgroundColor: '#F5F1E6', paddingHorizontal: 10 },
  footerScarabIcon: { fontSize: 24, color: '#C5A572' },
  leftBorder: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 30, borderRightWidth: 1, borderRightColor: 'rgba(197, 165, 114, 0.3)' },
  rightBorder: { position: 'absolute', right: 0, top: 0, bottom: 0, width: 30, borderLeftWidth: 1, borderLeftColor: 'rgba(197, 165, 114, 0.3)' },
  sideImage: { width: '100%', height: '100%', opacity: 0.3 },
});