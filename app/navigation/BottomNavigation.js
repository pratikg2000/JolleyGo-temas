import 'react-native-gesture-handler';
import React, {useEffect} from 'react';
import {View, Text, Image, TouchableOpacity, Platform} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Icons} from '../component/Icon/index';
import {Imp} from '../BasicImport';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Stacks
import {
  HomeStackScreen,
} from './DrawerScreen';
// import {ShowBottomModal} from '../components/ShowModal/ShowBottomModal';
// import {alertData, getProfileStatus} from '../screens/auth/Dashboard';
import {useDispatch, useSelector} from 'react-redux';
// import HomeSearch from '../screens/auth/HomeSearch';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Util from '../utilities/util';
// import CommonCreateEvent from '../screens/auth/CommonCreateEvent';

const Tab = createBottomTabNavigator();

export const BottomNavigation = props => {
  const {navigation} = props;
  const [activeTab, setActiveTab] = React.useState();
  const [showModal, setShowModal] = React.useState(false);
  // const userData = useSelector(state => state.userDetails);
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const userCheck = useSelector(state => state.auth.userCheck);

  const getProfileStatus = () => {
    const callback = res => {
      if (res?.incompletePercentage > 0) {
        // setShowModal({
        //   percent: res?.incompletePercentage,
        //   profile_photo_url: userData?.profile_photo_url,
        // });
      }
    };
    let collection = `?user_id=${userData.id}`;
    Imp.Util.call_get_with_uri_param(
      Imp.Constant.INCOMPLETEPROFILE + collection,
      callback,
    );
  };

  return (
    <>
      <Tab.Navigator
        initialRouteName="HomeStack"
        backBehavior="none"
        detachInactiveScreens={true}
        screenOptions={{
          showLabel: false,
          labelPosition: 'below-icon',
          adaptive: true,
          allowFontScaling: true,
          keyboardHidesTabBar: false,

          tabBarStyle: {
            height:
              Platform.OS === 'android'
                ? Util.getHeight(6.6)
                : Util.getHeight(10),
            alignItems: 'center',
            alignSelf: 'center',
            alignContent: 'center',
            justifyContent: 'center',
          },
        }}>
        <Tab.Screen
          name="YOUTUBE"
          component={HomeStackScreen}
          listeners={{
            tabPress: e => {
              e.preventDefault();
              setActiveTab('YOUTUBE');
              userCheck ? props.navigation.navigate('Profile') : null;
            },
          }}
          options={{
            headerShown: false,
            tabBarItemStyle: {
              backgroundColor:
                activeTab === 'YOUTUBE'
                  ? '#142569'
                  : Imp.COLOR.EXTRA_COLORS.TAB_COLOR,
            },

            tabBarLabel: () => (
              <Text
                ellipsizeMode="tail"
                onPress={() => {
                  //  setActiveTab('Home');
                  userCheck ? props.navigation.navigate('Profile') : null;
                }}
                style={[
                  Imp.GlobalStyle.fontSemiBold,

                  {
                    color: '#51B8FA',
                    fontWeight: '600',
                    fontSize: Imp.Util.normalize(10),
                    paddingBottom: Imp.Util.getHeight(0.7),
                  },
                ]}>
                YOUTUBE
              </Text>
            ),
            tabBarIcon: ({size}) => (
              <Image
                resizeMode="contain"
                style={{
                  height: Util.getHeight(2.5),
                  width: Util.getHeight(2.5),
                  marginTop: Util.getHeight(0.6),
                }}
                source={Imp.Image.yt}
              />
            ),
          }}
        />
        <Tab.Screen
          name="PODCAST"
          component={HomeStackScreen}
          listeners={{
            tabPress: e => {
              e.preventDefault();
              setActiveTab('PODCAST');
              userCheck ? props.navigation.navigate('CallLogs') : null;

              //  props.navigation.navigate('CallLogs');
            },
          }}
          options={{
            headerShown: false,

            tabBarBadgeStyle: {
              backgroundColor: 'black',
            },
            tabBarItemStyle: {
              backgroundColor:
                activeTab === 'PODCAST'
                  ? '#142569'
                  : Imp.COLOR.EXTRA_COLORS.TAB_COLOR,
            },
            tabBarLabel: () => (
              <>
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={[
                    Imp.GlobalStyle.fontSemiBold,

                    {
                      fontWeight: '600',
                      paddingBottom: Imp.Util.getHeight(0.7),
                      color: '#51B8FA',
                      fontSize: Imp.Util.normalize(10),
                    },
                  ]}
                  onPress={() => {
                    userCheck
                      ? props.navigation.navigate('AnimalManagementRecords')
                      : null;
                  }}>
                  PODCAST
                </Text>
              </>
            ),
            tabBarIcon: ({size}) => (
              <Image
                resizeMode="contain"
                style={{
                  height: Util.getHeight(3),
                  width: Util.getHeight(3),
                  marginTop: Util.getHeight(0.6),
                }}
                source={Imp.Image.pd}
              />
            ),
          }}
        />

        <Tab.Screen
          name="INTERROGATION"
          component={HomeStackScreen}
          listeners={{
            tabPress: e => {
              e.preventDefault();
              setActiveTab('INTERROGATION');
              userCheck
                ? props.navigation.navigate('AnimalManagementRecords')
                : null;
            },
          }}
          options={{
            headerShown: false,
            tabBarItemStyle: {
              backgroundColor:
                activeTab === 'INTERROGATION'
                  ? '#142569'
                  : Imp.COLOR.EXTRA_COLORS.TAB_COLOR,
            },
            tabBarLabel: () => (
              <>
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={[
                    Imp.GlobalStyle.fontSemiBold,

                    {
                      fontWeight: '600',
                      paddingBottom: Imp.Util.getHeight(0.7),
                      color: '#51B8FA',
                      fontSize: Imp.Util.normalize(10),
                    },
                  ]}
                  onPress={() => {
                    userCheck
                      ? props.navigation.navigate('AnimalManagementRecords')
                      : null;
                  }}>
                  INTERROGATION
                </Text>
              </>
            ),
            tabBarIcon: ({focused, size}) => (
              <Image
                resizeMode="contain"
                style={{
                  backgroundColor: 'transparent',
                  height: Util.getHeight(3),
                  width: Util.getHeight(3),
                  marginTop: Util.getHeight(0.6),
                }}
                source={Imp.Image.intero}
              />
            ),
          }}
        />
      </Tab.Navigator>
      {/* <ShowBottomModal
        showModal={Boolean(showModal)}
        closeModal={() => {
          setShowModal(false);
        }}
        modal={alertData(
          showModal,
          setShowModal,
          (navigate = navigation.navigate),
        )}
      /> */}
    </>
  );
};

function MyTabBar({state, descriptors, navigation}) {
  const focusedOptions = descriptors[state.routes[state.index].key].options;

  if (focusedOptions.tabBarVisible === false) {
    return null;
  }

  return (
    <View>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
          alert('Home');
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{
              flex: 1,
              height: 50,
              backgroundColor: isFocused ? '#000' : '#fff',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{color: isFocused ? '#673ab7' : '#222'}}>{label}</Text>
            <Icons
              type="antdesign"
              name={isFocused ? 'forward' : 'banckward'}
              color={!isFocused ? '#000' : '#fff'}
              size={50}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
