import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import {Platform} from 'react-native';
//import notifee from '@notifee/react-native';
import { Imp } from '../screens/BasicImport';

export default class FcmService {
  // register = (
  //   onRegister,
  //   onNotification,
  //   onOpenNotification,
  //   sendLocalNotification,
  // ) => {
  //   this.checkPermission(onRegister);
  //   // when register function call that time we create notification listener
  //   this.createNoitificationListeners(
  //     onRegister,
  //     onNotification,
  //     onOpenNotification,
  //     sendLocalNotification,
  //   );
  // };

  // registerAppWithFCM = async () => {
  //   if (Platform.OS === 'ios') {
  //     await messaging().registerDeviceForRemoteMessages();
  //     await messaging().setAutoInitEnabled(true);
  //   }
  // };

  // sendLocalNotification = async (
  //   title,
  //   message,
  //   date = new Date(Date.now() + 5 * 1000),
  // ) => {
  //   //await notifee.requestPermission();

  //   console.log('In Notify : ', title, message);
  //   try {
  //     const channelId = await notifee.createChannel({
  //       id: 'default',
  //       name: 'Default Channel',
  //     });

  //     await notifee.displayNotification({
  //       title: title,
  //       body: message,
  //       android: {
  //         channelId,
  //       },
  //     });
  //   } catch (e) {
  //     console.log('Failed to send notification.');
  //   }
  // };

  // checkPermission = onRegister => {
  //   messaging()
  //     .hasPermission()
  //     .then(enabled => {
  //       if (enabled) {
  //         //user has permission
  //         this.getToken(onRegister);
  //       } else {
  //         //user don't have permission
  //         this.requestPermission(onRegister);
  //       }
  //     })
  //     .catch(error => {
  //       console.log('[FCMService] Permission rejected', error);
  //     });
  // };

  // getToken = async onRegister => {
  //   let fcmToken = await AsyncStorage.getItem('fcmToken');
  //   if (!fcmToken) {
  //     messaging()
  //       .getToken()
  //       .then(fcmToken => {
  //         console.log('getToken ' + fcmToken);
  //         if (fcmToken) {
  //           AsyncStorage.setItem('fcmToken', fcmToken);
  //           onRegister(fcmToken);
  //         } else {
  //           console.log('[FCMService] User does not have a device token');
  //         }
  //       })
  //       .catch(error => {
  //         let err = `FCm token get error${error}`;
  //         console.log('[FCMService] getToken rejected ', error);
  //       });
  //   } else {
  //     console.log('getToken old ' + fcmToken);
  //   }
  // };

  // requestPermission = onRegister => {
  //   messaging()
  //     .requestPermission()
  //     .then(() => {
  //       this.getToken(onRegister);
  //     })
  //     .catch(error => {
  //       console.log('[FCMService] Requested persmission rejected ', error);
  //     });
  // };

  // deletedToken = async () => {
  //   await messaging()
  //     .deleteToken()
  //     .catch(error => {
  //       console.log('Delected token error ', error);
  //     });
  // };

  // createNoitificationListeners = (
  //   onRegister,
  //   onNotification,
  //   onOpenNotification,
  // ) => {
  //   console.log('call');
  //   messaging().onNotificationOpenedApp(remoteMessage => {
  //     console.log(
  //       '[FCMService] onNotificationOpenedApp Notification caused app to open from background state:',
  //       remoteMessage,
  //     );
  //     if (remoteMessage) {
  //       onOpenNotification(remoteMessage);
  //     }
  //   });

  //   // when the application is opened form a quit state
  //   messaging()
  //     .getInitialNotification()
  //     .then(remoteMessage => {
  //       console.log(
  //         '[FCMService] getInitialNotification Notification caused app to open from quit state:',
  //         remoteMessage,
  //       );
  //       if (remoteMessage) {
  //         onOpenNotification(remoteMessage);
  //       }
  //     });

  //   // Foreground state messages
  //   this.messageListener = messaging().onMessage(async remoteMessage => {
  //     console.log('[FCMService] A new FCM message arrived', remoteMessage);
  //     if (remoteMessage) {
  //       let notification = null;
  //       if (Platform.OS === 'ios') {
  //         notification = remoteMessage;
  //       } else {
  //         notification = remoteMessage;
  //       }
  //       onNotification(notification);
  //     }
  //   });

  //   // Triggered when have new token
  //   messaging().onTokenRefresh(fcmToken => {
  //     console.log('New token refresh: ', fcmToken);
  //     onRegister(fcmToken);
  //   });
  // };

  // unRegister = () => {
  //   this.messageListener();
  // };
}
