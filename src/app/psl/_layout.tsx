import { Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';

export default function PslLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          drawerType: 'front', // menu button always visible
          headerStyle: { backgroundColor: '#01411c' },
          headerTintColor: '#ffffff',
          drawerActiveTintColor: '#01411c',
          // back to the first (Timetable) app
          headerRight: () => (
            <Pressable
              onPress={() => router.replace('/')}
              style={{ marginRight: 16 }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Timetable</Text>
            </Pressable>
          ),
        }}
      >
        <Drawer.Screen
          name="(fan)"
          options={{ drawerLabel: 'Home', title: 'PSL Fan Zone' }}
        />
        <Drawer.Screen
          name="settings"
          options={{ drawerLabel: 'Settings', title: 'Settings' }}
        />
        <Drawer.Screen
          name="about"
          options={{ drawerLabel: 'About', title: 'About' }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
