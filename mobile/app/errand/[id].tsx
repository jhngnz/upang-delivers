import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function ErrandDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Errand Details & Live Tracking: {id}</Text>
    </View>
  );
}
