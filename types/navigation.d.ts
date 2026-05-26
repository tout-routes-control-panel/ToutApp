export type RootStackParamList = {
  // =========================
  // 🌍 BASIC FLOW
  // =========================
  Welcome: undefined;
  Home: undefined;
  LanguageSelection: undefined;
  UserTypeSelection: undefined;

  // =========================
  // 👨‍✈️ CAPTAIN FLOW
  // =========================

  CaptainAuthSelection: {
    selectedLanguage: string;
  };

  CaptainVehicleTypeSelection: {
    selectedLanguage: string;
  };

  CaptainCarDetails: {
    selectedLanguage: 'English' | 'Arabic';
    vehicleType: 'WithVehicle' | 'WithoutVehicle' | 'Scooter';
  };

  PendingApproval: {
    selectedLanguage: string;
  };

  // ✅ MATCHED WITH CaptainServiceSelectionScreen.tsx
  CaptainServiceSelection: {
    selectedLanguage: 'English' | 'Arabic';
    vehicleType?: any;
    pricing?: any;
    captainData?: any;
    token?: string;
    governorate?: any;
  };

  CaptainGovernorateSelection: {
    selectedLanguage: string;
    vehicleType: 'WithVehicle' | 'WithoutVehicle' | 'Scooter';
    services: string[];
    pricing: {
      Economy: number;
      Family: number;
      Medical: number;
      Luxury: number;
      'School Trips': number;
    };
    captainData?: any;
    token?: string;
  };

  // ✅ FIXED: Renamed from CaptainRegister to CaptainRegisterScreen
  CaptainRegisterScreen: {
    selectedLanguage: string;
    vehicleType: 'WithVehicle' | 'WithoutVehicle' | 'Scooter';
    services: string[];
    governorate: string;
    pricing: {
      Economy: number;
      Family: number;
      Medical: number;
      Luxury: number;
      'School Trips': number;
    };
  };

  CaptainLogin: {
    selectedLanguage: string;
    vehicleType: 'WithVehicle' | 'WithoutVehicle' | 'Scooter';
  };

  // =========================
  // ✅ APPROVAL SYSTEM
  // =========================

  RegistrationSuccess: {
    selectedLanguage: string;
  };

  CaptainDashboard: {
    selectedLanguage: string;
    token: string;
    captainId: number;
    vehicleType?: 'WithVehicle' | 'WithoutVehicle' | 'Scooter';
  };

  // =========================
  // 👨‍✈️ FEATURES (AFTER APPROVAL)
  // =========================

  CaptainRateSettings: {
    selectedLanguage: string;
    token: string;
    captainId: number;
  };

  // ✅ FIXED RED UNDERLINE ISSUE HERE
  CaptainHourlyRateScreen: {
    selectedLanguage?: string;
    token: string;
    captainId: number | null;
  };

  ScooterRateScreen: {
    selectedLanguage?: string;
    token: string;
    scooterId: number | null;
  };

  CaptainTripHistory: {
    selectedLanguage: string;
    token: string;
    captainId: number;
  };

  LiveDriversMap: {
    selectedLanguage: string;
    token: string;
  };

  // =========================
  // 👤 USER FLOW
  // =========================

  UserAuthSelection: {
    selectedLanguage: string;
  };

  UserRegister: {
    selectedLanguage: string;
  };

  UserLogin: {
    selectedLanguage: string;
  };

  UserDashboard: {
    selectedLanguage: string;
    token: string;
    userData: any;
  };

  UserGovernorateSelection: {
    selectedLanguage: string;
    token: string;
    userData: any;
  };

  UserServiceSelection: {
    selectedLanguage: string;
    token: string;
    userData: any;
    governorate: string;
  };

  TripInProgress: {
    selectedLanguage: string;
    token: string;
    bookingDetails: any;
    captain: any;
  };

  TripHistory: {
    selectedLanguage: string;
    token: string;
  };

  BookingStatusScreen: {
    bookingDetails: any;
    token: string;
    selectedLanguage: string;
  };

  UserTripMap: {
    bookingDetails: any;
    token: string;
    selectedLanguage: string;
  };

  // =========================
  // 🚕 BOOKING FLOW
  // =========================

  GovernorateSelection: {
    selectedLanguage: string;
    token: string;
    userData: any;
  };

  ServiceSelection: {
    selectedLanguage: string;
    token: string;
    governorate: string;
    userData: any;
    category: string;
  };

  DestinationSelection: {
    selectedLanguage: string;
    token: string;
    governorate: any;
    serviceType: string;
    userData: any;
    category: string;
    vehicleType?: string;
    packageDetails?: any;
    bookingDetails?: any;
    fromLocation?: {
      latitude: number;
      longitude: number;
      address: string;
    };
  };

  TimeSelection: {
    selectedLanguage: string;
    token: string;
    governorate: any;
    fromLocation: {
      latitude: number;
      longitude: number;
      address: string;
    };
    toLocation: {
      latitude: number;
      longitude: number;
      address: string;
    };
    serviceType: string;
    userData: any;
  };

  DriverSelection: {
    selectedLanguage: string;
    token: string;
    fromLocation: {
      latitude: number;
      longitude: number;
      address: string;
    };
    toLocation: {
      latitude: number;
      longitude: number;
      address: string;
    };
    governorate: {
      name_en: string;
      name_ar: string;
    };
    serviceType: string;
    userData: {
      name: string;
      phone: string;
      email?: string;
    };
    selectedDateTime: string;
  };

  BookCaptainScreen: {
    selectedLanguage: string;
    token: string;
    fromLocation?: any;
    toLocation?: any;
    governorate?: any;
    serviceType?: string;
    userData?: any;
  };

  PaymentSelection: {
    selectedLanguage: string;
    token: string;
    serviceType: string;
    fromLocation: {
      latitude: number;
      longitude: number;
      address: string;
    };
    toLocation: {
      latitude: number;
      longitude: number;
      address: string;
    };
    selectedDateTime: string;
    userData: {
      name: string;
      phone: string;
      email?: string;
    };
    driverDetails: any;
  };

  // =========================
  // 📦 NEW SERVICES SCREENS
  // =========================

  PackageDetails: {
    selectedLanguage: string;
    token: string;
    userData: any;
    governorate: string;
    category: string;
    serviceType: string;
  };

  CaptainBookingDetails: {
    selectedLanguage: string;
    token: string;
    userData: any;
    governorate: string;
    category: string;
    serviceType: string;
  };

  // =========================
  // ⭐ REVIEW FLOW
  // =========================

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

  // ADDED: ScooterBookingScreen
  ScooterBookingScreen: {
    selectedLanguage: string;
    token: string;
    userData: any;
  };
};