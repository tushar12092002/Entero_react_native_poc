import { View, Text } from 'react-native'
import React from 'react'
import '../../global.css'

const Nabl = () => {
  return (
    // NABL Certification
    <View className="bg-green-50 mx-4 rounded-xl p-5 flex-row justify-between items-center mb-5">
      <View className="flex-1">
        <Text className="text-sm text-green-600 mb-1">Certified care</Text>
        <Text className="text-lg font-semibold text-green-600 mb-1">NABL accredited labs*</Text>
        <Text className="text-xs text-gray-600">Quality diagnostics you can rely on</Text>
      </View>
      <View className="bg-green-600 px-3 py-1.5 rounded-2xl">
        <Text className="text-white text-xs font-semibold">NABL</Text>
      </View>
    </View>
  )
}

export default Nabl