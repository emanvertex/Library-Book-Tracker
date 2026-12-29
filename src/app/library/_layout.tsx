import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { BooksProvider } from '../../context/BooksContext';
import { initNotifications } from '../../services/notifications';

export default function LibraryLayout() {
  useEffect(() => {
    initNotifications();
  }, []);

  return (
    <BooksProvider>
      <Stack>
        <Stack.Screen name="(lib)" options={{ headerShown: false }} />
        <Stack.Screen
          name="book/[id]"
          options={{
            title: 'Book Details',
            headerStyle: { backgroundColor: '#1d4e89' },
            headerTintColor: '#fff',
          }}
        />
      </Stack>
    </BooksProvider>
  );
}
