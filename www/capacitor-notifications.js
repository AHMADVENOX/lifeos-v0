// Capacitor Local & Push Notifications Bridge for Life OS APK
// يتم استدعاؤه تلقائياً عند تشغيل التطبيق داخل Android APK

import { LocalNotifications } from '@capacitor/local-notifications';
import { PushNotifications } from '@capacitor/push-notifications';

export async function initAppNotifications(morningTime = '07:00', eveningTime = '21:30') {
  try {
    // 1. طلب إذن الإشعارات المحلية وجدولة التنبيهات اليومية
    const perm = await LocalNotifications.requestPermissions();
    if (perm.display === 'granted') {
      const [mHour, mMin] = morningTime.split(':').map(Number);
      const [eHour, eMin] = eveningTime.split(':').map(Number);

      await LocalNotifications.cancel({ notifications: [{ id: 101 }, { id: 102 }] });
      await LocalNotifications.schedule({
        notifications: [
          {
            id: 101,
            title: 'بداية يوم جديد - Life OS',
            body: 'لا تنسَ أذكار الصباح ومراجعة نقطتك المحورية اليوم.',
            schedule: { on: { hour: mHour || 7, minute: mMin || 0 }, repeats: true }
          },
          {
            id: 102,
            title: 'مراجعة الأرشيف اليومي',
            body: 'راجع نقاطك اليوم واكتشف المهام المتبقية قبل النوم.',
            schedule: { on: { hour: eHour || 21, minute: eMin || 30 }, repeats: true }
          }
        ]
      });
    }

    // 2. تفعيل إشعارات Firebase Push للأسرة المشتركة
    const pushPerm = await PushNotifications.requestPermissions();
    if (pushPerm.receive === 'granted') {
      await PushNotifications.register();
    }

    PushNotifications.addListener('registration', (token) => {
      console.log('FCM Device Token:', token.value);
      localStorage.setItem('life_os_fcm_token', token.value);
    });

    PushNotifications.addListener('pushNotificationReceived', (notification) => {
      console.log('Push received:', notification);
    });
  } catch (err) {
    console.warn('Running in browser mode (Capacitor plugins inactive):', err);
  }
}
