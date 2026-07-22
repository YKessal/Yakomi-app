import React, { useEffect, useRef } from 'react';
import { Text, View, Image, Animated } from 'react-native';

import { EditScreenInfo } from './EditScreenInfo';
import { useTheme } from '@react-navigation/native';

interface ScreenContentProps {
  title: string;
  path: string;
}

export const ScreenContent: React.FC<ScreenContentProps> = ({ route } : any) => {
  const { title, path } = route.params;
  const shakeAnime = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shakeAnime, {
          toValue: 6,
          duration: 550,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnime, {
          toValue: 0,
          duration: 550,
          useNativeDriver: true,
        }),
      ]),
      { iterations: -1 }
    ).start();
  }, [shakeAnime]);

  return (
    <View className="flex-1 items-center justify-center">
        <Animated.Image
          source={require('../assets/floating-sasuke.png')}
          className="mb-4"
          style={{
            width: 250,
            height: 250,
            resizeMode: 'contain',
            transform: [{ translateY: shakeAnime }, { translateX: shakeAnime }],

          }}
        />

      <Animated.Image source={require('../assets/textLogo2.png')} className="w-full h-32 mb-4" 
      style={{
            transform: [{ translateX: shakeAnime }],
      }}/>

    </View>
  );
};

