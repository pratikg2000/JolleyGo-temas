import {
  StyleSheet,
  Text,
  View,
  I18nManager,
  Image,
  Switch,
  Alert,
  ImageBackground,
  TextInput,
  FlatList,
  ScrollView,
  RefreshControl,
  Modal,
  TouchableOpacity,
  StatusBar,
  Linking,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import CustomStatusBar from '../component/CustomStatusBar';
import {Imp} from '../BasicImport';
import {Icon, CheckBox} from '@rneui/base';
import {useNavigation} from '@react-navigation/native';

import LangComponent from '../component/ListItems/LangComponent';
import {ButtonCustom, SubmitButton} from '../component/Button';
import Util from '../utilities/util';
import {useDispatch, useSelector} from 'react-redux';
import {setLanguage} from '../redux/slices/LangSlice';
import LinearGradient from 'react-native-linear-gradient';
import {LoaderIndicator, NoData, SearchNoData} from '../component/loader';
import Nav from '../component/Nav/Nav';
import VideoPlayer from 'react-native-video-controls';
import WebView from 'react-native-webview';

const Search = props => {
  var n = '';
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selector = useSelector(state => state.lang);
  const [searchData, setSearchData] = useState([]);
  const [, forceUpdate] = useState();
  const [loader, setLoader] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    isReload: false,
    search: '',
  });
  const [totalCount, setTotalCount] = useState(0);
  const [searchTimer, setSearchTimer] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [videoView, setVideoView] = useState(false);
  const [contentView, setContentView] = useState(false);

  const [videoUrl, setVideoUrl] = useState('');
  const [contentUrl, setContentUrl] = useState('');

  const navigationList = useSelector(state => state.nav);

  React.useEffect(() => {
    searchText();
  }, [pagination]);

  const searchText = search => {
    if (pagination.search.length >= 1) {
      if (searchTimer) {
        clearTimeout(searchTimer);
      }
      setSearchTimer(
        setTimeout(() => {
          pagination.page > 1 ? setisLoading(true) : setisLoading(false);
          pagination.page > 1 ? null : setLoader(true);

          let collection =
            `?search=${pagination.search}` + `&page=${pagination.page}`;
          Imp.Util.call_get_with_uri_param(
            Imp.Constant.SEARCH + collection,
            callback,
          );
          //getAnimalDataSearchLocation(res, 'search');
        }, 1000),
      );
    } else {
      clearTimeout(searchTimer);
      setSearchData([]);
    }
    //setPlaceHolder(res);
  };

  const callback = (res, status) => {
    setLoader(false);
    setisLoading(false);
    if (status) {
      setTotalCount(res.pagination.total_records);
      //setSearchData([]);
      //let data = res.data || [];
      searchData.push(...res.data);
      setSearchData(searchData);

      //setSearchData(data);
      // setreportData(res.data.data);
      forceUpdate(Math.random());
    } else {
      Util.toastMessage(res);
    }
  };

  const handleEndReached = () => {
    console.log('Reached');
    console.log(totalCount, searchData.length);
    if (totalCount > searchData.length && !isLoading) {
      setPagination({...pagination, page: pagination.page + 1});
    }
  };

  const onRefresh = () => {
    console.log('On refresh');
    searchText();
    setRefreshing(true);
  };

  const itemTitles = item => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('Details', {id: item.ID});

          //console.log(item);
          // if (item.post_video_url) {
          //   setVideoUrl(item.page_url);
          //   setVideoView(true);
          // } else {
          //   setContentUrl(item.page_url);
          //   setContentView(true);
          // }
        }}
        style={{
          flex: 1,
          marginTop: 15,
          width: '100%',
          borderRadius: 10,
          height: Util.getHeight(10),
          backgroundColor: '#181818',
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <View
          style={{
            width: '20%',
            justifyContent: 'center',
            paddingHorizontal: 10,
          }}>
          <Image
            source={
              item?.post_thumbnail_url
                ? {uri: item?.post_thumbnail_url}
                : Imp.Image.leo
            }
            style={{
              width: 45,
              height: 45,
              borderRadius: 10,
              justifyContent: 'center',
            }}
          />
        </View>
        <View style={{width: '65%', justifyContent: 'flex-start'}}>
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
            {Util.decodeHTMLEntities(
              Util.capitalizeFirstLetter(item.post_title),
            )}
          </Text>
          {item?.categories && (
            <>
              <Text
                style={[
                  Imp.GlobalStyle.fontSemiBold,
                  {
                    backgroundColor: 'transparent',
                    color: '#C8C8C8',
                    fontSize: 11,

                    justifyContent: 'center',
                    textAlign: 'left',
                  },
                ]}>
                {Util.capitalizeFirstLetter(item?.categories)}
              </Text>
            </>
          )}
        </View>
        <View style={{width: '15%'}}>
          <Image
            source={Imp.Image.play}
            style={{
              width: 30,
              height: 30,
              backgroundColor: 'transparent',
            }}
          />
        </View>
      </TouchableOpacity>
    );
  };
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
      <CustomStatusBar />
      {loader && <LoaderIndicator />}

      <View
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          backgroundColor: '#0f0f0f',
          alignSelf: 'center',
        }}>
        <View
          style={{
            height: Util.getHeight(7),
            backgroundColor: '#1B38A5',
          }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              flx: 1,
              paddingTop: 25,
              paddingBottom: 10,
              width: '100%',
              paddingLeft: 18,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <Image
              source={Imp.Image.left_arrow}
              style={{
                width: 20,
                height: 20,
                backgroundColor: 'transparent',
              }}
            />
          </TouchableOpacity>
        </View>
        <Image
          source={Imp.Image.leo}
          style={{
            height: Util.getHeight(8.2),
            width: Util.getHeight(8.2),
            bottom: 0,
            alignSelf: 'center',
            marginTop: Util.getHeight(-4),
            backgroundColor: 'transparent',
          }}
        />
        <View
          scrollEnabled={false}
          style={{
            flex: 1,
            width: '100%',

            backgroundColor: '#0f0f0f',
          }}
          nestedScrollEnabled={false}>
          <ImageBackground
            style={{
              flex: 1,
              width: Util.getWidth(95),
              justifyContent: 'center',
              alignSelf: 'center',
            }}>
            <View
              style={{
                flex: 1,
                width: Util.getWidth(95),
                marginTop: 20,
                backgroundColor: '#0f0f0f',
                borderRadius: 10,
                paddingHorizontal: 12,
                paddingVertical: 10,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  height: Util.getHeight(6),
                  alignItems: 'center',
                }}>
                <Image
                  source={Imp.Image.search}
                  style={{width: 35, height: 35}}
                />

                <TextInput
                  value={pagination.search}
                  onChangeText={val => {
                    setSearchData([]);
                    setPagination({...pagination, search: val, page: 1});
                    searchText(val);
                  }}
                  placeholder="Search for categories, topic, etc"
                  placeholderTextColor="white"
                  style={{
                    borderBottomColor: '#707070',
                    borderBottomWidth: 1,
                    width: '80%',
                    height: '100%',
                    marginLeft: 15,
                    fontSize: 18,
                    color: 'white',
                  }}
                />
                {pagination.search && (
                  <TouchableOpacity
                    onPress={() => {
                      setPagination({
                        ...pagination,
                        search: '',
                        page: 1,
                      });
                    }}>
                    <Text
                      style={[
                        Imp.GlobalStyle.fontS14,
                        Imp.GlobalStyle.fontSemiBold,
                        {color: '#fff'},
                      ]}>
                      ✕ {/* &#x2715; This is Hex code for this icon */}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
              <Text
                style={{
                  marginTop: Util.getHeight(2),
                  color: 'white',
                  textAlign: 'center',
                  fontSize: 20,
                }}>
                SEARCHES
              </Text>

              <View style={{flex: 1}}>
                {searchData.length > 0 ? (
                  <FlatList
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={true}
                    nestedScrollEnabled={true}
                    style={{
                      flex: 1,
                      height: Util.getHeight(70),
                    }}
                    contentContainerStyle={{
                      borderRadius: 20,
                      paddingBottom: Util.getHeight(15),
                    }}
                    onEndReachedThreshold={0.4}
                    scrollToEnd={{Animatable: true}}
                    onEndReached={handleEndReached}
                    data={searchData}
                    extraData={searchData}
                    // refreshControl={
                    //   <RefreshControl
                    //     refreshing={refreshing}
                    //     onRefresh={onRefresh}
                    //   />
                    // }
                    removeClippedSubviews={true} // Unmount components when outside of window
                    updateCellsBatchingPeriod={30} // Increase time between renders
                    keyExtractor={(item, index) => index.toString()}
                    numColumns={1}
                    renderItem={({item, index}) => <>{itemTitles(item)}</>}
                    ListFooterComponent={() => (
                      <View style={{padding: 30}}>
                        {isLoading && (
                          <View
                            style={{
                              paddingVertical: 20,
                              backgroundColor: 'transparent',
                              alignItems: 'center',
                            }}>
                            <Image
                              source={Imp.Image.spinner}
                              style={{
                                height: 30,
                                width: 30,
                                resizeMode: 'contain',
                              }}
                            />
                          </View>
                        )}
                      </View>
                    )}
                  />
                ) : (
                  <SearchNoData></SearchNoData>
                )}
              </View>
            </View>
          </ImageBackground>
        </View>
      </View>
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
              backgroundColor: 'rgba(52, 52, 52, 2)',
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
            }}
            transparent={true}>
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(52, 52, 52, 0.95)',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                onPress={() => {
                  setVideoView(false);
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
                  uri: videoUrl,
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
      {contentView && (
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
                backgroundColor: 'rgba(52, 52, 52, 0.95)',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                onPress={() => {
                  console.log('first');
                  setContentView(false);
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
                  uri: contentUrl,
                }}
                style={{
                  backgroundColor: 'rgba(52, 52, 52, 0.5)',
                  borderRadius: 20,
                }}
              />
            </View>
          </Modal>
        </>
      )}
    </>
  );
};

export default Search;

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
