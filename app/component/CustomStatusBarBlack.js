import React, { useState } from 'react';
import { StatusBar, Platform } from 'react-native';
import Util from '../utilities/util';


let { SafeAreaView } =
  Platform.OS === 'android'
    ? require('react-native-safe-area-context')
    : require('react-native');


const STYLES = ['default', 'dark-content', 'light-content'];
const TRANSITIONS = ['fade', 'slide', 'none'];
const CustomStatusBarBlack = ({ background }) => {
  const [statusBarStyle] = useState(
    Platform?.OS === 'android' ? STYLES[1] : STYLES[1],
  );
  const [statusBarTransition] = useState(TRANSITIONS[0]);

  return (
    <SafeAreaView
      style={{
        backgroundColor:Platform?.OS === 'android' ? 'black' : 'black',
        marginTop:
          Platform.OS === 'android' ? Util.getHeight(-1) : Util.getHeight(-1),
      }}>
      <StatusBar
        translucent
        animated={false}
        backgroundColor={Platform?.OS === 'android' ? 'black' : 'black'}
        barStyle='light-content'
        showHideTransition={statusBarTransition}
        hidden={false}
      />
    </SafeAreaView>
  );
};

export default CustomStatusBarBlack;
