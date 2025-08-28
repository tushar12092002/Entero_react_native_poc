import { View, Text } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';

const HomeSample = () => {
  return (
    <View>
        {/* How does home sample collection work? Section */}
        <View className="px-4 mb-2">
          <Text className="text-2xl font-semibold text-gray-800 mb-8 leading-8">
            How does home sample collection for lab tests work?
          </Text>

          {/* Process Steps */}
          <View className="mb-8">
            {/* Step 1: Booking completion */}
            <View className="flex-row items-start mb-8">
              <View className="w-16 h-16 bg-green-100 rounded-xl justify-center items-center mr-4 mt-1">
                <View className="w-12 h-12 bg-green-200 rounded-lg justify-center items-center relative">
                  <Icon name="event-note" size={20} color="#059669" />
                  <View className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-600 rounded-full justify-center items-center">
                    <Icon name="check" size={12} color="#fff" />
                  </View>
                </View>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800 mb-2">Booking completion</Text>
                <Text className="text-gray-600 text-base leading-6">
                  User selects all required tests and collection time slot
                </Text>
              </View>
            </View>

            {/* Step 2: Safe home sample collection */}
            <View className="flex-row items-start mb-8">
              <View className="w-16 h-16 bg-pink-100 rounded-xl justify-center items-center mr-4 mt-1">
                <View className="w-12 h-12 bg-pink-200 rounded-lg justify-center items-center">
                  <Icon name="home" size={20} color="#DC2626" />
                  <View className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                    <View className="w-2 h-3 bg-red-500 rounded-full" />
                  </View>
                </View>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800 mb-2">Safe home sample collection</Text>
                <Text className="text-gray-600 text-base leading-6">
                  Highly trained phlebotomist adhering to the most stringent safety standards collects the sample at your home
                </Text>
              </View>
            </View>

            {/* Step 3: Sample delivery to labs */}
            <View className="flex-row items-start mb-8">
              <View className="w-16 h-16 bg-green-100 rounded-xl justify-center items-center mr-4 mt-1">
                <View className="w-12 h-12 bg-green-200 rounded-lg justify-center items-center">
                  <Icon name="local-shipping" size={20} color="#059669" />
                </View>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800 mb-2">Sample delivery to labs for testing</Text>
                <Text className="text-gray-600 text-base leading-6">
                  Phlebotomist delivers your sample to lab with standard safety guidelines
                </Text>
              </View>
            </View>

            {/* Step 4: Online report delivery */}
            <View className="flex-row items-start mb-8">
              <View className="w-16 h-16 bg-gray-100 rounded-xl justify-center items-center mr-4 mt-1">
                <View className="w-12 h-12 bg-gray-200 rounded-lg justify-center items-center relative">
                  <Icon name="description" size={20} color="#6B7280" />
                  <View className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full justify-center items-center">
                    <Icon name="science" size={8} color="#fff" />
                  </View>
                </View>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800 mb-2">
                  Online report delivery and free doctor consultation
                </Text>
                <Text className="text-gray-600 text-base leading-6">
                  Reports are delivered on your registered email ID. You can avail a free doctor consultation to better understand your lab report
                </Text>
              </View>
            </View>
          </View>
        </View>
    </View>
  );
};

export default HomeSample;