/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

 import notifee, {EventType, AuthorizationStatus} from '@notifee/react-native';



notifee.onBackgroundEvent(async ({type, detail}) => {
  const {notification, pressAction} = detail;
  const settings = await notifee.requestPermission();
if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
  
  console.log('Permission settings:', settings);
} else {
  console.log('User declined permissions');
}
  // Check if the user pressed the "Mark as read" action
  if (type === EventType.ACTION_PRESS) {
    // Update external API
    console.log('Back ground services');

    // Remove the notification
    await notifee.cancelNotification(notification.id);
  }
});
AppRegistry.registerComponent(appName, () => App);
