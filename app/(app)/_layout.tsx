import { Tabs } from 'expo-router';
import { COLORS } from '@/constants/theme';
import { FuturisticTabBar, TabBarScrollProvider } from '@/components/navigation/FuturisticTabBar';
import { FR } from '@/constants/translations';

export default function AppLayout() {
  return (
    <TabBarScrollProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            elevation: 0,
            backgroundColor: 'transparent',
            borderTopWidth: 0,
            height: 0, // Hide the default tab bar
          },
        }}
        tabBar={props => <FuturisticTabBar {...props} />}
      >
        <Tabs.Screen 
          name="index"
          options={{
            title: FR.home,
          }}
        />
        <Tabs.Screen 
          name="(booking)"
          options={{
            href: null, // Hide this from tab bar
          }}
        />
        <Tabs.Screen 
          name="bookings"
          options={{
            title: FR.myBookings,
          }}
        />
        <Tabs.Screen 
          name="profile"
          options={{
            title: FR.profile,
          }}
        />
      </Tabs>
    </TabBarScrollProvider>
  );
}
