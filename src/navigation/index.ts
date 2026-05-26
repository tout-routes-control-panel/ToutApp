export type RootStackParamList = {
  Welcome: undefined;
  Home: undefined;
  LanguageSelection: undefined;
  UserTypeSelection: undefined;

  // Captain Flow
  CaptainAuthSelection: { selectedLanguage: string };
  CaptainRegister: { selectedLanguage: string; vehicleType: string };
  CaptainLogin: { selectedLanguage: string; vehicleType: string };
  CaptainDashboard: { selectedLanguage: string; token: string; captain: any };
  CaptainRateSettings: { selectedLanguage: string; token: string };
  CaptainVehicleTypeSelection: { selectedLanguage: string };
  LiveDriversMap: { selectedLanguage: string; token: string };

  // User Flow
  UserAuthSelection: { selectedLanguage: string };
  UserRegister: { selectedLanguage: string };
  UserLogin: { selectedLanguage: string };
  UserDashboard: { selectedLanguage: string; token: string; userData: any };

  TripInProgress: { 
    selectedLanguage: string; 
    token: string; 
    bookingDetails: any; 
    captain: any;
  };

  TripHistory: { selectedLanguage: string; token: string };

  // Booking Flow
  GovernorateSelection: { selectedLanguage: string; token: string; userData: any };
  DestinationSelection: {
    selectedLanguage: string;
    token: string;
    governorate: any;
    fromLocation: { latitude: number; longitude: number; address: string };
    serviceType: string;
    userData: any;
  };
  TimeSelection: {
    selectedLanguage: string;
    token: string;
    governorate: any;
    fromLocation: { latitude: number; longitude: number; address: string };
    toLocation: { latitude: number; longitude: number; address: string };
    serviceType: string;
    userData: any;
  };
  DriverSelection: {
    selectedLanguage: string;
    token: string;
    fromLocation: { latitude: number; longitude: number; address: string };
    toLocation: { latitude: number; longitude: number; address: string };
    governorate: { name_en: string; name_ar: string };
    serviceType: string;
    userData: { name: string; phone: string; email?: string };
    selectedDateTime: string;
  };
  BookCaptainScreen: {
    selectedLanguage: string;
    token: string;
    fromLocation: any;
    toLocation: any;
    governorate: any;
    serviceType: string;
    userData: any;
  };
  PaymentSelection: {
    selectedLanguage: string;
    token: string;
    serviceType: string;
    fromLocation: { latitude: number; longitude: number; address: string };
    toLocation: { latitude: number; longitude: number; address: string };
    selectedDateTime: string;
    userData: { name: string; phone: string; email?: string };
    driverDetails: any;
  };

  // Reviews
  SubmitReview: {
    selectedLanguage: string;
    token: string;
    bookingDetails: {
      booking_id: number;
      captain_name: string;
    };
  };
  CaptainReviews: {
    captainId: number;
    captainName: string;
  };
};
