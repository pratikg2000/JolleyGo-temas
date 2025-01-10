import {
  StyleSheet,
  Text,
  View,
  I18nManager,
  Image,
  Switch,
  Alert,
  ImageBackground,
  StatusBar,
  Modal,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import CustomStatusBar from '../component/CustomStatusBar';
import {Imp} from '../BasicImport';
import {Icon, CheckBox} from '@rneui/base';
import {useNavigation} from '@react-navigation/native';
import {FlatList, ScrollView} from 'react-native-gesture-handler';
import LangComponent from '../component/ListItems/LangComponent';
import {ButtonCustom, SubmitButton} from '../component/Button';
import Util from '../utilities/util';
import {useDispatch, useSelector} from 'react-redux';
import {setLanguage} from '../redux/slices/LangSlice';
import LinearGradient from 'react-native-linear-gradient';
import {LoaderIndicator} from '../component/loader';
import Nav from '../component/Nav/Nav';
import VideoPlayer from 'react-native-video-controls';
import FastImage from 'react-native-fast-image';
import WebView from 'react-native-webview';

const Details = props => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selector = useSelector(state => state.lang);
  const flatListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageData, setPageData] = useState({});
  const [pageDetail, setPageDetail] = useState();
  const [videoView, setVideoView] = useState(false);

  const [loader, setLoader] = useState(false);

  const [, forceUpdate] = useState();

  const moveTonext = active => {
    setLoader(true);
    pageData.nextPostID
      ? Imp.Util.call_get_with_uri_param(
          Imp.Constant.PAGE_DATA + pageData.nextPostID,
          callBack,
        )
      : Imp.Util.call_get_with_uri_param(
          Imp.Constant.PAGE_DATA + props?.route?.params?.id,
          callBack,
        );
  };
  const moveToBack = active => {
    setLoader(true);
    pageData.prevPostID
      ? Imp.Util.call_get_with_uri_param(
          Imp.Constant.PAGE_DATA + pageData.prevPostID,
          callBack,
        )
      : Imp.Util.call_get_with_uri_param(
          Imp.Constant.PAGE_DATA + props?.route?.params?.id,
          callBack,
        );
  };

  useEffect(() => {
    setLoader(true);
    Imp.Util.call_get_with_uri_param(
      Imp.Constant.PAGE_DATA + props?.route?.params?.id,
      callBack,
    );
  }, []);

  function callBack(res) {
    //setChildList(res);
    setLoader(false);
    setPageData(res.data);
    console.log('childList Pre items', res.data);

    const regex = /(<([^>]+)>)/gi;
    const result = res.data.post_content.replace(regex, '');
    console.log('childList items', result);
    setPageDetail(result);
  }

  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={'light-content'}
      />
      {loader && <LoaderIndicator />}

      <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
        <View
          style={{
            flex: 1,
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            backgroundColor: 'black',
            alignSelf: 'center',
            paddingBottom: Util.getHeight(20),
          }}>
          <ImageBackground
            style={{
              flex: 1,
              justifyContent: 'center',

              width: Util.getWidth(100),
              justifyContent: 'center',
              alignSelf: 'center',
              paddingBottom: Util.getHeight(20),
            }}>
            <View
              style={{
                flex: 1,
                backgroundColor: '#0f0f0f',
                height: Util.getHeight(120),
                width: Util.getWidth(100),
              }}>
              <FastImage
                resizeMode="stretch"
                source={
                  pageData?.post_thumbnail_url
                    ? {uri: pageData?.post_thumbnail_url}
                    : Imp.Image.banner
                }
                style={{
                  borderWidth: 1,
                  width: Util.getWidth(100),
                  height: Util.getHeight(40),

                  flexDirection: 'row',
                }}>
                <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  style={{
                    flx: 1,
                    width: '100%',
                    position: 'absolute',
                    top: Util.getHeight(4),
                    left: 10,
                    flexDirection: 'row',
                  }}>
                  <Image
                    source={Imp.Image.left}
                    style={{
                      width: 30,
                      height: 30,
                      backgroundColor: 'transparent',
                    }}
                  />
                </TouchableOpacity>
                <View
                  style={{
                    flex: 1,
                    alignSelf: 'flex-end',
                    justifyContent: 'space-between',
                    marginHorizontal: 20,
                    marginVertical: 20,
                    paddingBottom: 15,
                    flexDirection: 'row',
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      moveToBack();
                    }}>
                    <Image
                      resizeMode="contain"
                      source={Imp.Image.left_arrow}
                      style={{
                        borderWidth: 1,
                        width: Util.getWidth(5),
                        height: Util.getWidth(4),

                        flexDirection: 'row',
                        alignContent: 'center',
                        alignItems: 'center',
                      }}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      moveTonext();
                    }}>
                    <Image
                      resizeMode="contain"
                      source={Imp.Image.right_arrow}
                      style={{
                        borderWidth: 1,
                        width: Util.getWidth(5),
                        height: Util.getWidth(4),
                        flexDirection: 'row',
                        alignContent: 'center',
                        alignItems: 'center',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              </FastImage>

              <View
                style={{
                  flex: 1,
                  backgroundColor: 'black',
                  flexDirection: 'column',
                  paddingHorizontal: 20,
                  marginTop: Util.getHeight(-2),
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                }}>
                <Text
                  style={[
                    {
                      marginTop: Util.getHeight(5),
                      color: 'white',
                      fontSize: 14,
                    },
                    Imp.GlobalStyle.fontBold,
                  ]}>
                  {pageData.post_title}
                </Text>
                {pageData?.page_url && (
                  <View
                    style={{
                      width: Util.getWidth(92),
                      height: Util.getHeight(28),
                      borderRadius: 20,
                      marginTop: Util.getHeight(2),
                      alignContent: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(52, 52, 52, 0.5)',
                    }}>
                    <FastImage
                      resizeMode="stretch"
                      source={
                        pageData?.post_thumbnail_url
                          ? {uri: pageData?.post_thumbnail_url}
                          : Imp.Image.banner
                      }
                      style={{
                        borderWidth: 1,
                        width: Util.getWidth(92),
                        height: Util.getHeight(28),
                        alignSelf: 'center',
                        borderRadius: 20,
                        justifyContent: 'center',
                      }}
                    />

                    <TouchableOpacity
                      style={{
                        position: 'absolute',
                        top: Util.getHeight(10),
                        alignSelf: 'center',
                        width: Util.getWidth(5),
                        height: Util.getWidth(4),
                      }}
                      onPress={() => {
                        setVideoView(true);
                      }}>
                      <Image
                        resizeMode="contain"
                        source={Imp.Image.play_ic}
                        style={{
                          tintColor: 'white',
                          borderWidth: 1,
                          width: Util.getWidth(15),
                          height: Util.getWidth(15),
                          alignContent: 'center',
                          alignItems: 'center',
                          alignSelf: 'center',
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                )}

                <Text
                  style={{
                    marginTop: Util.getHeight(5),
                    color: 'white',
                    fontSize: 13,
                  }}>
                  {pageDetail}
                </Text>
              </View>
            </View>
          </ImageBackground>
        </View>
      </ScrollView>

      {videoView && (
        <>
          <Modal
            style={{
              flex: 1,
              backgroundColor: 'rgba(52, 52, 52, 2)',
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
            }}
            transparent={true}>
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(52, 52, 52, 0.8)',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                onPress={() => {
                  setVideoView(false);
                  console.log('first');
                }}
                style={{
                  paddingRight: 20,
                  paddingTop: 20,
                  position: 'absolute',
                  right: 10,
                  top: 10,
                  elevation: 1,
                  zIndex: 1,
                }}>
                <Text
                  style={[
                    Imp.GlobalStyle.fontS20,
                    Imp.GlobalStyle.fontSemiBold,
                    {color: '#fff'},
                  ]}>
                  ✕ {/* &#x2715; This is Hex code for this icon */}
                </Text>
              </TouchableOpacity>
              <WebView
                contentMode="mobile"
                source={{
                  uri: pageData.page_url,
                }}
                style={{
                  backgroundColor: 'rgba(52, 52, 52, 0.5)',
                  borderRadius: 20,
                  width: Util.getWidth(150),
                  height: Util.getHeight(30),
                  marginTop: Util.getHeight(30),
                }}
              />
            </View>
          </Modal>
        </>
      )}
    </>
  );
};

export default Details;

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
