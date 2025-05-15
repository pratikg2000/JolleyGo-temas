import React, { useEffect, useState } from "react";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import {
  View,
  Keyboard,
  Image,
  Text,
  TouchableOpacity,
  Linking,
  Platform,
  Alert,
  TouchableNativeFeedback,
  LayoutAnimation,
} from "react-native";
//import {AuthContext} from '../../reducer/context';
import { Imp } from ".././../BasicImport";
import { Icons } from "../../component/Icon/index";
import { useDispatch, useSelector } from "react-redux";
import { useDrawerStatus } from "@react-navigation/drawer";

export function ItemDrawerNew(props) {
  let {
    key,
    id,
    iconName,
    iconType = "material-community",
    color = "#606060",
    iconSize = Imp.Util.normalize(20),
    style,
    onPress,
    label,
    labelStyle,
    outerStyle,
    img,
    right,
    name,
    subMenu,
    subMenuOpen,
  } = props;
  return (
    <>
      <TouchableOpacity
        onPress={onPress}
        style={[
          Imp.GlobalStyle.flexRow,
          Imp.GlobalStyle.alignItemsCenter,
          Imp.GlobalStyle.mv10,
          outerStyle,
        ]}
      >
        <Image
          source={{ uri: img }}
          style={[
            {
              width: Imp.Util.getHeight(3.5),
              height: Imp.Util.getHeight(3),
              marginLeft: Imp.Util.getHeight(2),
            },
            style,
          ]}
        />

        <Text
          numberOfLines={2}
          ellipsizeMode="tail"
          style={[
            Imp.GlobalStyle.fontMedium,
            Imp.GlobalStyle.fontS12,
            Imp.GlobalStyle.fontSemiBold,
            Imp.GlobalStyle.textAlignVerticalCenter,
            labelStyle,
            {
              width: "55%",
              color: color,
              marginLeft: !iconName ? Imp.Util.getHeight(1.8) : "0%",
            },
          ]}
        >
          {label}
        </Text>
      </TouchableOpacity>

      {subMenu && (
        <>
          {console.log("subMenuOpen : ", subMenuOpen.id, id, subMenuOpen.open)}
          {subMenu.map((item) => (
            <>
              <TouchableOpacity
                onPress={onPress}
                style={[
                  Imp.GlobalStyle.flexRow,
                  Imp.GlobalStyle.alignItemsCenter,
                  Imp.GlobalStyle.mv10,
                  outerStyle,
                ]}
              >
                <Image
                  source={Imp.Image.arrow}
                  style={[
                    {
                      width: Imp.Util.getHeight(2),
                      height: Imp.Util.getHeight(2),
                      marginLeft: Imp.Util.getHeight(4.5),
                    },
                    style,
                  ]}
                />

                <Text
                  numberOfLines={2}
                  ellipsizeMode="tail"
                  style={[
                    Imp.GlobalStyle.fontMedium,
                    Imp.GlobalStyle.fontS12,
                    Imp.GlobalStyle.fontSemiBold,
                    Imp.GlobalStyle.textAlignVerticalCenter,
                    labelStyle,
                    {
                      width: "55%",
                      color: color,
                      marginLeft: !iconName ? Imp.Util.getHeight(1.8) : "0%",
                    },
                  ]}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            </>
          ))}
        </>
      )}
    </>
  );
}

export function DrawerContent(props) {
  const interestList = useSelector((state) => state.auth.menuItems);
  const isDrawerOpen = useDrawerStatus() === "open";
  console.log("isOpen : ", isDrawerOpen);
  const [isShowMore, setIsShowMore] = useState(false);
  const interestState = useSelector((state) => state.interestList);
  const dispatch = useDispatch();
  const [menuIndex, setMenuIndex] = useState(-1);
  useEffect(() => {
    //getInterests();
  }, [interestState]);

  function askLogout() {
    Imp.Util.alertModal("Logout", "Are you sure you want to log out?", () => {
      Imp.Util.deleteItem("userDetail");
      Imp.Util.deleteItem("notificationCount");
      Imp.Util.deleteItem("authToken");
      signOut();
    });
  }

  return (
    <>
      <View
        style={[
          Imp.GlobalStyle.flex1,
          { backgroundColor: Imp.COLOR.EXTRA_COLORS.WHITE },
        ]}
      >
        <DrawerContentScrollView showsVerticalScrollIndicator={false}>
          <View
            style={[
              Imp.GlobalStyle.alignItemsCenter,
              Imp.GlobalStyle.flexRow,
              {
                width: "100%",
                height: Imp.Util.getHeight(8),
                marginTop: -Imp.Util.getHeight(0.5),
              },
            ]}
          >
            <View style={{ width: Imp.Util.getWidth(40) }}>
              <TouchableOpacity
                style={{ width: Imp.Util.getWidth(40) }}
                onPress={() => {
                  props.navigation.navigate("Dashboard");
                }}
              ></TouchableOpacity>
            </View>
          </View>

          {/* {interestList?.map((item, index) => {
            return (
              <View activeOpacity={0.8} key={index}>
                <TouchableOpacity
                  onPress={() => {
                    // LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
                    LayoutAnimation.configureNext(
                      LayoutAnimation.create(200, 'easeInEaseOut', 'opacity'),
                    );
                    setMenuIndex(menuIndex === index ? -1 : index);
                  }}
                  style={[
                    [
                      Imp.GlobalStyle.flexColumn,
                      Imp.GlobalStyle.alignSelfStart,
                      Imp.GlobalStyle.mh10,
                      Imp.GlobalStyle.mv10,
                    ],
                    {
                      elevation: 1,
                      shadowColor: '#000',
                      shadowOffset: {width: 0, height: 0.2},
                      shadowOpacity: 0.1,
                      width: '100%',
                      flexDirection: 'row',
                      justifyContent: 'flex-start',
                      alignContent: 'center',
                      paddingVertical: 5,
                      backgroundColor: 'white',
                    },
                  ]}>
                  <Image
                    source={{uri: item.image}}
                    style={[
                      {
                        width: Imp.Util.getHeight(3),
                        height: Imp.Util.getHeight(3),
                        borderRadius: Imp.Util.getHeight(3),
                        marginLeft: Imp.Util.getHeight(0.5),
                        marginRight: Imp.Util.getHeight(0.5),
                        alignSelf: 'center',
                        justifyContent: 'center',
                      },
                    ]}
                  />
                  <Text
                    style={[
                      {
                        alignSelf: 'flex-start',
                        textAlign: 'center',
                        color: 'black',
                        alignSelf: 'center',
                        justifyContent: 'center',
                      },
                    ]}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
                {menuIndex === index && (
                  <>
                    <View
                      style={{
                        borderRadius: 10,
                        paddingLeft: Imp.Util.getWidth(3),
                      }}>
                      {item.sub_pages.map((subMenu, index) => (
                        <TouchableOpacity
                          style={[
                            Imp.GlobalStyle.flexColumn,
                            Imp.GlobalStyle.alignSelfStart,
                            Imp.GlobalStyle.textCenter,
                            Imp.GlobalStyle.pv5,
                            {width: '100%'},
                          ]}
                          onPress={() => {
                            Keyboard.dismiss();
                            // props.navigation.toggleDrawer();
                            props.navigation.navigate('Details', {
                              id: subMenu.object_id,
                            });
                          }}
                          key={index}>
                          <View
                            style={[
                              Imp.GlobalStyle.mh5,
                              {flexDirection: 'row'},
                            ]}>
                            <Image
                              source={Imp.Image.arrow}
                              style={[
                                {
                                  width: Imp.Util.getHeight(1),
                                  height: Imp.Util.getHeight(1),
                                  marginLeft: Imp.Util.getHeight(0.5),
                                  marginRight: Imp.Util.getHeight(0.5),
                                  justifyContent: 'center',
                                  alignSelf: 'center',
                                },
                              ]}
                            />
                            <Text
                              style={[
                                {
                                  alignSelf: 'center',
                                  textAlign: 'center',
                                  color: 'grey',
                                },
                              ]}>
                              {subMenu.title}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </>
                )}
              </View>
            );
          })} */}
        </DrawerContentScrollView>
      </View>
    </>
  );
}
