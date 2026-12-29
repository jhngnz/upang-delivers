import React from 'react';
import { Image, ImageSource } from 'expo-image';
import { StyleProp, ImageStyle } from 'react-native';

interface IconProps {
  source: ImageSource | number;
  size?: number;
  width?: number;
  height?: number;
  color?: string;
  style?: StyleProp<ImageStyle>;
}

export function Icon({
  source,
  size = 16,
  width,
  height,
  color,
  style,
}: IconProps) {
  return (
    <Image
      source={source}
      contentFit="contain"
      tintColor={color}
      style={[{ width: width ?? size, height: height ?? size }, style]}
    />
  );
}
