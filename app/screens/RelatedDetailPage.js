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
  Platform,
  Linking,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import CustomStatusBar from '../component/CustomStatusBar';
import {Imp} from '../BasicImport';
import {Icon, CheckBox} from '@rneui/base';
import {useNavigation, NavigationAction} from '@react-navigation/native';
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
import {FlatList, ScrollView} from 'react-native-gesture-handler';

const RelatedDetailPage = props => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {navigate} = useNavigation();

  const navigationList = useSelector(state => state.nav);
  const flatListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageData, setPageData] = useState({});
  const [pageDetail, setPageDetail] = useState('');
  const [videoView, setVideoView] = useState(false);
  const [relatedList, setRelatedList] = useState([]);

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
    console.log('first', navigationList);
    setLoader(true);
    Imp.Util.call_get_with_uri_param(
      Imp.Constant.PAGE_DATA + props?.route?.params?.id,
      callBack,
    );
  }, []);
  const decodeHTMLEntities = text => {
    const entities = {
      '&#8217;': '’', // Add more entities as needed
      // Add other HTML entities and their corresponding characters here
    };
    return text?.replace(/&#?\w+;/g, match => entities[match] || match);
  };
  function callBack(res) {
    //setChildList(res);
    setLoader(false);
    setPageData(res.data);
    console.log('childList Pre items', res.data);
    setRelatedList(res?.data?.getListOfPagesByTag);
    const regex = /(<([^>]+)>)/gi;
    const result = res.data.post_content.replace(regex, '');
    //console.log('childList items', result);
    setPageDetail(result);
  }
  function itemTitles(item, index) {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            //this.props.navigation.push('User', {userId: 'paramValue'});

            navigation.push('RelatedDetailPage', {id: item.ID});
          }}
          style={{
            marginTop: Util.getHeight(1),
            flexDirection: 'row',
          }}>
          <Image source={Imp.Image.arrow} />

          <Text
            style={{
              color: 'white',
              fontSize: 13,
              marginLeft: 5,
            }}>
            {Util.decodeHTMLEntities(item.title)}
          </Text>
        </TouchableOpacity>
      </>
    );
  }
  function itemNav(item, index) {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            if (item.link) {
              Linking.openURL(item.link);
            } else {
              Util.toastMessage('No data found for this category');
            }
          }}
          style={{
            width: Util.getWidth(28),
            justifyContent: 'center',
            marginHorizontal: 10,
            marginVertical: 5,
            paddingBottom: Platform.OS === 'android' ? 0 : Util.getHeight(2),
            backgroundColor: item?.isActive ? 'grey' : '#142569',
            alignContent: 'center',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Image
            source={{uri: item.image}}
            key={index}
            style={{
              width: Util.getHeight(2.8),
              height: Util.getHeight(2.8),
              tintColor: 'white',
              flexDirection: 'row',
              alignContent: 'center',
              alignItems: 'center',
            }}
          />
          <Text
            numberOfLines={2}
            style={[
              Imp.GlobalStyle.fontBold,
              {
                color: 'white',
                fontSize: 9,
                marginTop: 4,
                width: '100%',
                justifyContent: 'center',
                textAlign: 'center',
              },
            ]}>
            {item?.title?.replace('&#038;', '&')}
          </Text>
        </TouchableOpacity>
      </>
    );
  }
  return (
    <>
      <StatusBar
        translucent
        backgroundColor={videoView ? 'rgba(52, 52, 52, 0.9)' : 'transparent'}
        barStyle={'light-content'}
      />
      {loader && <LoaderIndicator />}

      <ScrollView
        style={{flex: 1, backgroundColor: 'black'}}
        scrollEnabled={true}
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}>
        <View
          style={{
            flex: 1,
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            backgroundColor: 'black',
            alignSelf: 'center',
          }}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'black',
              width: Util.getWidth(100),
            }}>
            <ImageBackground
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
                  top:
                    Platform.OS === 'android'
                      ? Util.getHeight(4)
                      : Util.getHeight(6),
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

              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={{
                  flx: 1,
                  width: '100%',
                  position: 'absolute',
                  alignSelf: 'center',
                  paddingHorizontal: 15,

                  top:
                    Platform.OS === 'android'
                      ? Util.getHeight(18)
                      : Util.getHeight(18),
                }}>
                <Text
                  style={[
                    {
                      alignSelf: 'center',
                      color: 'white',
                      fontSize: Util.normalize(22),
                      textAlign: 'center',
                    },
                    Imp.GlobalStyle.fontBold,
                  ]}>
                  {Util.decodeHTMLEntities(pageData.post_title)}
                  {/* {pageData.post_title} */}
                </Text>
              </TouchableOpacity>
              {pageData.post_type !== 'post' &&
                pageData.post_type !== undefined && (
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
                      <FastImage
                        resizeMode="contain"
                        source={Imp.Image.left_arrow}
                        style={{
                          width: Util.getWidth(5),
                          height: Util.getWidth(5),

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
                      <FastImage
                        resizeMode="contain"
                        source={Imp.Image.right_arrow}
                        style={{
                          width: Util.getWidth(5),
                          height: Util.getWidth(5),
                          flexDirection: 'row',
                          alignContent: 'center',
                          alignItems: 'center',
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                )}
            </ImageBackground>

            <View
              style={{
                backgroundColor: 'black',
                flexDirection: 'column',
                paddingHorizontal: 20,
                marginTop: Util.getHeight(-2),
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                paddingBottom: Util.getHeight(5),
              }}>
              <Text
                style={{
                  marginTop: Util.getHeight(2),
                  color: 'white',
                  fontSize: 13,
                }}>
                {pageDetail}
              </Text>

              {pageData.post_type !== 'post' && relatedList.length > 0 && (
                <>
                  <View style={{}}>
                    <Text
                      style={[
                        {
                          marginTop: Util.getHeight(2),
                          marginBottom: Util.getHeight(1.5),

                          color: 'red',
                          fontSize: 14,
                        },
                        Imp.GlobalStyle.fontBold,
                      ]}>
                      Related :
                    </Text>
                    <FlatList
                      scrollEnabled={false}
                      nestedScrollEnabled={false}
                      contentContainerStyle={{}}
                      data={relatedList}
                      extraData={relatedList}
                      keyExtractor={(item, index) => index.toString()}
                      renderItem={({item, index}) => <>{itemTitles(item)}</>}
                    />
                  </View>
                </>
              )}
            </View>
          </View>
          {pageData?.post_video_url && (
            <View
              style={{
                width: Util.getWidth(92),
                height: Util.getHeight(28),
                borderRadius: 20,
                marginHorizontal: 10,
                marginBottom: 20,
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
              <View
                style={[
                  {
                    borderRadius: 20,

                    color: 'white',
                    position: 'absolute',
                    backgroundColor: 'rgba(52, 52, 52, 0.7)',
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                  },
                ]}></View>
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
        </View>
      </ScrollView>
      <View
        style={{
          height:
            Platform.OS === 'android' ? Util.getHeight(8) : Util.getHeight(9),
          backgroundColor: '#142569',
          flexDirection: 'row',
        }}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          scrollEnabled={true}
          nestedScrollEnabled={true}
          contentContainerStyle={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            flexGrow: 1,
            backgroundColor: '#142569',
          }}
          data={navigationList?.navBottom}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => <>{itemNav(item, index)}</>}
        />
      </View>
      {videoView && (
        <>
          <Modal
            style={{
              flex: 1,
              backgroundColor: 'rgba(52, 52, 52, 0.9)',
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
            }}
            transparent={true}>
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(52, 52, 52, 0.9)',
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
                    {color: '#fff', marginTop: Util.getHeight(5)},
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

export default RelatedDetailPage;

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
