import React, { useEffect, useState } from 'react';
import {
  TouchableOpacity,
  Text,
  Modal,
  View,
  Animated,
  Image,
  Keyboard,
} from 'react-native';
import { Badge } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { Imp } from '../../BasicImport';
import Util from '../../utilities/util';
import { Icons } from '../Icon';
import { CircleImage } from '../CircleImage/CircleImage';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import FastImage from 'react-native-fast-image';

export const GetUserLogoNew = ({ Title, goBack, isNoRight, navigation }) => {
  const [notificationCount, setNotificationCount] = useState(0);
  const [userModal, setUserModal] = useState(false);
  const [userId, setUserId] = useState(0);
  const [profilePic, setProfilePic] = useState('');
  //  const userData = useSelector(state => state.userDetails);
  const rotation = new Animated.Value(0);
  const rotations = rotation.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-10deg', '10deg'],
  });
  useEffect(() => {
    //getDetails();
  }, []);

  const getDetails = async () => {
    let userDetail = await Util.getItem('userDetail');
    setProfilePic(JSON.parse(userDetail)?.user?.profile_photo_url);

    let userId = JSON.parse(userDetail)?.user?.id;
    setUserId(userId);
    getNotificationList(userId);
  };

  const getNotificationList = (id = userId) => {
    const callback = res => {
      if (res?.notification) {
        let newArray = res?.notification?.data.filter(
          item => item.read_at === null,
        );
        setNotificationCount(newArray.length);
      }
    };
    const params = `?per_page=${100}&user_id=${id}`;
    Imp.Util.call_get_with_uri_param(
      Imp.Constant.NOTIFICATION_LIST + params,
      callback,
    );
  };

  const readNotification = () => {
    const callback = res => {
      if (res) {
        getNotificationList();
      }
    };
    const params = { user_id: userId };
    Imp.Util.call_Post_by_URI(Imp.Constant.NOTIFICATION_READ, params, callback);
  };

  return (
    <View
      style={[
        Imp.GlobalStyle.alignItemsCenter,
        Imp.GlobalStyle.flexRow,
        {
          justifyContent: 'center',
          width: '100%',
        },
      ]}>
      <View
        style={[
          {
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'center',
          },
        ]}>
        {goBack && (
          <>
            <TouchableOpacity
              style={[
                {
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: Imp.Util.getHeight(10),
                  paddingHorizontal: Imp.Util.getHeight(2),
                },
              ]}
              onPress={() => {
                goBack();
              }}>
              <Icons
                onPress={() => {
                  goBack();
                }}
                name="arrow-left"
                type="material-community"
                color="#000"
                size={Imp.Util.normalize(25)}
                style={[
                  {
                    alignSelf: 'flex-start',
                  },
                ]}
              />
            </TouchableOpacity>
            <View
              style={[
                {
                  flexDirection: 'row',
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'flex-start',
                  height: Imp.Util.getHeight(9),
                },
              ]}>
              <TouchableOpacity
                style={[
                  {
                    alignContent: 'center',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: Imp.Util.getHeight(8),
                    paddingHorizontal: Imp.Util.getHeight(1),
                  },
                ]}
                onPress={() => {
                  //  navigate('Dashboard');
                }}>
                {Title ? (
                  <FastImage
                    resizeMode={'center'}
                    source={Imp.Image.logo}
                    style={{width: 25, height: 25}}
                  />
                ) : (
                  <FastImage
                    resizeMode={'center'}
                    source={Imp.Image.logo}
                    style={{width: 25, height: 25}}
                  />
                )}
              </TouchableOpacity>
              <Text
                style={[
                  Imp.GlobalStyle.fontS15,
                  Imp.GlobalStyle.textLeft,
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontSemiBold,
                  {
                    color: '#000000',
                    marginTop: Imp.Util.getHeight(2),
                  },
                ]}>
                {Title}
              </Text>
            </View>
          </>
        )}
        <View
          style={[
            {
              flex: 1,
              flexDirection: 'row',
              alignContent: 'center',
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'center',
              height: Imp.Util.getHeight(10),
              justifyContent: 'flex-end',
              flexWrap: 'wrap',
            },
          ]}>
          {!isNoRight && (
            <>
              <TouchableOpacity style={{marginRight: Util.getHeight(1.5)}}>
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 5, y: 1}}
                  colors={['#B26006', '#F2C380', '#F0D49E']}
                  style={{
                    height: 40,
                    justifyContent: 'center',
                    paddingLeft: 17,
                    paddingRight: 17,
                    borderRadius: 20,
                  }}>
                  <View
                    style={{
                      justifyContent: 'center',
                    }}>
                    <Text
                      style={{
                        textAlign: 'center',
                        color: 'white',
                        fontSize: 12,
                        fontFamily: 'Poppins-SemiBold',
                        includeFontPadding: false,
                      }}>
                     d
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  {
                    height: '100%',
                    alignContent: 'center',
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'center',
                    width: Util.getHeight(5),
                    height: Util.getHeight(5),
                    backgroundColor: 'white',
                    marginRight: Util.getHeight(1.5),
                    borderRadius: Imp.Util.getHeight(4),
                    shadowColor: 'grey',
                    elevation: 8,
                    shadowOpacity: 0.3,
                    shadowOffset: {
                      width: 2,
                      height: 2,
                    },
                  },
                ]}
                onPress={() => {
                  // readNotification();
                  navigation.navigate('AllNotification');
                }}>
                <FastImage
                  source={Imp.Image.notification}
                  style={[
                    Imp.GlobalStyle.alignContentCenter,
                    Imp.GlobalStyle.alignSelfCenter,
                    ,
                    {height: 17, width: 17},
                  ]}
                />

                {/* {2 > 0 && (
                  <Badge
                    value={
                      <Text
                        style={[
                          Imp.GlobalStyle.fontS9,
                          Imp.GlobalStyle.fontBold,
                          Imp.GlobalStyle.textWhite,
                        ]}>
                        {notificationCount}
                      </Text>
                    }
                    containerStyle={{
                      position: 'absolute',
                      bottom: Imp.Util.getHeight(3),
                      left: Imp.Util.normalize(18),
                    }}
                    badgeStyle={{
                      height: Util.getHeight(2.2),
                      width: Util.getHeight(1.5),
                      backgroundColor: Imp.COLOR.EXTRA_COLORS.PURPLE,
                    }}
                  />
                )} */}
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  height: '100%',
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                }}
                onPress={() => {
                  //  navigate('ProfileAcade');
                }}>
                <TouchableOpacity
                  style={[
                    {
                      height: '100%',
                      alignContent: 'center',
                      alignItems: 'center',
                      justifyContent: 'center',
                      alignSelf: 'center',
                      width: Util.getHeight(4.5),
                      height: Util.getHeight(4.5),
                      backgroundColor: 'white',
                      borderRadius: Imp.Util.getHeight(3.5),
                      shadowColor: Imp.COLOR.EXTRA_COLORS.BORDER_COLOR,
                      borderWidth: 1.2,
                      marginRight: Util.getHeight(1.5),
                    },
                  ]}
                  onPress={() => {
                    navigation.navigate('Profile');
                  }}>
                  <FastImage
                    source={Imp.Image.user}
                    style={[
                      Imp.GlobalStyle.alignContentCenter,
                      Imp.GlobalStyle.alignSelfCenter,
                      {height: 15, width: 15},
                    ]}
                  />
                </TouchableOpacity>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={() => {
                  Keyboard.dismiss();
                  navigation.toggleDrawer();
                }}>
                <FastImage
                  source={Imp.Image.menu}
                  style={[
                    Imp.GlobalStyle.alignContentCenter,
                    Imp.GlobalStyle.alignSelfCenter,
                    {
                      marginRight: Imp.Util.normalize(15),
                      height: 18,
                      width: 18,
                    },
                  ]}
                />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </View>
  );
};
{

}
