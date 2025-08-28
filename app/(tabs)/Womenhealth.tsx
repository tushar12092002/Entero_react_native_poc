import React, { useState } from "react"

import { View, Text, TouchableOpacity, StatusBar, ScrollView, Image, ActivityIndicator } from "react-native"

import Icon from "react-native-vector-icons/MaterialIcons"

import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"

import { SafeAreaView } from "react-native-safe-area-context"

export interface WomenHealthProps {
  onBack: () => void
  onBookPress: (id?: string) => void
  bookingCount: number
}

export interface Test {
  id: string
  name: string
  price: number
  tests: number
}

export interface HealthPackage {
  id: string
  title: string
  testCount: number
  reportTime: string
  currentPrice: number
  originalPrice: number
  discount: number
  iconName: string
  backgroundColor: string
}

export type ScreenType = "home" | "upload-prescription" | "women-health"
export type TestCategoryType = "blood" | "xray"

const WomenHealth: React.FC<WomenHealthProps> = ({ onBack, onBookPress, bookingCount }) => {
  const [loadingButtons, setLoadingButtons] = useState<{[key: string]: boolean}>({})
  const [lastApiResponse, setLastApiResponse] = useState<string>('')
  const [bookedTests, setBookedTests] = useState<Test[]>([])
  const [isTestMode, setIsTestMode] = useState(false)
  
  // Simulated API call to book a test
  const bookTestAPI = async (packageId: string) => {
    // Find the package in our healthPackages data
    const packageItem = healthPackages.find(pkg => pkg.id === packageId)
    
    // Simulate API call with a promise
    return new Promise((resolve) => {
      setTimeout(() => {
        if (packageItem) {
          resolve({
            success: true,
            message: `Successfully booked ${packageItem.title}`,
            data: {
              id: packageItem.id,
              name: packageItem.title,
              price: packageItem.currentPrice,
              tests: packageItem.testCount
            }
          })
        } else {
          resolve({
            success: false,
            message: 'Package not found',
            data: null
          })
        }
      }, 500) // Simulate network delay
    })
  }
  
  // Handle book press with our own implementation that calls parent handler
  const handleBookPress = async (packageId: string) => {
    // Set loading state for this specific button only
    setLoadingButtons(prev => ({ ...prev, [packageId]: true }))
    
    try {
      // Make the API call
      const response = await bookTestAPI(packageId)
      
      // Type assertion for the response
      type ApiResponse = { success: boolean; message: string; data: Test | null }
      const typedResponse = response as ApiResponse
      
      if (typedResponse.success && typedResponse.data) {
        // Add the test to booked tests
        const testData: Test = typedResponse.data
        setBookedTests(prev => [...prev, testData])
        
        // Store the API response for testing
        setLastApiResponse(JSON.stringify(typedResponse, null, 2))
        
        console.log(typedResponse.message)
        
        // Call the parent handler to update global cart state
        // We need to pass the test data to the parent handler
        // This ensures the global cart state is updated correctly
        onBookPress(packageId)
      } else {
        console.log('Booking failed:', typedResponse.message)
      }
    } catch (error) {
      console.error('Error booking package:', error)
    } finally {
      // Clear loading state for this specific button only
      setLoadingButtons(prev => ({ ...prev, [packageId]: false }))
    }
  }
  const healthPackages: HealthPackage[] = [
    {
      id: "1",
      title: "Fitness Advanced Package for Women with Smart Report",
      testCount: 87,
      reportTime: "48 hours",
      currentPrice: 4079,
      originalPrice: 8158,
      discount: 50,
      iconName: "run-fast",
      backgroundColor: "bg-blue-50",
    },
    {
      id: "2",
      title: "Women Health Checkup Advanced with Smart Report",
      testCount: 67,
      reportTime: "36 hours",
      currentPrice: 2529,
      originalPrice: 5058,
      discount: 50,
      iconName: "face-woman-outline",
      backgroundColor: "bg-gray-50",
    },
    {
      id: "3",
      title: "Women Health Checkup Premium with Smart Report",
      testCount: 81,
      reportTime: "18 hours",
      currentPrice: 3589,
      originalPrice: 7178,
      discount: 50,
      iconName: "shield-check-outline",
      backgroundColor: "bg-yellow-50",
    },
    {
      id: "4",
      title: "Senior Citizen Women Health Checkup Premium with Smart Report",
      testCount: 101,
      reportTime: "36 hours",
      currentPrice: 4299,
      originalPrice: 8598,
      discount: 50,
      iconName: "human-female-older",
      backgroundColor: "bg-blue-50",
    },
  ]

  const renderPackageCard = (packageItem: HealthPackage) => (
    <SafeAreaView>
      {/* Margin between cards changed from mb-2 to mb-1 */}
      <View key={packageItem.id} className="mb-1">
        <View className="flex-row items-start mb-4">
          <View className={`w-16 h-16 rounded-full ${packageItem.backgroundColor} justify-center items-center mr-4`}>
            <MaterialCommunityIcons name={packageItem.iconName} size={32} color="#333" />
          </View>
          <View className="flex-1">
            <Text className="text-lg font-semibold text-gray-800 mb-2 leading-6">
              {packageItem.title}
            </Text>

            <View className="flex-row items-center mb-1">
              <MaterialCommunityIcons name="package-variant-closed" size={16} color="#4ade80" />
              <Text className="text-sm text-green-600 font-medium ml-1">Package</Text>
              <Text className="text-sm text-gray-600 mx-1">•</Text>
              <MaterialCommunityIcons name="test-tube" size={16} color="#666" />
              <Text className="text-sm text-gray-600 ml-1">Contains {packageItem.testCount} tests</Text>
              <Icon name="keyboard-arrow-down" size={16} color="#666" />
            </View>

            <View className="flex-row items-center mb-4">
              <MaterialCommunityIcons name="clock-time-eight-outline" size={16} color="#666" />
              <Text className="text-sm text-gray-600 ml-1">
                Report within {packageItem.reportTime}
              </Text>
            </View>

            <View className="flex-row items-center mb-4">
              <Text className="text-2xl font-bold text-gray-800">₹{packageItem.currentPrice}</Text>
              <Text className="text-lg text-gray-400 line-through ml-3">₹{packageItem.originalPrice}</Text>
              <Text className="text-sm text-green-600 font-semibold ml-3">
                {packageItem.discount}% off
              </Text>
            </View>

            <TouchableOpacity
              className="bg-white border-2 border-orange-500 rounded-lg py-3 px-8 self-start"
              onPress={() => handleBookPress(packageItem.id)}
              disabled={loadingButtons[packageItem.id]}
            >
              {loadingButtons[packageItem.id] ? (
                <ActivityIndicator size="small" color="#f97316" />
              ) : (
                <Text className="text-orange-500 font-bold text-base">BOOK</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )

  return (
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
              setBookedTests([]);
              setLastApiResponse('');
            }}
          >
            <Text className="text-white font-semibold">Reset Test Data</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Header */}
      <View className="flex-row justify-between items-center px-4 py-4 bg-white border-b border-gray-100">
        <View className="flex-row items-center flex-1">
          <TouchableOpacity
            className="w-10 h-10 rounded-full bg-gray-100 justify-center items-center mr-4"
            onPress={onBack}
          >
            <Icon name="arrow-back" size={20} color="#333" />
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-800">Women health</Text>
        </View>

        <View className="flex-row items-center">
          <TouchableOpacity className="relative" onPress={() => {
            if (bookingCount > 0) {
              alert(`You have ${bookingCount} test(s) in your cart\n\n${bookedTests.map(test => `- ${test.name} (₹${test.price})`).join('\n')}`);
            }
          }}>
            <View className="w-12 h-12 rounded-full bg-gray-100 justify-center items-center">
              <Icon name="shopping-bag" size={24} color="#333" />
            </View>
            {bookingCount > 0 && (
              <View className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-red-500 justify-center items-center">
                <Text className="text-white text-xs font-bold">{bookingCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">{healthPackages.map(renderPackageCard)}</View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default WomenHealth