import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';

const Tatacertificate = () => {
  return (
    <View>
            <View className="mx-4 mb-8">
                    <View className="bg-purple-600 rounded-xl p-6 relative overflow-hidden">
                      {/* Background gradient effect */}
                      <View className="absolute top-0 right-0 w-32 h-32 bg-purple-500 rounded-full opacity-30 -mr-16 -mt-16" />
        
                      <View className="flex-row justify-between items-start">
                        <View className="flex-1 pr-4">
                          <View className="flex-row items-center mb-2">
                            <Text className="text-white text-lg font-bold">TATA </Text>
                            <View className="bg-white px-2 py-1 rounded">
                              <Text className="text-purple-600 text-xs font-bold">1mg</Text>
                            </View>
                            <Text className="text-white text-lg font-bold ml-1"> Labs</Text>
                          </View>
        
                          <Text className="text-white text-lg font-semibold mb-2">NABL accredited/certified labs*</Text>
                          <Text className="text-purple-100 text-sm mb-4">ensuring highest quality of</Text>
                          <Text className="text-purple-100 text-sm mb-6">diagnostic accuracy</Text>
        
                          <TouchableOpacity className="bg-gray-800 rounded-lg px-6 py-3 self-start">
                            <Text className="text-white font-semibold">Read more</Text>
                          </TouchableOpacity>
        
                          <Text className="text-purple-200 text-xs mt-4">*Refer to Lab-specific NABL Scope for accredited parameters.</Text>
                        </View>
        
                        <View className="items-center">
                          <View className="w-16 h-16 bg-orange-200 rounded-full items-center justify-center mb-2">
                            <View className="w-12 h-12 bg-orange-300 rounded-full items-center justify-center">
                              <Icon name="verified" size={24} color="#FF5722" />
                            </View>
                          </View>
                          <View className="w-8 h-6 bg-orange-200 rounded-b-full" />
                        </View>
                      </View>
                    </View>
                  </View>
    </View>
  )
}

export default Tatacertificate