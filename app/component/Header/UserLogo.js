import React, {useEffect, useState} from 'react';
import {
  TouchableOpacity,
  Text,
  Modal,
  View,
  Animated,
  Image,
} from 'react-native';
import {Badge} from 'react-native-elements';
import {useNavigation} from '@react-navigation/native';
import {Imp} from '../../BasicImport';
import Util from '../../utilities/util';
import {Icons} from '../Icon';
import {CircleImage} from '../CircleImage/CircleImage';
import {useSelector} from 'react-redux';
import FastImage from 'react-native-fast-image';

export const GetUserLogo = ({Title, goBack, isNoRight}) => {
  const [notificationCount, setNotificationCount] = useState(0);
  const {navigation, navigate} = useNavigation();
  const [userModal, setUserModal] = useState(false);
  const [userId, setUserId] = useState(0);
    const [profilePic, setProfilePic] = useState('');

  const userData = useSelector(state => state.userDetails);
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
    const params = {user_id: userId};
    Imp.Util.call_Post_by_URI(Imp.Constant.NOTIFICATION_READ, params, callback);
  };

 

  return (
    <View
      style={[
        Imp.GlobalStyle.fullWidth,
        Imp.GlobalStyle.alignItemsCenter,
        Imp.GlobalStyle.flexRow,
        {
          height: Imp.Util.getHeight(8.5),
          justifyContent: 'center',
        },
      ]}>
      <View
        style={[
          {
            flex: 1,
            flexDirection: 'row',
            width: '100%',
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
                  height: Imp.Util.getHeight(8),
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
                size={Imp.Util.normalize(20)}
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
                  height: Imp.Util.getHeight(8),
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
                 // navigate('Dashboard');
                }}>
                {Title ? (
                  <FastImage
                    resizeMode={'contain'}
                    source={Imp.Image.logo}
                    style={{width: 28, height: 28}}
                  />
                ) : (
                  <Imp.Image.LogoSvg
                   // onPress={() => navigate('Dashboard')}
                    style={[
                      {
                        justifyContent: 'center',
                        alignSelf: 'center',
                        width: 28,
                        height: 28,
                      },
                    ]}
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
                    marginTop: Imp.Util.getHeight(0.35),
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
              height: Imp.Util.getHeight(8),
              justifyContent: 'flex-end',
              flexWrap: 'wrap',
            },
          ]}>
          {!isNoRight && (
            <>
              <TouchableOpacity
                style={[
                  Imp.GlobalStyle.flexRow,
                  {
                    height: '100%',
                    alignContent: 'center',
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'center',
                    width: Util.getHeight(5),
                  },
                ]}
                onPress={() => {
               //   readNotification();
               //   navigate('AllNotification');
                }}>
                <Animated.View
                  style={{
                    alignSelf: 'center',
                    transform: [{rotate: rotations}],
                  }}>
                  <Icons
                    type="material-community"
                    color={notificationCount ? '#2276cb' : '#898888'}
                    name={'bell'}
                    size={Imp.Util.normalize(20)}
                    style={[
                      Imp.GlobalStyle.flexRow,
                      Imp.GlobalStyle.alignContentCenter,
                      Imp.GlobalStyle.alignSelfCenter,
                    ]}
                    onPress={() => {
                      // setUserModal(true);
                 //     readNotification();
                  //    navigate('AllNotification');
                    }}
                  />
                </Animated.View>

                {notificationCount > 0 && (
                  <Badge
                    value={
                      <Text
                        style={[
                          Imp.GlobalStyle.fontS9,
                          Imp.GlobalStyle.fontBold,
                          Imp.GlobalStyle.textBlue,
                        ]}>
                        {notificationCount}
                      </Text>
                    }
                    containerStyle={{
                      position: 'absolute',
                      bottom: Imp.Util.getHeight(4),
                      left: Imp.Util.normalize(17),
                    }}
                    badgeStyle={{
                      backgroundColor: Imp.COLOR.EXTRA_COLORS.WHITE,
                    }}
                  />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  height: '100%',
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                  paddingHorizontal: Imp.Util.getHeight(2),
                }}
                onPress={() => {
                 // navigate('ProfileAcade');
                }}>
                <CircleImage
                  size={Imp.Util.getHeight(3.5)}
                  img={profilePic ? {uri: profilePic} : Imp.Image.lady}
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
  /* <Modal
        transparent={true}
        visible={Boolean(userModal)}
        onRequestClose={() => {
          setUserModal(false);
        }}>
        <View
          style={{
            width: '78%',
            marginTop: Util.getHeight(8),
            marginLeft: Util.getHeight(10),
            alignSelf: 'center',
            justifyContent: 'center',
            borderTopRightRadius: 0,
            borderTopLeftRadius: 0,
            borderTopWidth: 0,
            borderBottomRightRadius: 8,
            borderBottomLeftRadius: 8,
            borderWidth: 0.5,
            borderTopColor: '#c6c6c6',
            borderColor: '#c6c6c6',
            alignItems: 'center',
            backgroundColor: 'white',
          }}>
          <View
            style={{
              zIndex: 1000,
              alignItems: 'center',
              backgroundColor: 'white',
              height: Imp.Util.getHeight(50),
              width: '100%',
              borderRadius: 10,
            }}>
            <FlatList
              // scrollEnabled={false}
              data={notificationCount.slice(0, 5)}
              showsVerticalScrollIndicator={false}
              renderItem={({item, index}) => userDesignSlots(item, index)}
              keyExtractor={item => item + Math.random()}
              numColumns={1}
            />
          </View>
        </View>
      </Modal>
     */
}
