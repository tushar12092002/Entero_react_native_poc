import { View, Text } from 'react-native'
import React from 'react'

const Footer = () => {
    return (
        <View className="w-full">
            {/* Footer Section */}
            <View className="bg-gray-100 px-6 py-8 mt-0 mb-0 w-full">
                <Text className="text-2xl font-medium text-gray-800 mb-2 leading-8">Making healthcare</Text>
                <Text className="text-2xl font-medium text-gray-500 mb-8 leading-8">Understandable, Accessible &</Text>
                <Text className="text-2xl font-medium text-gray-500 mb-8 leading-8">Affordable</Text>

                <View className="flex-row items-center">
                    <Text className="text-lg text-gray-700">Made with </Text>
                    <Text className="text-lg text-red-500 mx-1">❤️</Text>
                    <Text className="text-lg text-gray-700"> by Tata 1mg</Text>
                </View>
            </View>
        </View>
    )
}

export default Footer
