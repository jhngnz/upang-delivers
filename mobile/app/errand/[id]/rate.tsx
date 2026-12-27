import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function RateErrandScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Rate Errand: {id}</Text>
    </View>
  );
}
