"use client"
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { useRouter } from "expo-router"
import { SafeAreaView } from "react-native-safe-area-context"

const FullBodyPackages = () => {
  const router = useRouter()

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      <View className="flex-row items-center px-4 py-4 bg-white border-b border-gray-100">
              <TouchableOpacity 
                className="w-10 h-10 rounded-full bg-gray-100 justify-center items-center mr-4"
                onPress={() => router.back()}
              >
                <Icon name="arrow-back" size={20} color="#333" />
              </TouchableOpacity>
              <Text className="text-lg font-semibold text-gray-800">Full Body Packages</Text>
            </View>

      <ScrollView className="flex-1 px-4 py-6">
        {/* Main Health Insights Card */}
        <View className="bg-white rounded-3xl p-6 mb-6 shadow-sm">
          <Text className="text-gray-600 text-base mb-2">Health Insights</Text>

          <Text className="text-2xl font-bold text-gray-900 mb-1">
            A new way to <Text className="text-green-600">understand</Text>
          </Text>
          <Text className="text-2xl font-bold text-green-600 mb-8">and improve your health</Text>

          {/* Health Score Section */}
          <View className="relative bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-4 mb-4 overflow-hidden">
            {/* Background Pattern */}
            <View className="absolute inset-0 opacity-10">
              <View className="absolute top-0 right-0 w-32 h-32 bg-green-200 rounded-full transform translate-x-16 -translate-y-16" />
              <View className="absolute bottom-0 left-0 w-24 h-24 bg-green-300 rounded-full transform -translate-x-12 translate-y-12" />
            </View>

            {/* Human Silhouette Area */}
            <View className="relative">
              <Text className="text-lg font-semibold text-gray-900 mb-2">Health score</Text>

              {/* Health Score Number */}
              <Text className="text-3xl font-bold text-gray-800">8.5/10</Text>

              {/* Icon */}
              <View className="absolute right-4 -top-2 w-24 h-24 bg-blue-100 rounded-full justify-center items-center">
                <Icon name="health-and-safety" size={48} color="#2563EB" />
              </View>
            </View>
          </View>

          {/* Bottom Cards Row */}
          <View className="flex-row space-x-3 gap-3">
            {/* Health Summary Card */}
            <View className="flex-1 bg-gray-900 rounded-2xl p-4">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-white font-semibold text-base">Health summary</Text>
                <Icon name="arrow-forward" size={16} color="white" />
              </View>
              <Text className="text-gray-300 text-sm leading-5">
                Your lab results indicate that most of your body systems are
              </Text>
            </View>

            {/* Body Systems Card */}
            <View className="flex-1 bg-green-500 rounded-2xl p-4">
              <View className="bg-white rounded-full px-3 py-1 self-start mb-3">
                <Text className="text-green-600 font-medium text-sm">Looks Good</Text>
              </View>
              <Text className="text-black font-bold text-4xl mb-1">04</Text>
              <Text className="text-black font-medium text-sm">Body systems</Text>
            </View>
          </View>
        </View>

        {/* AI Powered Insights Card */}
        <View className="bg-white rounded-3xl p-6 mb-4 shadow-sm">
          <View className="flex-row items-start">
            <View className="w-12 h-12 bg-green-100 rounded-full items-center justify-center mr-4">
              <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center">
                <Icon name="psychology" size={16} color="white" />
              </View>
            </View>
            <View className="flex-1">
              <Text className="text-green-600 font-normal text-lg mb-1">AI powered insights and personalised support</Text>
            </View>
          </View>
        </View>

        {/* Family Monitoring Card */}
        <View className="bg-white rounded-3xl p-6 mb-4 shadow-sm">
          <View className="flex-row items-start">
            <View className="w-12 h-12 bg-green-100 rounded-full items-center justify-center mr-4">
              <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center">
                <Icon name="trending-up" size={16} color="white" />
              </View>
            </View>
            <View className="flex-1">
              <Text className="text-green-600 font-normal text-lg mb-1">Easily monitor the health and wellness of your family at one place</Text>
            </View>
          </View>
        </View>

      
      </ScrollView>
    </SafeAreaView>
  )
}

export default FullBodyPackages
