import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Set up the global handler so notifications show up even when the app is foregrounded
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const NotificationService = {
  /**
   * Request permission to send notifications
   */
  async requestPermissions() {
    if (Platform.OS === 'web') return false;
    
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return false;
    }
    return true;
  },

  /**
   * Schedules a local notification
   * @param title The title of the notification (e.g. "Time for your Aspirin")
   * @param body The body text
   * @param scheduledTime A Date object representing when it should fire
   * @param data Any extra payload data (e.g. scheduleId)
   * @returns The string ID of the scheduled notification, useful for canceling it later
   */
  async scheduleMedicationReminder(title: string, body: string, scheduledTime: Date, data: any = {}) {
    if (Platform.OS === 'web') return null;

    // Don't schedule if the time is in the past
    if (scheduledTime.getTime() <= Date.now()) {
      return null;
    }

    try {
      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: true, // Uses the default notification sound
        },
        trigger: {
          type: Notifications.NotificationTriggerInputType.DATE,
          date: scheduledTime,
        },
      });
      return identifier;
    } catch (error) {
      console.error('Error scheduling notification:', error);
      return null;
    }
  },

  /**
   * Cancels a specific scheduled notification
   */
  async cancelScheduledNotification(identifier: string) {
    if (Platform.OS === 'web') return;
    try {
      await Notifications.cancelScheduledNotificationAsync(identifier);
    } catch (error) {
      console.error('Error canceling notification:', error);
    }
  },

  /**
   * Cancels all scheduled notifications
   */
  async cancelAllNotifications() {
    if (Platform.OS === 'web') return;
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error canceling all notifications:', error);
    }
  }
};
