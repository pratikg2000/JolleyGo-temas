import {
  StyleSheet,
  Text,
  View,
  I18nManager,
  Image,
  Switch,
  Alert,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';

import React, {useEffect, useRef, useState} from 'react';
import CustomStatusBar from '../component/CustomStatusBar';
import {Imp} from '../BasicImport';
import {Icon, CheckBox} from '@rneui/base';
import {useNavigation} from '@react-navigation/native';
import {ScrollView} from 'react-native-gesture-handler';
import LangComponent from '../component/ListItems/LangComponent';
import {ButtonCustom, SubmitButton} from '../component/Button';
import Util from '../utilities/util';
import {useDispatch, useSelector} from 'react-redux';
import {setLanguage} from '../redux/slices/LangSlice';
import LinearGradient from 'react-native-linear-gradient';
import {LoaderIndicator, NoData} from '../component/loader';
import Nav from '../component/Nav/Nav';
import VideoPlayer from 'react-native-video-controls';
import CustomStatusBarBlack from '../component/CustomStatusBarBlack';
import {addChildListData, removeListItems} from '../redux/slices/ChildCartList';
import {SwipeListView} from 'react-native-swipe-list-view';

const CategoryView = props => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [activeStatus, setActiveStatus] = useState(true);
  const [childList, setChildList] = useState([]);
  const [childSavedList, setChildSavedList] = useState([]);

  const {navigate} = useNavigation();
  const [loader, setLoader] = useState(false);
  const [, forceUpdate] = useState();
  const saveList = useSelector(state => state.childList);
  useEffect(() => {
    setLoader(true);
    Imp.Util.call_get_with_uri_param(
      Imp.Constant.CHILD_ITEMS + props?.route?.params?.id,
      callBack,
    );
  }, []);
  useEffect(() => {
    setChildSavedList(saveList);
    console.log('childSavedList', childSavedList.length);

    forceUpdate(Math.random());
  }, [saveList]);

  function callBack(res) {
    setChildList(res);
    setLoader(false);

    // console.log('childList items', res);
  }

  function findMyItems(id) {
    return childSavedList.some(item => item.ID === id);
  }

  const itemTitles = item => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigate('Details', {id: item.ID});
        }}
        style={{
          backgroundColor: 'rgba(52, 52, 52, 0.8)',
          shadowOffset: {
            width: 3,
            height: 3,
          },
          shadowOpacity: 0.5,
          shadowRadius: 5,
          elevation: 2,
          justifyContent: 'center',
          marginHorizontal: 10,
          marginVertical: 5,
          borderRadius: 20,
          alignContent: 'center',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(52, 52, 52, 0.8)',
        }}>
        <Image
          resizeMode="stretch"
          source={
            item?.post_thumbnail_url
              ? {uri: item?.post_thumbnail_url}
              : Imp.Image.banner
          }
          style={{
            borderWidth: 1,
            width: Util.getWidth(90),
            borderRadius: 20,
            height: Util.getWidth(50),
            flexDirection: 'row',
            alignContent: 'center',
            alignItems: 'center',
          }}></Image>
        <View
          style={[
            {
              borderRadius: 20,

              color: 'white',
              position: 'absolute',
              backgroundColor: 'rgba(52, 52, 52, 0.6)',
              width: '100%',
              height: '100%',
              justifyContent: 'center',
            },
          ]}></View>

        <TouchableOpacity
          onPress={() => {
            dispatch(addChildListData(item));
          }}
          style={{
            position: 'absolute',
            right: 6,
            top: 8,
            backgroundColor: 'grey',
            borderRadius: Util.getWidth(7.5),
            width: Util.getWidth(7.5),
            height: Util.getWidth(7.5),
          }}>
          <Image
            resizeMode="contain"
            source={Imp.Image.clicked}
            style={{
              width: Util.getWidth(7),
              tintColor: findMyItems(item.ID) ? 'white' : '#444655',
              height: Util.getWidth(7),
              flexDirection: 'row',
              alignContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
            }}></Image>
        </TouchableOpacity>
        <View
          style={{
            width: '100%',
            bottom: 0,
            position: 'absolute',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            paddingHorizontal: 10,
            paddingVertical: 10,
          }}>
          <Text
            style={[
              Imp.GlobalStyle.fontSemiBold,
              {
                color: 'white',
                fontSize: 14,

                justifyContent: 'center',
                textAlign: 'left',
              },
            ]}>
            {Util.capitalizeFirstLetter(item.post_title)}
          </Text>
          <Text
            style={[
              Imp.GlobalStyle.fontSemiBold,
              {
                backgroundColor: 'transparent',
                color: '#C8C8C8',
                fontSize: 12,

                justifyContent: 'center',
                textAlign: 'left',
              },
            ]}>
            {Util.capitalizeFirstLetter(item.post_name)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const itemTitlesDelete = item => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigate('Details', {id: item.ID});
        }}
        style={{
          justifyContent: 'center',
          marginHorizontal: 10,
          marginVertical: 5,
          borderRadius: 20,
          alignContent: 'center',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(52, 52, 52, 0.8)',
        }}>
        <Image
          resizeMode="stretch"
          source={
            item?.post_thumbnail_url
              ? {uri: item?.post_thumbnail_url}
              : Imp.Image.banner
          }
          style={{
            width: Util.getWidth(90),
            borderRadius: 20,
            height: Util.getWidth(50),
            flexDirection: 'row',
            alignContent: 'center',
            alignItems: 'center',
          }}
        />
        <View
          style={[
            {
              borderRadius: 20,

              color: 'white',
              position: 'absolute',
              backgroundColor: 'rgba(52, 52, 52, 0.6)',
              width: '100%',
              height: '100%',
              justifyContent: 'center',
            },
          ]}></View>

        <View
          style={{
            width: '100%',
            bottom: 0,
            position: 'absolute',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            paddingHorizontal: 10,
            paddingVertical: 10,
          }}>
          <Text
            style={[
              Imp.GlobalStyle.fontSemiBold,
              {
                color: 'white',
                fontSize: 14,

                justifyContent: 'center',
                textAlign: 'left',
              },
            ]}>
            {Util.capitalizeFirstLetter(item.post_title)}
          </Text>
          <Text
            style={[
              Imp.GlobalStyle.fontSemiBold,
              {
                backgroundColor: 'transparent',
                color: '#C8C8C8',
                fontSize: 12,

                justifyContent: 'center',
                textAlign: 'left',
              },
            ]}>
            {Util.capitalizeFirstLetter(item.post_name)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <CustomStatusBarBlack />
      {loader && <LoaderIndicator />}
      <View
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          backgroundColor: 'black',
          alignSelf: 'center',
        }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            paddingTop: Util.getHeight(2),
            paddingBottom: 10,
            width: '100%',
            paddingLeft: 12,
            flexDirection: 'row',
            backgroundColor: 'black',
            alignItems: 'center',
          }}>
          <Image
            source={Imp.Image.left}
            style={{
              width: 25,
              height: 25,
              backgroundColor: 'transparent',
            }}
          />
          <Text
            style={{
              color: 'white',
              fontSize: 18,
              marginLeft: 5,
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
            {Util.capitalizeFirstLetter(props?.route?.params?.name)}
          </Text>
        </TouchableOpacity>
        <ScrollView
          showsVerticalScrollIndicator={false}
          scrollEnabled={true}
          style={{
            flex: 1,
            width: '100%',
            backgroundColor: 'black',
          }}
          nestedScrollEnabled={true}>
          <ImageBackground
            style={{
              flex: 1,
              justifyContent: 'center',
              marginTop: Util.getHeight(3),
              width: Util.getWidth(90),
              justifyContent: 'center',
              alignSelf: 'center',
            }}>
            <View
              style={{
                flex: 1,
                width: '100%',
                height: 30,
                flexDirection: 'row',
                backgroundColor: 'transparent',
                marginTop: 10,
              }}>
              <TouchableOpacity
                onPress={() => {
                  setActiveStatus(true);
                }}
                style={{
                  width: 60,
                  height: '100%',
                  borderBottomColor: 'red',
                  marginLeft: 10,
                  marginRight: 25,
                  borderBottomWidth: activeStatus ? 2 : 0,
                }}>
                <Text style={{color: 'white', textAlign: 'center'}}>
                  Articles
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setActiveStatus(false);
                }}
                style={{
                  width: 60,
                  height: '100%',
                  borderBottomColor: 'red',
                  borderBottomWidth: !activeStatus ? 2 : 0,
                }}>
                <Text style={{color: 'white', textAlign: 'center'}}>Saved</Text>
              </TouchableOpacity>
            </View>

            {activeStatus ? (
              <View>
                {childList.length > 0 ? (
                  <FlatList
                    scrollEnabled={true}
                    nestedScrollEnabled={true}
                    contentContainerStyle={{
                      flex: 1,
                      marginTop: 10,
                      marginBottom: 20,
                      alignSelf: 'center',
                    }}
                    data={childList}
                    removeClippedSubviews={true} // Unmount components when outside of window
                    updateCellsBatchingPeriod={30} // Increase time between renders
                    onEndReachedThreshold={4}
                    keyExtractor={(item, index) => index.toString()}
                    numColumns={1}
                    renderItem={({item, index}) => <>{itemTitles(item)}</>}
                  />
                ) : (
                  <NoData></NoData>
                )}
              </View>
            ) : (
              <View>
                {childSavedList.length > 0 ? (
                  <SwipeListView
                    scrollEnabled={true}
                    extraData={childSavedList}
                    nestedScrollEnabled={true}
                    contentContainerStyle={{
                      flex: 1,
                      marginTop: 10,
                      marginBottom: 20,
                      alignSelf: 'center',
                    }}
                    data={childSavedList}
                    removeClippedSubviews={true} // Unmount components when outside of window
                    updateCellsBatchingPeriod={30} // Increase time between renders
                    onEndReachedThreshold={4}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({item, index}) => (
                      <>{itemTitlesDelete(item)}</>
                    )}
                    scrollToEnd={{Animatable: true}}
                    // onEndReached={handleEndReached}

                    // ListFooterComponent={() => (
                    //   <View style={{padding: 30}}>
                    //     {isLoading && (
                    //       <View
                    //         style={{
                    //           paddingVertical: 20,
                    //           backgroundColor: 'transparent',
                    //           alignItems: 'center',
                    //         }}>
                    //         <Image
                    //           source={Imp.Image.loader}
                    //           style={{
                    //             height: 50,
                    //             width: 50,
                    //             resizeMode: 'contain',
                    //           }}
                    //         />
                    //       </View>
                    //     )}
                    //   </View>
                    // )}
                    renderHiddenItem={data => (
                      <TouchableOpacity
                        activeOpacity={0.7}
                        style={{
                          flex: 1,
                          height: '100%',
                          justifyContent: 'flex-end',
                          alignContent: 'center',
                          alignItems: 'center',
                          backgroundColor: 'black',
                          width: '100%',
                          flexDirection: 'row',
                        }}
                        onPress={() => {
                          dispatch(removeListItems(data.item.ID));
                        }}>
                        <Image
                          resizeMode="contain"
                          source={Imp.Image.trashIcon}
                          style={{
                            width: 45,
                            alignContent: 'center',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: 45,
                            marginRight: 40,
                            tintColor: 'white',
                          }}
                        />
                      </TouchableOpacity>
                    )}
                    leftOpenValue={75}
                    rightOpenValue={-75}
                  />
                ) : (
                  <NoData></NoData>
                )}
              </View>
            )}
          </ImageBackground>
        </ScrollView>
      </View>
    </>
  );
};

export default CategoryView;

const styles = StyleSheet.create({
  contacttxt: {
    fontSize: 18,
    color: 'black',
    fontFamily: 'OpenSans-Bold',
    marginHorizontal: 20,
  },
  line: {
    borderBottomColor: 'blue',
    borderBottomWidth: 4,
    width: 40,
    marginTop: 4,
    marginLeft: 23,
  },
  picker: {backgroundColor: '#fff', width: '50%'},
  logoStyle: {
    height: Imp.Util.getHeight(5),
    width: Imp.Util.getWidth(10),
  },
});
