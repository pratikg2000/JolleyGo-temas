import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Imp} from '../BasicImport';
import firebase from '@react-native-firebase/app';
import notifee, {
  AndroidImportance,
  EventType,
  AuthorizationStatus,
} from '@notifee/react-native';
import {useEffect} from 'react';
export async function requestUserPermission() {
   await messaging().requestPermission();
   getFcmToken();


  //  useEffect(() => {
  //    return notifee.onForegroundEvent(({type, detail}) => {
  //      switch (type) {
  //        case EventType.DISMISSED:
  //          console.log('User dismissed notification', detail.notification);
  //          break;
  //        case EventType.PRESS:
  //          console.log('User pressed notification', detail.notification);
  //          break;
  //      }
  //    });
  //  }, []);
}

const getFcmToken = async () => {
  async function intializeAll() {
    var firebaseConfig = {
      apiKey: 'AIzaSyCX9Pe33vT7YuC7hSQirBedao_WRx5g1jQ',
      projectId: 'leolaw-9dcf4',
      messagingSenderId: '740039736231',
      appId: '1:740039736231:ios:1464f2f7729dbfeed19482',
      databaseURL: '',
      storageBucket: '',
    };
    // // Initialize Firebase
    if (!firebase.apps.length) {
      await firebase.initializeApp(firebaseConfig);
    } else {
      firebase.app(); // if already initialized, use that one
    }
    //await messaging().registerDeviceForRemoteMessages();

    console.log('Token in', await messaging().getToken());
    //    setFcmToken(await messaging().getToken());
    Imp.Util.setFcmTokens(await messaging().getToken());

    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
      // console.log('Permission settings:', settings);
    } else {
      console.log('User declined permissions');
    }

    // const unsubscribe = messaging().onMessage(async remoteMessage => {
    //   console.log('remoteMessage', JSON.stringify(remoteMessage));
    //   // await notifee.requestPermission();

    //   DisplayNotification(remoteMessage);
    //   notifee.onForegroundEvent(({type, detail}) => {
    //     switch (type) {
    //       case EventType.DISMISSED:
    //         console.log('User dismissed notification', detail.notification);
    //         break;
    //       case EventType.PRESS:
    //         console.log('User pressed notification', detail.notification);
    //         break;
    //     }
    //   });

    //   // Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
    // });

    // const notificationOpenedListener = messaging().onNotificationOpenedApp(
    //   notificationOpen => {
    //     console.log(
    //       'User pressed notification ',
    //       notificationOpen?.data?.data3,
    //     );

    //    // Imp.Util.setItem('NOTIFICATION_ID', notificationOpen?.data);
    //     //   Imp.Util.setItem('NOTIFICATION', 'true');
    //     console.log('onNotificationOpenedApp :', 'notificationOpen');
    //     //  sendLocalNotification(
    //     //    notificationOpen,
    //     //    notificationOpen.notification.title,
    //     //    notificationOpen.notification.body,
    //     //  );
    //   },
    // );
    // return unsubscribe, notificationOpenedListener;
  }

  intializeAll();
};

async function DisplayNotification(remoteMessage) {
  // Create a channel
  const channelId = await notifee.createChannel({
    id: 'sound',
    name: 'Default Channel',
    sound: 'doorbell',
    importance: AndroidImportance.HIGH,
  });
  console.log('Hits', remoteMessage);
  // Display a notification
  await notifee.displayNotification({
    title: remoteMessage.notification.title,
    body: remoteMessage.notification.body,
    data: remoteMessage,
    android: {
      channelId,
      smallIcon: 'ic_small_icon',
    },
    ios:{
      sound:'default'
    }
  });
}

export const notificationListener = async () => {
  messaging().onNotificationOpenedApp(remoteMessage => {
    DisplayNotification(remoteMessage);
  });
  // Check whether an initial notification is available
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        DisplayNotification(remoteMessage);
      }
    });

  messaging().setBackgroundMessageHandler(async remoteMessage => {
    DisplayNotification(remoteMessage);
  });
};
