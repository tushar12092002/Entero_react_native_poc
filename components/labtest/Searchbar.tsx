import { View, Text, TextInput, Animated } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';

interface SearchbarProps {
  setSearchFocused: (focused: boolean) => void;
}

const WORDS = ['ultrasound', 'blood test', 'MRI', 'Vitamin D', 'thyroid'];

const Searchbar = ({ setSearchFocused }: SearchbarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let timer: any;
    if (!isFocused && !searchText) {
      timer = setInterval(() => {
        Animated.timing(anim, {
          toValue: -24,
          duration: 250,
          useNativeDriver: true,
        }).start(() => {
          setWordIndex(idx => (idx + 1) % WORDS.length);
          anim.setValue(15);
          Animated.timing(anim, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }).start();
        });
      }, 2000);
    }
    return () => timer && clearInterval(timer);
  }, [isFocused, anim, searchText]);

  return (
    <View className="mx-4 my-4 relative">
      <TextInput
        className="bg-gray-100 rounded-3xl px-5 py-3 text-base pr-12"
        placeholder=""
        placeholderTextColor="#666"
        value={searchText}
        onChangeText={setSearchText}
        onFocus={() => {
          setSearchFocused(true);
          setIsFocused(true);
        }}
        onBlur={() => {
          setSearchFocused(false);
          setIsFocused(false);
        }}
      />

      {
        !isFocused && !searchText && (
          <View
            style={{
              position: "absolute",
              left: 20,
              top: '50%',
              transform: [{ translateY: -9 }],
              flexDirection: "row",
              alignItems: "center",
              pointerEvents: "none",
              height: 18,
              overflow: "hidden",
            }}
          >
            <Text style={{ color: '#666', fontSize: 12 }}>Search for</Text>
            <Animated.Text
              style={{
                color: '#666',
                fontSize: 12,
                fontWeight: 'normal',
                transform: [{ translateY: anim }],
              }}
            >
              {' \'' + WORDS[wordIndex] + '\' '}
            </Animated.Text>
          </View>
        )
      }

      <View
        style={{
          position: 'absolute',
          right: 16,
          top: '50%',
          transform: [{ translateY: -10 }],
        }}
      >
        <Icon name="search" size={20} color="#666" />
      </View>
    </View>
  )
}

export default Searchbar;
