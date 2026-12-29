import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// Call once when the app starts
export function initNotifications() {
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  } catch (e) {
    console.log('Notification setup failed', e);
  }
}

async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Library reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

/**
 * UNIQUE FEATURE: schedule a local reminder one day before the due date, at 9:00 AM.
 * Returns the time of the reminder (ms) or null if it could not be set.
 */
export async function scheduleDueReminder(
  title: string,
  dueAt: number
): Promise<{ id: string; at: number } | null> {
  try {
    const allowed = await ensurePermission();
    if (!allowed) return null;

    const when = new Date(dueAt);
    when.setDate(when.getDate() - 1);
    when.setHours(9, 0, 0, 0);
    if (when.getTime() <= Date.now()) return null; // already too late

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Library reminder',
        body: `"${title}" is due tomorrow. Return it on time!`,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: when,
        channelId: 'default',
      },
    });
    return { id, at: when.getTime() };
  } catch (e) {
    console.log('Could not schedule reminder', e);
    return null;
  }
}

export async function cancelReminder(id?: string | null) {
  if (!id) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch (e) {
    console.log('Could not cancel reminder', e);
  }
}
