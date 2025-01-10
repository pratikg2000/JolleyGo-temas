import React from 'react';
import {Keyboard, TouchableOpacity, Text, Image, View} from 'react-native';
import {Icons} from '../../component/Icon/index';
import {useNavigation} from '@react-navigation/native';
import {useSelector, useDispatch} from 'react-redux';
import {Badge} from 'react-native-elements';
import {Imp} from '../../BasicImport';
import {GetUserLogo} from '../../component/Header/UserLogo';
import {GetUserLogoNew} from '../../component/Header/UserLogoNew';
import Util from '../../utilities/util';
import CustomStatusBar from '../../component/CustomStatusBar';
import FastImage from 'react-native-fast-image';

export function HeaderLeft(props) {
  const navigation = useNavigation();
  const {color = Imp.COLOR.EXTRA_COLORS.WHITE, menu = true} = props;
  return (
    <>
      <CustomStatusBar />

      <TouchableOpacity
        style={{
          marginLeft: Util.getHeight(2),
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'white',
        }}
        onPress={() => {}}>
        <FastImage
          resizeMode="contain"
          source={Imp.Image.logo}
          style={{height: Util.getHeight(8), width: Util.getHeight(8)}}
        />
      </TouchableOpacity>
    </>
  );
}

export function HeaderLeftPaper(props) {
  const navigation = useNavigation();
  const {color = Imp.COLOR.EXTRA_COLORS.WHITE, menu = false} = props;
  return (
    <>
      <TouchableOpacity style={{justifyContent: 'center'}}>
        <Icons
          type={'ionicon'}
          color={'#757575'}
          name={'arrow-back'}
          size={Imp.Util.normalize(20)}
          style={[
            {
              marginLeft: Imp.Util.normalize(13),
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}
          onPress={() => {
            Keyboard.dismiss();
            navigation.goBack();
          }}
        />
      </TouchableOpacity>
    </>
  );
}

export function HeaderRight(props) {
  const navigation = useNavigation();
  const {navigate} = useNavigation();
  const {
    showNotification = true,
    showHeart = true,
    showChat = true,
    notificationColor,
    heartColor,
    chatColor,
  } = props;
  // const notificationCount = useSelector((state) => state.reducer.count)
  // const chatCount = useSelector((state) => state.cartItems.count)
  const notificationCount = 0;
  const chatCount = 0;
  return (
    <View style={[Imp.GlobalStyle.flexRow]}>
      {showNotification && (
        <TouchableOpacity
          onPress={() => {
            Keyboard.dismiss();
            navigate('SettingStack', {screen: 'Notification'});
          }}
          style={[Imp.GlobalStyle.flexRow]}>
          <Icons
            type="fontisto"
            color={notificationColor}
            name="bell"
            size={Imp.Util.normalize(20)}
            style={[{marginRight: Imp.Util.normalize(15)}]}
          />
          {notificationCount > 0 && (
            <Badge
              value={
                <Text
                  style={[
                    Imp.GlobalStyle.fontSmallest,
                    Imp.GlobalStyle.fontLight,
                    Imp.GlobalStyle.textTheme,
                  ]}>
                  {notificationCount}
                </Text>
              }
              containerStyle={{
                position: 'absolute',
                top: -Imp.Util.normalize(10),
                right: Imp.Util.normalize(5),
              }}
              badgeStyle={{
                backgroundColor: Imp.COLOR.EXTRA_COLORS.WHITE,
              }}
            />
          )}
        </TouchableOpacity>
      )}
      {showHeart && (
        <Icons
          type="font-awesome"
          color={heartColor}
          name={true ? 'heart' : 'heart-o'}
          size={Imp.Util.normalize(20)}
          style={[{marginRight: Imp.Util.normalize(15)}]}
          onPress={() => {
            Keyboard.dismiss();
            navigate('SettingStack', {screen: 'Favourites'});
          }}
        />
      )}
      {showChat && (
        <TouchableOpacity
          onPress={() => {
            Keyboard.dismiss();
            // navigation.navigate('MyCart');
          }}
          style={[Imp.GlobalStyle.flexRow]}>
          <Icons
            type="ionicon"
            color={chatColor}
            name="chatbubble-ellipses-outline"
            size={Imp.Util.normalize(20)}
            style={[{marginRight: Imp.Util.normalize(15)}]}
            onPress={() => {
              Keyboard.dismiss();
              // navigation.navigate('MyCart');
            }}
          />
          {chatCount > 0 && (
            <Badge
              value={
                <Text
                  style={[
                    Imp.GlobalStyle.fontSmallest,
                    Imp.GlobalStyle.fontLight,
                    Imp.GlobalStyle.textTheme,
                  ]}>
                  {chatCount}
                </Text>
              }
              containerStyle={{
                position: 'absolute',
                top: -Imp.Util.normalize(10),
                right: Imp.Util.normalize(5),
              }}
              badgeStyle={{
                backgroundColor: Imp.COLOR.EXTRA_COLORS.WHITE,
              }}
            />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

export function HeaderRightNew(props) {
  const navigation = useNavigation();
  const {navigate} = useNavigation();
  const {
    showNotification = true,
    notificationColor,
    showProfile = true,
  } = props;
  // const notificationCount = useSelector((state) => state.reducer.count)
  const notificationCount = 0;
  return (
    <View style={[Imp.GlobalStyle.flexRow]}>
      <GetUserLogo />
    </View>
  );
}

export function HeaderRightPaper(props) {
  const navigation = useNavigation();
  const {
    showNotification = true,
    notificationColor,
    showProfile = true,
  } = props;
  // const notificationCount = useSelector((state) => state.reducer.count)
  const notificationCount = 0;
  return (
    <>
<CustomStatusBar/>
      <GetUserLogoNew navigation={navigation} />
    </>
  );
}
