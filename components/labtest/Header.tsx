import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

// Define the Test interface to match the one in index.tsx
interface Test {
  id: string;
  name: string;
  price: number;
  tests: number;
}

interface HeaderProps {
  bookingCount: number;
  bookedTests: Test[];
}

const Header = ({ bookingCount, bookedTests }: HeaderProps) => {
  return (
    <View className="flex-row justify-between items-center px-4 py-3 bg-white border-b border-gray-300">
      <View className="flex-row items-center">
        <View className="w-10 h-10 rounded-full bg-orange-600 justify-center items-center mr-3">
          <Icon name="navigation" size={20} color="#fff"  className='rotate-45'/>
        </View>
        <View>
          <View className="flex-row items-center">
            <Text className="text-base font-semibold text-gray-800">Sector 6</Text>
          </View>
          <Text className="text-xs text-gray-600 mt-0.5">HSR Layout, Bengaluru</Text>
        </View>
      </View>
      {/* Updated Cart Button with Grey Circle and Red Badge */}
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
  )
}

export default Header