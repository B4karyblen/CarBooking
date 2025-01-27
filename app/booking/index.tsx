import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { View, useColorScheme } from 'react-native';
import { PassengerForm } from '../../components/PassengerForm';
import { COLORS } from '../../constants/theme';
import { FR } from '../../constants/translations';
import routes from '../routes';

interface PassengerData {
  name: string;
  email: string;
  phone: string;
}

export default function BookingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const backgroundColor = colorScheme === 'dark' ? COLORS.dark.background : COLORS.background;
  const textColor = colorScheme === 'dark' ? COLORS.dark.text : COLORS.text;

  const handleSubmit = async (passengerData: PassengerData): Promise<void> => {
    // Validate passenger data before proceeding
    if (!passengerData.name || !passengerData.email || !passengerData.phone) {
      throw new Error(FR.fillAllFields);
    }

    // Use the correct path format for Expo Router
    router.push({
      pathname: '/(app)/(booking)/payment' as const,
      params: { ...params, ...passengerData }
    });
  };

  const totalPrice = Number(params.totalPrice) || 0;
  const selectedSeats = (params.selectedSeats as string || '').split(',').filter(Boolean);

  return (
    <View style={{ flex: 1, backgroundColor }}>
      <Stack.Screen
        options={{
          title: FR.passengerDetails,
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: textColor,
        }}
      />
      <PassengerForm 
        onSubmit={handleSubmit}
        totalPrice={totalPrice}
        selectedSeats={selectedSeats}
      />
    </View>
  );
}
