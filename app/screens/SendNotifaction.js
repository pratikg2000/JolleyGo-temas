import { View, Text, Button, TouchableOpacity } from 'react-native'
import React from 'react'
import CustomStatusBar from '../component/CustomStatusBar'
//import notifee from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';

const SendNotifaction = () => {

    // async function onDisplayNotification() {
    //     // Create a channel (required for Android)
    //     const channelId = await notifee.createChannel({
    //         id: 'default',
    //         name: 'Default Channel',
    //     });

    //     // Display a notification
    //     await notifee.displayNotification({
    //         title: '[mohit.j.35111]',
    //         body: 'Mohit liked your story',
    //         android: {
    //             channelId,
    //             smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
    //             // pressAction is needed if you want the notification to open the app when pressed
    //             pressAction: {
    //                 id: 'default',
    //             },
    //         },
    //     });
    // }

    // return (
    //     <View style={{ backgroundColor: '#fff', height: '100%', }}>
    //         <CustomStatusBar />
    //         <TouchableOpacity onPress={() => onDisplayNotification()} style={{ flexDirection: 'row', justifyContent: 'center', }}>
    //             <Text style={{ padding: 10, backgroundColor: '#ccc', color: '#000', }}>Send Notifictain</Text>
    //         </TouchableOpacity>
    //     </View>
    // )
}

export default SendNotifaction