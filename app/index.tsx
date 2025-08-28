import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';

import woman from "../assets/images/labtest/woman.png"
import man from "../assets/images/labtest/man.png"
import lifestyle from '../assets/images/labtest/lifestyle.png'
import health_concern from '../assets/images/labtest/health_concern.png'

import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import '../global.css';
// Import our custom components
import Header from '../components/labtest/Header';
import Searchbar from '../components/labtest/Searchbar';
import ServiceOption from '../components/labtest/ServiceOption';
import Nabl from '../components/labtest/Nabl';
import HomeSample from '@/components/labtest/HomeSample';
import Footer from '@/components/labtest/Footer';
import Tatacertificate from '@/components/Tatacertificate';
import WomenHealth, { ScreenType } from './(tabs)/Womenhealth';

const App = () => {
  const [showFloatingButton, setShowFloatingButton] = useState(true);
  const [searchFocused, setSearchFocused] = useState(false);
  const [bookingCount, setBookingCount] = useState(0);
  const [selectedTestCategory, setSelectedTestCategory] = useState('blood'); // 'blood' or 'xray'
  const [lastApiResponse, setLastApiResponse] = useState<string>('');
  const [isTestMode, setIsTestMode] = useState(false);
  const [activeTab, setActiveTab] = useState("packages")
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("home")


  // Define interfaces for our data types
  interface Test {
    id: string;
    name: string;
    price: number;
    tests: number;
  }

  const [bookedTests, setBookedTests] = useState<Test[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for tests
  const mockTests = {
    blood: [
      { id: 'b1', name: 'Comprehensive Gold Full Body Checkup', price: 2249, tests: 86 },
      { id: 'b2', name: 'Comprehensive Silver Full Body Checkup', price: 1999, tests: 80 },
      { id: 'b3', name: 'Adult Women Package', price: 1800, tests: 45 }
    ],
    xray: [
      { id: 'x1', name: 'Comprehensive Platinum Package', price: 5129, tests: 103 },
      { id: 'x2', name: 'Good Health Silver Package with ECG', price: 949, tests: 66 },
      { id: 'x3', name: 'Ultrasound Scan Abdomen & Pelvis', price: 1200, tests: 1 }
    ],
    tests: [
      { id: 't1', name: 'Lipid Profile', price: 399, tests: 8 },
      { id: 't2', name: 'CBC (Complete Blood Count)', price: 299, tests: 21 },
      { id: 't3', name: 'Thyroid (T3, T4)', price: 439, tests: 2 }
    ]
  };

  // Mock data for women's health packages
  const womenHealthPackages = [
    {
      id: "1",
      name: "Fitness Advanced Package for Women with Smart Report",
      price: 4079,
      tests: 87
    },
    {
      id: "2",
      name: "Women Health Checkup Advanced with Smart Report",
      price: 2529,
      tests: 67
    },
    {
      id: "3",
      name: "Women Health Checkup Premium with Smart Report",
      price: 3589,
      tests: 81
    },
    {
      id: "4",
      name: "Senior Citizen Women Health Checkup Premium with Smart Report",
      price: 4299,
      tests: 101
    }
  ];

  // Simulated API call to book a test
  const bookTestAPI = async (testId: string) => {
    // Simulate API call with a promise
    return new Promise((resolve) => {
      setTimeout(() => {
        // First check in regular tests
        const test = [...mockTests.blood, ...mockTests.xray, ...mockTests.tests].find(test => test.id === testId);
        
        // If not found, check in women's health packages
        const womenPackage = womenHealthPackages.find(pkg => pkg.id === testId);
        
        if (test) {
          resolve({
            success: true,
            message: `Successfully booked ${test.name}`,
            data: test
          });
        } else if (womenPackage) {
          resolve({
            success: true,
            message: `Successfully booked ${womenPackage.name}`,
            data: womenPackage
          });
        } else {
          resolve({
            success: false,
            message: 'Test not found',
            data: null
          });
        }
      }, 500); // Simulate network delay
    });
  };


  const handleWomenHealthPackages = (): void => {
    setCurrentScreen("women-health")
  }

  const handleBookPress = async (testId?: string) => {
    setIsLoading(true);

    try {
      // If no specific testId is provided, use a default one based on the selected category
      const idToBook = testId || (selectedTestCategory === 'blood' ? 'b1' : 'x1');

      // Make the API call
      const response = await bookTestAPI(idToBook);

      // Type assertion for the response
      type ApiResponse = { success: boolean; message: string; data: Test | null };
      const typedResponse = response as ApiResponse;

      if (typedResponse.success && typedResponse.data) {
        // Update the cart count
        setBookingCount(prevCount => prevCount + 1);

        // Add the test to booked tests - ensure we're only adding non-null data
        const testData: Test = typedResponse.data; // Explicit type assertion to fix TypeScript error
        setBookedTests(prev => [...prev, testData]);

        // Store the API response for testing
        setLastApiResponse(JSON.stringify(typedResponse, null, 2));

        console.log(typedResponse.message);
      } else {
        console.log('Booking failed:', typedResponse.message);
      }
    } catch (error) {
      console.error('Error booking test:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaProvider>
      {currentScreen === "women-health" ? (
        <WomenHealth 
          onBack={() => setCurrentScreen("home")} 
          onBookPress={(id?: string) => handleBookPress(id)} 
          bookingCount={bookingCount}
        />
      ) : (
        <SafeAreaView className="flex-1 bg-white">
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />

        {/* Test Mode Toggle */}
        <View className="bg-yellow-100 px-4 py-2">
          <TouchableOpacity
            className="flex-row items-center justify-between"
            onPress={() => setIsTestMode(!isTestMode)}
          >
            <Text className="text-sm font-semibold text-gray-800">API Test Mode</Text>
            <View className={`w-10 h-6 rounded-full ${isTestMode ? 'bg-green-500' : 'bg-gray-300'} justify-center`}>
              <View className={`w-4 h-4 rounded-full bg-white ${isTestMode ? 'ml-5' : 'ml-1'}`} />
            </View>
          </TouchableOpacity>
        </View>

        {/* API Test Results */}
        {isTestMode && lastApiResponse && (
          <View className="bg-gray-100 p-4 mx-4 my-2 rounded-lg">
            <Text className="text-sm font-semibold mb-2">Last API Response:</Text>
            <ScrollView style={{ maxHeight: 150 }}>
              <Text className="text-xs font-mono">{lastApiResponse}</Text>
            </ScrollView>
            <View className="flex-row justify-between mt-3">
              <Text className="text-sm">Cart Count: <Text className="font-bold">{bookingCount}</Text></Text>
              <Text className="text-sm">Tests Booked: <Text className="font-bold">{bookedTests.length}</Text></Text>
            </View>
            <TouchableOpacity
              className="bg-red-500 py-2 px-4 rounded-lg mt-3 items-center"
              onPress={() => {
                setBookingCount(0);
                setBookedTests([]);
                setLastApiResponse('');
              }}
            >
              <Text className="text-white font-semibold">Reset Test Data</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Use our custom Header component with the required props */}
        <Header bookingCount={bookingCount} bookedTests={bookedTests} />

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Search Bar */}
          <Searchbar setSearchFocused={setSearchFocused} />

          {/* Service Options Component */}
          <ServiceOption />

          {/* NABL Certification Component */}
          <Nabl />

          {/* Test Categories - Updated with Toggle Functionality */}
          <View className="flex-row px-5 mb-5">
            <TouchableOpacity
              className={`flex-1 rounded-xl p-4 mr-2 ${selectedTestCategory === 'blood' ? 'bg-gray-800' : 'bg-gray-100'}`}
              onPress={() => setSelectedTestCategory('blood')}
            >
              <View className="mb-2">
                <Icon name="local-hospital" size={24} color={selectedTestCategory === 'blood' ? '#fff' : '#666'} />
              </View>
              <Text className={`text-base font-semibold mb-1 ${selectedTestCategory === 'blood' ? 'text-white' : 'text-gray-800'}`}>Blood Tests</Text>
              <Text className={`text-xs ${selectedTestCategory === 'blood' ? 'text-gray-300' : 'text-gray-600'}`}>CBC, packages...</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className={`flex-1 rounded-xl p-4 ml-2 ${selectedTestCategory === 'xray' ? 'bg-gray-800' : 'bg-gray-100'}`}
              onPress={() => setSelectedTestCategory('xray')}
            >
              <View className="mb-2">
                <Icon name="camera-alt" size={24} color={selectedTestCategory === 'xray' ? '#fff' : '#666'} />
              </View>
              <Text className={`text-base font-semibold mb-1 ${selectedTestCategory === 'xray' ? 'text-white' : 'text-gray-800'}`}>X-Ray, Scans</Text>
              <Text className={`text-xs ${selectedTestCategory === 'xray' ? 'text-gray-300' : 'text-gray-600'}`}>Ultrasound, MRI...</Text>
            </TouchableOpacity>
          </View>


          {/* Conditional Content Based on Selected Category */}
          {selectedTestCategory === 'blood' ? (
            // Blood Tests Content (Original)
            <View className="px-6">
              <Text className="text-xl font-semibold text-gray-800 mb-5">Lab tests & packages</Text>

              {/* Category Circles */}
              <View className="flex-row justify-between mb-5">
                <TouchableOpacity className="items-center flex-1">
                  <View className="w-12 h-12 rounded-full bg-blue-50 justify-center items-center mb-2">
                    <Image source={woman} className="w-7 h-7 rounded-full" />
                  </View>
                  <Text className="text-xs text-gray-800 text-center">For Women</Text>

                </TouchableOpacity>

                <TouchableOpacity className="items-center flex-1">
                  <View className="w-12 h-12 rounded-full bg-gray-100 justify-center items-center mb-2">
                    <Image source={man} className="w-7 h-7 rounded-full" />
                  </View>
                  <Text className="text-xs text-gray-800 text-center">For Men</Text>
                </TouchableOpacity>

                <TouchableOpacity className="items-center flex-1">
                  <View className="w-12 h-12 rounded-full bg-gray-100 justify-center items-center mb-2">
                    <Image source={lifestyle} className="w-7 h-7 rounded-full" />
                  </View>
                  <Text className="text-xs text-gray-800 text-center">Lifestyle</Text>
                  <Text className="text-xs text-gray-800 text-center">Checkups</Text>
                </TouchableOpacity>

                <TouchableOpacity className="items-center flex-1">
                  <View className="w-12 h-12 rounded-full bg-gray-100 justify-center items-center mb-2">
                    <Image source={health_concern} className="w-7 h-7 rounded-full" />
                  </View>
                  <Text className="text-xs text-gray-800 text-center">Health</Text>
                  <Text className="text-xs text-gray-800 text-center">Concerns</Text>
                </TouchableOpacity>
              </View>


              {/* Featured Packages */}
              <View className="flex-row justify-between mb-5 ">
                <TouchableOpacity className="flex-1 rounded-xl p-3 mx-1 items-center bg-pink-50">
                  <View className="relative">
                    <Image source={{ uri: 'https://via.placeholder.com/120x80' }} className="w-20 h-15 rounded-lg mb-2" />
                    {/* Centered Icon */}
                    <View className="absolute inset-0 justify-center items-center">
                      <View className="bg-pink-200 rounded-full p-1">
                        <Icon name="favorite" size={30} color="#DB2777" />
                      </View>
                    </View>
                  </View>
                  <Text className="text-sm font-semibold text-gray-800 text-center">Adult Women</Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-1 rounded-xl p-3 mx-1 items-center bg-orange-50">
                  <View className="relative">
                    <Image source={{ uri: 'https://via.placeholder.com/120x80' }} className="w-20 h-15 rounded-lg mb-2" />
                    <View className="absolute inset-0 justify-center items-center">
                      <View className="bg-orange-200 rounded-full p-1">
                        <Icon name="elderly" size={30} color="#EA580C" />
                      </View>
                    </View>
                  </View>
                  <Text className="text-sm font-semibold text-gray-800 text-center">Senior Women</Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-1 rounded-xl p-3 mx-1 items-center bg-pink-50">
                  <View className="relative">
                    <Image source={{ uri: 'https://via.placeholder.com/120x80' }} className="w-20 h-15 rounded-lg mb-2" />
                    <View className="absolute inset-0 justify-center items-center">
                      <View className="bg-blue-200 rounded-full p-1">
                        <Icon name="fitness-center" size={30} color="#2563EB" />
                      </View>
                    </View>
                  </View>
                  <Text className="text-sm font-semibold text-gray-800 text-center">Fitness</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
              className="bg-orange-600 rounded-3xl py-4 items-center mb-8"
              onPress={handleWomenHealthPackages}
            >
              <Text className="text-white text-base font-semibold">Explore Packages for Women</Text>
            </TouchableOpacity>

            

            </View>
          ) : (
            // X-Ray & Scans Content (New)
            <View className="px-4">
              <Text className="text-xl font-semibold text-gray-800 mb-5">Full body check-ups with scans</Text>

              {/* X-Ray Packages - Horizontal Scroll */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-8">
                {/* Comprehensive Platinum Package */}
                <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
                  <View className="bg-blue-50 rounded-t-xl items-center justify-center h-32">
                    <Icon name="verified-user" size={60} color="#2563EB" />
                  </View>
                  <View className="p-4">
                    <Text className="text-base font-semibold text-gray-800 mb-1">Comprehensive</Text>
                    <Text className="text-base font-semibold text-gray-800 mb-2">Platinum Package with...</Text>
                    <Text className="text-sm text-gray-600 mb-1">Contains 103 tests</Text>
                    <Text className="text-sm text-gray-600 mb-3">Report in 18 hrs</Text>

                    <View className="flex-row items-center mb-3">
                      <Text className="text-lg font-bold text-gray-800">₹5129</Text>
                      <Text className="text-sm text-gray-400 line-through ml-2">₹10258</Text>
                      <Text className="text-sm text-green-600 font-semibold ml-2">50% off</Text>
                    </View>

                    <TouchableOpacity
                      className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                      onPress={() => handleBookPress('x2')}
                    >
                      <Text className="text-orange-600 font-semibold">BOOK</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Good Health Silver Package */}
                <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
                  <View className="bg-green-50 rounded-t-xl items-center justify-center h-32">
                    <Icon name="health-and-safety" size={60} color="#16A34A" />
                  </View>
                  <View className="p-4">
                    <Text className="text-base font-semibold text-gray-800 mb-1">Good Health Silver</Text>
                    <Text className="text-base font-semibold text-gray-800 mb-2">Package with ECG</Text>
                    <Text className="text-sm text-gray-600 mb-1">Contains 66 tests</Text>
                    <Text className="text-sm text-gray-600 mb-3">Report in 18 hrs</Text>

                    <View className="flex-row items-center mb-3">
                      <Text className="text-lg font-bold text-gray-800">₹949</Text>
                      <Text className="text-sm text-gray-400 line-through ml-2">₹1598</Text>
                      <Text className="text-sm text-green-600 font-semibold ml-2">41% off</Text>
                    </View>

                    <TouchableOpacity
                      className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                      onPress={() => handleBookPress('x2')}
                    >
                      <Text className="text-orange-600 font-semibold">BOOK</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Additional Package */}
                <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
                  <View className="bg-orange-50 rounded-t-xl items-center justify-center h-32">
                    <Icon name="local-hospital" size={60} color="#EA580C" />
                  </View>
                  <View className="p-4">
                    <Text className="text-base font-semibold text-gray-800 mb-1">Comprehensive</Text>
                    <Text className="text-base font-semibold text-gray-800 mb-2">Package...</Text>
                    <Text className="text-sm text-gray-600 mb-1">Contains...</Text>
                    <Text className="text-sm text-gray-600 mb-3">Report...</Text>

                    <View className="flex-row items-center mb-3">
                      <Text className="text-lg font-bold text-gray-800">₹2599</Text>
                    </View>

                    <TouchableOpacity
                      className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                      onPress={() => handleBookPress('x2')}
                    >
                      <Text className="text-orange-600 font-semibold">BOOK</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </ScrollView>

              {/* Most Booked Radiology Tests */}
              <View className="mb-5">
                <Text className="text-xl font-semibold text-gray-800 mb-4">Most booked radiology tests</Text>

                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View className="w-48 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
                    <View className="bg-blue-50 rounded-t-xl items-center justify-center h-32">
                      <Icon name="camera" size={50} color="#2563EB" />
                    </View>
                    <View className="p-4">
                      <Text className="text-sm font-semibold text-gray-800 mb-2">Ultrasound Scan</Text>
                      <Text className="text-xs text-gray-600 mb-2">Abdomen & Pelvis</Text>
                      <Text className="text-sm font-bold text-gray-800">₹1200</Text>
                    </View>
                  </View>

                  <View className="w-48 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
                    <View className="bg-green-50 rounded-t-xl items-center justify-center h-32">
                      <Icon name="monitor-heart" size={50} color="#16A34A" />
                    </View>
                    <View className="p-4">
                      <Text className="text-sm font-semibold text-gray-800 mb-2">ECG Test</Text>
                      <Text className="text-xs text-gray-600 mb-2">12 Lead ECG</Text>
                      <Text className="text-sm font-bold text-gray-800">₹300</Text>
                    </View>
                  </View>

                  <View className="w-48 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
                    <View className="bg-orange-50 rounded-t-xl items-center justify-center h-32">
                      <Icon name="document-scanner" size={50} color="#EA580C" />
                    </View>
                    <View className="p-4">
                      <Text className="text-sm font-semibold text-gray-800 mb-2">X-Ray Chest</Text>
                      <Text className="text-xs text-gray-600 mb-2">PA View</Text>
                      <Text className="text-sm font-bold text-gray-800">₹400</Text>
                    </View>
                  </View>
                </ScrollView>
              </View>
            </View>
          )}

           {/* Most Booked Section */}
      <View className="mb-5 px-5">
        <Text className="text-xl font-semibold text-gray-800 mb-4">Most booked health checkups</Text>

        <View className="flex-row mb-4">
          <TouchableOpacity
            className={`px-5 py-2 rounded-2xl mr-3 ${activeTab === "packages" ? "bg-gray-800" : ""}`}
            onPress={() => setActiveTab("packages")}
          >
            <Text className={`text-sm font-semibold ${activeTab === "packages" ? "text-white" : "text-gray-600"}`}>
              Packages
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-5 py-2 rounded-2xl ${activeTab === "tests" ? "bg-gray-800" : ""}`}
            onPress={() => setActiveTab("tests")}
          >
            <Text className={`text-sm ${activeTab === "tests" ? "text-white font-semibold" : "text-gray-600"}`}>
              Tests
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Health Checkup Packages - Horizontal Scroll */}
      {activeTab === "packages" && (
        <View className="mb-6">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
            {/* Comprehensive Gold Package */}
            <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
              <View className="bg-blue-50 rounded-t-xl items-center justify-center h-32">
                <Icon name="shield" size={60} color="#2563EB" />
              </View>
              <View className="p-4">
                <Text className="text-base font-semibold text-gray-800 mb-1">Comprehensive Gold</Text>
                <Text className="text-base font-semibold text-gray-800 mb-2">Full Body Checkup wit...</Text>
                <Text className="text-sm text-gray-600 mb-1">Contains 86 tests</Text>
                <Text className="text-sm text-gray-600 mb-3">Report in 18 hrs</Text>
                <View className="flex-row items-center mb-3">
                  <Text className="text-lg font-bold text-gray-800">₹2249</Text>
                  <Text className="text-sm text-gray-400 line-through ml-2">₹4498</Text>
                  <Text className="text-sm text-green-600 font-semibold ml-2">50% off</Text>
                </View>
                <TouchableOpacity
                  className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                  onPress={() => handleBookPress("b1")}
                >
                  <Text className="text-orange-600 font-semibold">BOOK</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Comprehensive Silver Package */}
            <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
              <View className="bg-pink-50 rounded-t-xl items-center justify-center h-32">
                <Icon name="favorite" size={60} color="#DB2777" />
              </View>
              <View className="p-4">
                <Text className="text-base font-semibold text-gray-800 mb-1">Comprehensive Silver</Text>
                <Text className="text-base font-semibold text-gray-800 mb-2">Full Body Checkup wit...</Text>
                <Text className="text-sm text-gray-600 mb-1">Contains 80 tests</Text>
                <Text className="text-sm text-gray-600 mb-3">Report in 18 hrs</Text>
                <View className="flex-row items-center mb-3">
                  <Text className="text-lg font-bold text-gray-800">₹1899</Text>
                  <Text className="text-sm text-gray-400 line-through ml-2">₹3798</Text>
                  <Text className="text-sm text-green-600 font-semibold ml-2">50% off</Text>
                </View>
                <TouchableOpacity
                  className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                  onPress={() => handleBookPress("b1")}
                >
                  <Text className="text-orange-600 font-semibold">BOOK</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Comprehensive Platinum Package */}
            <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
              <View className="bg-pink-50 rounded-t-xl items-center justify-center h-32">
                <Icon name="workspace-premium" size={60} color="#DB2777" />
              </View>
              <View className="p-4">
                <Text className="text-base font-semibold text-gray-800 mb-1">Comprehensive</Text>
                <Text className="text-base font-semibold text-gray-800 mb-2">Platinum...</Text>
                <Text className="text-sm text-gray-600 mb-1">Contains...</Text>
                <Text className="text-sm text-gray-600 mb-3">Report...</Text>
                <View className="flex-row items-center mb-3">
                  <Text className="text-lg font-bold text-gray-800">₹3599</Text>
                </View>
                <TouchableOpacity
                  className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                  onPress={() => handleBookPress("b1")}
                >
                  <Text className="text-orange-600 font-semibold">BOOK</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      )}

      {/* Health Tests - Horizontal Scroll */}
      {activeTab === "tests" && (
        <View className="mb-6">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
            {/* Lipid Profile Test */}
            <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
              <View className="bg-pink-50 rounded-t-xl items-center justify-center h-32">
                <Icon name="favorite" size={60} color="#DB2777" />
              </View>
              <View className="p-4">
                <Text className="text-base font-semibold text-gray-800 mb-1">Lipid Profile</Text>
                <Text className="text-sm text-gray-600 mb-1">Contains 8 tests</Text>
                <Text className="text-sm text-gray-600 mb-3">Report in 8 hrs</Text>
                <View className="flex-row items-center mb-3">
                  <Text className="text-lg font-bold text-gray-800">₹399</Text>
                  <Text className="text-sm text-gray-400 line-through ml-2">₹409</Text>
                  <Text className="text-sm text-green-600 font-semibold ml-2">0% off</Text>
                </View>
                <TouchableOpacity
                  className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                  onPress={() => handleBookPress("t1")}
                >
                  <Text className="text-orange-600 font-semibold">BOOK</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* CBC Test */}
            <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
              <View className="bg-pink-50 rounded-t-xl items-center justify-center h-32">
                <Icon name="opacity" size={60} color="#DB2777" />
              </View>
              <View className="p-4">
                <Text className="text-base font-semibold text-gray-800 mb-1">CBC (Complete Blood Count)</Text>
                <Text className="text-sm text-gray-600 mb-1">Contains 21 tests</Text>
                <View className="flex-row items-center mb-3">
                  <Text className="text-sm text-gray-600">Report in 8 hrs</Text>
                  <Icon name="flash-on" size={16} color="#8B5CF6" style={{ marginLeft: 4 }} />
                </View>
                <View className="flex-row items-center mb-3">
                  <Text className="text-lg font-bold text-gray-800">₹299</Text>
                  <Text className="text-sm text-gray-400 line-through ml-2">₹350</Text>
                  <Text className="text-sm text-green-600 font-semibold ml-2">15% off</Text>
                </View>
                <TouchableOpacity
                  className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                  onPress={() => handleBookPress("t2")}
                >
                  <Text className="text-orange-600 font-semibold">BOOK</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Thyroid Profile Test */}
            <View className="w-64 bg-white rounded-xl shadow-sm border border-gray-100 mr-4">
              <View className="bg-pink-50 rounded-t-xl items-center justify-center h-32">
                <Icon name="timeline" size={60} color="#DB2777" />
              </View>
              <View className="p-4">
                <Text className="text-base font-semibold text-gray-800 mb-1">Thyroid</Text>
                <Text className="text-sm text-gray-600 mb-1">Contains 3 tests</Text>
                <Text className="text-sm text-gray-600 mb-3">Report in 12 hrs</Text>
                <View className="flex-row items-center mb-3">
                  <Text className="text-lg font-bold text-gray-800">₹439</Text>
                </View>
                <TouchableOpacity
                  className="bg-white border border-orange-600 rounded-lg py-3 items-center"
                  onPress={() => handleBookPress("t3")}
                >
                  <Text className="text-orange-600 font-semibold">BOOK</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      )}

      <Tatacertificate />
      <View className="mt-0 mb-0">
        <HomeSample />
      </View>
      <View className="mt-0">
        <Footer />
      </View>
    </ScrollView>

        {/* Bottom Navigation */}
        {!searchFocused && (
          <View className="flex-row bg-white py-2 border-t border-gray-200">
            <TouchableOpacity className="flex-1 items-center py-2">
              <Icon name="home" size={24} color="#666" />
              <Text className="text-xs text-gray-600 mt-1 text-center">Home</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center py-2">
              <Icon name="science" size={24} color="#666" />
              <Text className="text-xs text-gray-600 mt-1 text-center">Lab Tests</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center py-2 bg-purple-50 rounded-xl mx-1">
              <Icon name="person" size={24} color="#9C27B0" />
              <Text className="text-xs text-purple-600 mt-1 text-center">Full body</Text>
              <Text className="text-xs text-purple-600 text-center">Packages</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center py-2">
              <Icon name="lightbulb" size={24} color="#666" />
              <Text className="text-xs text-gray-600 mt-1 text-center">Insights</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center py-2">
              <Icon name="track-changes" size={24} color="#666" />
              <Text className="text-xs text-gray-600 mt-1 text-center">Track Order</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Floating Call Button */}
        {/* {showFloatingButton && (
          <View className="absolute bottom-28 right-4">
            <TouchableOpacity className="bg-orange-600 flex-row items-center px-4 py-3 rounded-3xl shadow-lg">
              <Icon name="phone" size={20} color="#fff" />
              <Text className="text-white text-sm font-semibold ml-2">Call to Book</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-black justify-center items-center"
              onPress={() => setShowFloatingButton(false)}
            >
              <Icon name="close" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        )} */}
      </SafeAreaView>
      )}
    </SafeAreaProvider>

  );
};

export default App;