import { View, Text, TouchableOpacity, Linking } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';

const ServiceOption = () => {
  const router = useRouter();

  // Add your phone number here
  const phoneNumber = '9810328842'; // change this to the desired number

  const whatsappNumber = '919810328842'; // Add country code, no plus sign, e.g., 91 for India
  const whatsappMessage = 'Hi, I would like to book your services!';

  const handleWhatsAppPress = async () => {
    const url = `whatsapp://send?phone=${whatsappNumber}&text=${encodeURIComponent(whatsappMessage)}`;
    // Optionally, handle WhatsApp Business with whatsapp-business://send (see previous suggestions)
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      Linking.openURL(url);
    } else {
      alert('WhatsApp is not installed on your device');
    }
  };

  // Function to dial
  const handleCallPress = () => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const handleUploadPrescription = () => {
    router.push('/(tabs)/UploadPrescription');
  };

   // Navigate to Full Body Packages page
  const handleFullBodyPackages = () => {
    router.push("/(tabs)/FullBodyPackages") // Adjust the path according to your routing structure
  }


  return (
    <View className="flex-row px-4 mb-5">
      <TouchableOpacity
        className="flex-1 items-center p-3 mx-1 rounded-xl bg-blue-50"
        onPress={handleCallPress} // Add this line!
      >
        <View className="mb-2">
          <Icon name="phone" size={24} color="#2196F3" />
        </View>
        <Text className="text-xs text-gray-800 text-center">Book via</Text>
        <Text className="text-xs font-semibold text-gray-800 text-center">Call</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="flex-1 items-center p-3 mx-1 rounded-xl bg-pink-50"
        onPress={handleUploadPrescription}
      >
        <View className="mb-2">
          <Icon name="file-upload" size={24} color="#E91E63" />
        </View>
        <Text className="text-xs text-gray-800 text-center">Upload</Text>
        <Text className="text-xs font-semibold text-gray-800 text-center">Prescription</Text>
      </TouchableOpacity>


      <TouchableOpacity
        className="flex-1 items-center p-3 mx-1 rounded-xl bg-green-50"
        onPress={handleWhatsAppPress}
      >
        <View className="mb-2">
          <FontAwesome name="whatsapp" size={24} color="#25D366" />
        </View>
        <Text className="text-xs text-gray-800 text-center">Book via</Text>
        <Text className="text-xs font-semibold text-gray-800 text-center">Whatsapp</Text>
      </TouchableOpacity>


      <TouchableOpacity
        className="flex-1 items-center p-3 mx-1 rounded-xl bg-purple-50"
        onPress={handleFullBodyPackages}
      >
        <View className="mb-2">
          <Icon name="person" size={24} color="#9C27B0" />
        </View>
        <Text className="text-xs text-gray-800 text-center">Full body</Text>
        <Text className="text-xs font-semibold text-gray-800 text-center">Packages</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ServiceOption