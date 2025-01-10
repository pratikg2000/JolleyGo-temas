import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Linking,
  TextInput,
  Platform,
  RefreshControl,
  ScrollView,
} from 'react-native';

import React, {useState, useEffect} from 'react';
import CustomStatusBar from '../component/CustomStatusBar';
import {Imp} from '../BasicImport';
import {Style} from './Style';
import {BannerSlider} from '../component/Banner/Banner';
import Search from '../component/Search/Search';
import {LoaderIndicator, NoData} from '../component/loader';
// import PostFilter from '../component/PostFilter/PostFilter';
// import ListCard from '../component/Testimonial/ListCard';
// import Tips from '../component/Testimonial/Tips';
import Util from '../utilities/util';
import {useDispatch, useSelector} from 'react-redux';
import Toast from 'react-native-simple-toast';
import {useNavigation} from '@react-navigation/native';
import Nav from '../component/Nav/Nav';

import {Image} from 'react-native';
import {BlurView} from '@react-native-community/blur';

import {FlatList} from 'react-native-gesture-handler';
import {addBottomNavList} from '../redux/slices/bottomNav';
import {addMenuItems} from '../redux/slices/authSlice';
const Dashboard = props => {
  const [loader, setLoader] = useState(false);
  const [sliderData, setSliderData] = useState([]);
  const [parentItems, setParentitems] = useState([]);
  const [footeritems, setFooterItems] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  const dispatch = useDispatch();

  const {navigate} = useNavigation();
  //Pagination
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    isReload: false,
  });
  const [filter, setFilter] = useState({
    animal_type_id: '',
    breedId: '',
    breedName: '',
    priceType: '',
    priceHeading: '',
    showFilter: false,
    lat: '',
    long: '',
    filterType: 'latest',
    animalName: '',
    breedName: '',
  });
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    async function getToken() {
      // You can await here
      const collection = {};
      collection.device_token = await Imp.Util.getFcmTokens();
      Imp.Util.call_Post_by_URI(
        Imp.Constant.POST_TOKEN,
        collection,
        (res, status) => {
          console.log('Response', status, res);
        },
      );
    }
    getToken();
  }, []);

  useEffect(() => {
    // Orientation.lockToPortrait();
  });

  // useEffect(() => {
  //   const unsubscribe = props.navigation.addListener('focus', () => {});

  //   return unsubscribe;
  // }, [props.navigation]);

  useEffect(() => {
    setLoader(true);
    // let collection = `?by_latest=${true}` + `&per_page=${100}`;
    Imp.Util.call_get_with_uri_param(Imp.Constant.MENU_ITEMS, callbackMenu);

    Imp.Util.call_get_with_uri_param(Imp.Constant.FOOTER_ITEMS, callbackFooter);
  }, []);

  function callback(res) {
    setParentitems(res);
    setLoader(false);

    Imp.Util.call_get_with_uri_param(Imp.Constant.SLIDER_ITEMS, callBackSlider);
    //console.log('Parent items', parentItems);
  }

  function callbackMenu(res) {
    // console.log('Menu Items', res);
    dispatch(addMenuItems(res.data));
  }
  function callBackSlider(res) {
    setSliderData(res.data);
    // console.log('SliderData', sliderData);
  }

  function callbackFooter(res) {
    let newArr = res.data.map(i => ({...i, isActive: false}));
    // setParentitems(newArr);
    dispatch(addBottomNavList(newArr));
    setFooterItems(newArr);
    Imp.Util.call_get_with_uri_param(Imp.Constant.GET_DASHBOARD, callback);
    // console.log('Footer : ', newArr);
  }

  async function getCurrentLocation() {
    // You can await here
    await Util.getLatLong(locationCallback);
  }

  const locationCallback = (address, latitude, longitude) => {
    setPlaceHolder(address);
    getAnimalDataLatLong(latitude, longitude);
  };

  const handleEndReached = () => {
    console.log('Reached');
   // console.log(totalCount, animalData?.animals?.length);
    // if (totalCount > animalData?.animals?.length && !FilterLoding) {
    //   setcurFilter({...curFilter, page: curFilter.page + 1});
    // }
  };

  function itemTitles(item, index) {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            navigate('DetailChildList', {id: item.ID, name: item.post_title});
          }}
          style={{
            justifyContent: 'center',
            marginHorizontal: 5,
            marginVertical: 5,
            borderRadius: 10,
            alignContent: 'center',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Image
            resizeMode="stretch"
            source={
              item?.post_thumbnail_url
                ? {uri: item?.post_thumbnail_url}
                : Imp.Image.banner
            }
            key={index}
            style={{
              borderWidth: 1,
              width: Util.getWidth(44),
              borderRadius: 10,
              height: Util.getWidth(35),
              flexDirection: 'row',
              alignContent: 'center',
              alignItems: 'center',
            }}></Image>
          <View
            numberOfLines={2}
            style={[
              Imp.GlobalStyle.fontSemiBold,
              {
                borderRadius: 10,

                color: 'white',
                position: 'absolute',
                backgroundColor: 'rgba(52, 52, 52, 0.7)',
                width: '100%',
                height: '100%',
                justifyContent: 'center',
              },
            ]}></View>
          <Text
            numberOfLines={2}
            style={[
              Imp.GlobalStyle.fontBold,
              {
                color: 'white',
                position: 'absolute',
                fontSize: Util.normalize(14),
                width: '100%',
                justifyContent: 'center',
                textAlign: 'center',
                paddingHorizontal: 2,
              },
            ]}>
            {item?.post_title}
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
      <Nav Dashboard title={''} under={''} />

      <View
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          backgroundColor: 'black',
          alignSelf: 'center',
        }}>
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
        {loader && <LoaderIndicator />}

        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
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
              width: '98%',
              justifyContent: 'center',
              backgroundColor: 'black',
              alignSelf: 'center',
            }}>
            <View style={[Style.innerView, {marginTop: 20}]}>
              <BannerSlider Images={sliderData} />
            </View>
            <View>
              <FlatList
                scrollEnabled={true}
                nestedScrollEnabled={true}
                contentContainerStyle={{
                  flex: 1,
                  marginTop: 10,
                  marginBottom: 20,
                  alignSelf: 'center',
                }}
                data={parentItems}
                removeClippedSubviews={true} // Unmount components when outside of window
                updateCellsBatchingPeriod={30} // Increase time between renders
                onEndReached={handleEndReached}
                onEndReachedThreshold={4}
                keyExtractor={(item, index) => index.toString()}
                numColumns={2}
                renderItem={({item, index}) => <>{itemTitles(item)}</>}
              />
            </View>
          </ImageBackground>
        </ScrollView>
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
          data={footeritems}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => <>{itemNav(item, index)}</>}
        />
      </View>
    </>
  );
};

export default Dashboard;
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashLogo: {
    height: Imp.Util.getHeight(30),
    width: Imp.Util.getWidth(50),
  },
  container: {
    width: '100%',
    // paddingBottom: Imp.Util.getHeight(5),
  },

  logoStyleStatic: {
    height: Imp.Util.getHeight(15),
    width: Imp.Util.getWidth(15),
  },
  logoStyle: {
    height: Imp.Util.getHeight(350),
    width: Imp.Util.getWidth(350),
  },
  slide: {
    flex: 1, // Take up all screen
    height: '20%',
    backgroundColor: 'white',
    alignItems: 'center', // Center horizontally
  },
  text: {
    color: 'black',
    fontSize: Imp.Util.normalize(15),
    textAlign: 'center',
  },
  button: {
    color: Imp.COLOR.EXTRA_COLORS.WHITE,
    fontFamily: 'Avenir',
    fontSize: Imp.Util.normalize(14),
    textAlign: 'center',
    padding: Imp.Util.normalize(5),
    backgroundColor: Imp.COLOR.APP_THEME,
    paddingHorizontal: Imp.Util.normalize(10),
    position: 'absolute',
    alignSelf: 'center',
    width: Imp.Util.getWidth(30),
    bottom: Imp.Util.normalize(40),
    zIndex: 100000,
  },
  call: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4b43b',
    borderRadius: 20,
    margin: 10,
    overflow: 'hidden',
    width: Imp.Util.getWidth(30),
    height: Imp.Util.getWidth(10),
  },
  profileBtn: {
    fontFamily: 'Poppins-Regular',
    includeFontPadding: false,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '900',
    color: '#fff',
  },
  filterLogo: {
    width: 10,
    height: 10,
    marginLeft: 5,
    resizeMode: 'contain',
  },
  sortStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    height: Util.getHeight(3),
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 5,
    paddingLeft: 10,
    paddingRight: 10,

    marginLeft: 5,
    shadowColor: 'grey',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  modalView: {
    flex: 1,
    borderRadius: 5,
    marginHorizontal: 1,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    elevation: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    width: Util.getHeight(18.5),
    shadowColor: 'grey',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 5,

    height: Util.getHeight(3),
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
  },
  textInputOuter: {
    flexDirection: 'row',
    height: 40,
    width: '95%',
    borderWidth: 1,
    borderColor: Imp.COLOR.EXTRA_COLORS.GREY,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  txtInput: {
    fontFamily: 'Poppins-Regular',
    includeFontPadding: false,
    width: '90%',
    height: Util.getHeight(5),
    color: 'black',
    paddingLeft: 15,
    fontSize: 11,
    textAlignVertical: 'center',
  },
});
