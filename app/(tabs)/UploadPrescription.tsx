import React, { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';

const UploadPrescription = () => {
  const router = useRouter();
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const [image, setImage] = useState<string | null>(null);

  // Camera
  const handleCamera = async () => {
    // Request permission
    const cameraPerm = await ImagePicker.requestCameraPermissionsAsync();
    if (cameraPerm.status !== 'granted') {
      alert('Camera permission is required!');
      return;
    }
    // Launch the camera
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      // Do something with the image (upload/save)
    }
  };

  // Gallery
  const handleGallery = async () => {
    // Request permission
    const galleryPerm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (galleryPerm.status !== 'granted') {
      alert('Gallery permission is required!');
      return;
    }
    // Launch the gallery picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      // Do something with the image (upload/save)
    }
  };


  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View className="flex-row items-center px-4 py-4 bg-white border-b border-gray-100">
        <TouchableOpacity 
          className="w-10 h-10 rounded-full bg-gray-100 justify-center items-center mr-4"
          onPress={() => router.back()}
        >
          <Icon name="arrow-back" size={20} color="#333" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-800">Upload Prescription</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">
          {/* Main Title */}
          <Text className="text-2xl font-semibold text-gray-800 mb-8">
            Have a prescription? Upload here
          </Text>

          {/* Upload Options */}
          <View className="bg-orange-600 rounded-3xl p-6 mb-8">
            <View className="flex-row justify-between items-center">
            <TouchableOpacity className="flex-1 items-center" onPress={handleCamera}>
          <View className="w-12 h-12 border-2 border-white rounded-lg justify-center items-center mb-2">
            <Icon name="camera-alt" size={24} color="#fff" />
          </View>
          <Text className="text-white text-sm font-medium">Camera</Text>
        </TouchableOpacity>

              <View className="w-px h-16 bg-white opacity-50 mx-4" />

              <TouchableOpacity className="flex-1 items-center" onPress={handleGallery}>
          <View className="w-12 h-12 border-2 border-white rounded-lg justify-center items-center mb-2">
            <Icon name="photo-library" size={24} color="#fff" />
          </View>
          <Text className="text-white text-sm font-medium">Gallery</Text>
        </TouchableOpacity>

              <View className="w-px h-16 bg-white opacity-50 mx-4" />

              <TouchableOpacity className="flex-1 items-center">
                <View className="w-12 h-12 border-2 border-white rounded-lg justify-center items-center mb-2">
                  <FontAwesome name="file-text-o" size={24} color="#fff" />
                </View>
                <Text className="text-white text-sm font-medium text-center">My Prescription</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Security Message */}
          <View className="flex-row items-center mb-8">
            <View className="w-12 h-12 justify-center items-center mr-3">
              <Icon name="security" size={28} color="#9CA3AF" />
            </View>
            <Text className="flex-1 text-gray-600 text-base leading-6">
              Your attached prescription will be secure and private.
            </Text>
          </View>

          {/* FAQ Section */}
          <View className="mb-8">

            <TouchableOpacity 
              className="flex-row items-center justify-between mb-6"
              onPress={() => setExpandedFAQ(expandedFAQ === 'why' ? null : 'why')}
            >
              <Text className="text-red-500 text-base font-medium">Why upload a prescription?</Text>
              <Icon 
                name={expandedFAQ === 'why' ? "keyboard-arrow-up" : "keyboard-arrow-down"} 
                size={24} 
                color="#EF4444" 
              />
            </TouchableOpacity>

            {expandedFAQ === 'why' && (
              <View className="bg-gray-50 p-4 rounded-lg mb-6">
                <Text className="text-gray-600 text-sm leading-5">
                  Uploading your prescription helps our team verify the required tests and ensures you get the most accurate lab test recommendations based on your doctor's requirements.
                </Text>
              </View>
            )}
          </View>

          {/* Information Points */}
          <View className="mb-8">
            <View className="flex-row items-start mb-6">
              <View className="w-8 h-8 justify-center items-center mr-4 mt-1">
                <Icon name="description" size={24} color="#9CA3AF" />
              </View>
              <Text className="flex-1 text-gray-700 text-base leading-6">
                Our team will verify your prescription and call back to confirm your lab test order.
              </Text>
            </View>

            <View className="flex-row items-start mb-6">
              <View className="w-8 h-8 justify-center items-center mr-4 mt-1">
                <Icon name="smartphone" size={24} color="#9CA3AF" />
              </View>
              <Text className="flex-1 text-gray-700 text-base leading-6">
                Your prescription will always available in your account so that you can access it anytime anywhere.
              </Text>
            </View>

            <View className="flex-row items-start mb-6">
              <View className="w-8 h-8 justify-center items-center mr-4 mt-1">
                <Icon name="lock" size={24} color="#9CA3AF" />
              </View>
              <Text className="flex-1 text-gray-700 text-base leading-6">
                Details from your prescription are only visible to our team of specialists.
              </Text>
            </View>
          </View>


        </View>
      </ScrollView>

      {/* Continue Button */}
      <View className="px-4 pb-6">
        <TouchableOpacity className="bg-orange-600 rounded-3xl py-4 flex-row justify-center items-center">
          <Text className="text-white text-lg font-semibold mr-2">CONTINUE</Text>
          <Icon name="arrow-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default UploadPrescription;
