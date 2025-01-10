import {
  View,
  Text,
  Dimensions,
  ImageBackground,
  ScrollView,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  PermissionsAndroid,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import CustomStatusBar from '../component/CustomStatusBar';
import {Imp} from '../BasicImport';
import {Icons} from '../component/Icon';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {LoaderIndicator} from '../component/loader/index';
import CameraModal from '../component/CameraModal/CameraModal';
import {addUserDetails} from '../redux/slices/authSlice';
//import Geolocation from 'react-native-geolocation-service';
import Util from '../utilities/util';
import Toast from 'react-native-simple-toast';

const HEIGHT = Dimensions.get('window').height;
const WIDTH = Dimensions.get('window').width;

const EditProfile = props => {
  const [user, setUser] = useState();
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [loader, setLoader] = useState(false);
  const [disable, setDisable] = useState(true);
  const [Name, setName] = useState('');
  const [Email, setEmail] = useState('');
  const [Address, setAddress] = useState('');
  const [img, setImg] = useState(null);
  const userDetails = useSelector(state => state?.auth?.userDetails?.data);
  const navigation = useNavigation();
  const userName = useRef();
  const userEmail = useRef();
  const userAddress = useRef();
  const [showError, setShowError] = useState(false);
  const phone = userDetails?.user?.phone;
  const Initial = props?.route?.params?.Initial ? true : false;

  const [location, setLocation] = useState({latitude: '', longitude: ''});

  // Fetching and storing User
  function getUserCallback(res, status) {
    setName(res.data.profile.name);
    setEmail(res.data.profile.email);
    setAddress(res.data.profile.address);
    setImg(
      res.data.profile.profile_photo_path != null
        ? Imp.Constant.URL + '/storage/' + res.data.profile.profile_photo_path
        : res.data.profile.profile_photo_url +
            '&color=fff&background=92c658&name=' +
            res.data.profile.name,
    );
    setUser(res.data);
     dispatch(addUserDetails(res));
  }
  const getUser = () => {
    Imp.Util.call_get_with_uri_param(
      Imp.Constant.USER_DETAILS,
      getUserCallback,
    );
  };

  useEffect(() => {
    //  Geocoder.init('AIzaSyADaI6ncJ0apMKMeSnThWP7mHkf7rBEDMc');
    // async function requestLocationPermission() {
    //   try {
    //      Geolocation.getCurrentPosition(
    //        position => {
    //          latlong = position.coords;
    //          global.currentLongitude = latlong.longitude;
    //          global.currentLatitude = latlong.latitude;

    //          setLocation({
    //            latitude: global.currentLatitude,
    //            longitude: global.currentLongitude,
    //          });
    //        },
    //        error => {},
    //        {enableHighAccuracy: true, timeout: 5000, maximumAge: 10000},
    //      );
    //     // const granted = await PermissionsAndroid.request(
    //     //   PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    //     //   PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,

    //     //   {
    //     //     title: 'Location Access Required',
    //     //     message: 'This App needs to Access your location',
    //     //   },
    //     // );
    //     // if (granted === PermissionsAndroid.RESULTS.GRANTED) {
         
    //     // } else {
    //     //   Util.toastMessage('Please allow this app to access your location.');
    //     // }
    //   } catch (err) {
    //     console.warn(err);
    //   }
    // }
    // requestLocationPermission();
  }, []);
  // console.log("This is ", img)
  useEffect(() => {
    getUser();
  }, []);

  // Updating user to backend
  const callback = (res, status) => {
    setLoader(false);
    console.log('This is Status', JSON.stringify(res), status);
    if (status) {
      navigation.navigate('Dashboard');
    } else {
      Toast.show(res?.data?.message, Toast.LONG);
    }
  };
  const sendRequest = () => {
    if (image) {
      let formData = new FormData();
      if (Name.length > 0) {
        formData.append('photo', image);
      } else {
        setLoader(false);
        return setShowError(true);
      }
      if (Email.length > 0) {
        formData.append('name', Name);
      } else {
        setLoader(false);
        return setShowError(true);
      }
      if (Address.length > 0) {
        formData.append('email', Email);
      } else {
        setLoader(false);
        return setShowError(true);
      }
      if (image) {
        formData.append('address', Address);
      } else {
        setLoader(false);
        return setShowError(true);
      }

      formData.append('latitude', location.latitude);
      formData.append('longitude', location.longitude);

      console.log(formData);
      Imp.Util.call_Post_by_URI(
        Imp.Constant.UPDATE_PROFILE,
        formData,
        callback,
        'multipart',
      );
    } else {
     let collection = {};
      if (Name.length > 0) {
        collection.name = Name;
      } else {
        setLoader(false);
        return setShowError(true);
      }
      if (Email.length > 0) {
        collection.email = Email;
      } else {
        setLoader(false);
        return setShowError(true);
      }
      if (Address.length > 0) {
        collection.address = Address;
      } else {
        setLoader(false);
        return setShowError(true);
      }

        collection.latitude=location.latitude;
        collection.longitude= location.longitude;
      Imp.Util.call_Post_by_URI(
        Imp.Constant.UPDATE_PROFILE,
        collection,
        callback,
      );
    }
  };

  const submitHandler = () => {
    setLoader(true);
    
    sendRequest();
  };
  const closeModal = () => {
    setShowPopup(false);
  };

  // console.log(image)

  return (
    <>
      {loader && <LoaderIndicator />}
      <ScrollView nestedScrollEnabled={true}>
        <View style={{backgroundColor: '#fff', height: HEIGHT}}>
          <CustomStatusBar />

          <View style={{flex: 1, width: '100%', height: '100%'}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 20,
              }}>
              <View>
                {!Initial && (
                  <Icons
                    onPress={() => {
                      navigation.goBack();
                    }}
                    name="arrowleft"
                    type="antdesign"
                    color="#000"
                    size={Imp.Util.normalize(20)}
                    style={[
                      {
                        alignSelf: 'flex-start',
                        paddingLeft: '5%',
                        paddingRight: '1%',
                      },
                    ]}
                  />
                )}
              </View>
              <View
                style={[
                  Imp.GlobalStyle.fullWidth,
                  Imp.GlobalStyle.alignItemsCenter,
                  Imp.GlobalStyle.flexRow,
                  {height: Imp.Util.getHeight(15), justifyContent: 'center'},
                ]}>
                <View style={[{flex: 1}]}></View>
                {/* <Animatable.View
                animation="fadeInDownBig"
                style={[{position: 'absolute', alignSelf: 'center'}]}> */}
                <Image
                  resizeMode={'contain'}
                  style={[
                    styles.logoStyle,
                    {
                      position: 'absolute',
                      alignSelf: 'center',
                      alignSelf: 'center',
                      height: Imp.Util.getHeight(12),
                      width: Imp.Util.getHeight(12),
                    },
                  ]}
                  source={Imp.Image.logo}
                />
                {/* </Animatable.View> */}
              </View>
            </View>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              <View>
                {img ? (
                  <View>
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => setShowPopup(true)}>
                      <Image
                        source={{uri: image ? image.uri : img}}
                        style={[
                          styles.profileImage,
                          {width: WIDTH * 0.24, height: WIDTH * 0.24},
                        ]}
                      />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={image ? {} : styles.profileImageContainer}>
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => setShowPopup(true)}>
                      <Image
                        source={image ? {uri: image.uri} : Imp.Image.camera}
                        style={
                          image
                            ? [
                                styles.profileImage,
                                {width: WIDTH * 0.24, height: WIDTH * 0.24},
                              ]
                            : styles.profileImage
                        }
                      />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
              <Text style={styles.phoneNum}>{phone}</Text>
            </View>
            {Initial && (
              <Text
                style={{
                  color: 'blue',
                  textAlign: 'center',
                  marginBottom: 2,
                  fontSize: 13,
                }}>
                After filling Info click to update to continue to the Dashboard.
              </Text>
            )}
            {showError && (
              <View>
                <Text style={{textAlign: 'center', color: 'red'}}>
                  All fields are compulsory please fill the form Carefully.
                </Text>
              </View>
            )}
            <View style={styles.form}>
              <View style={styles.formField}>
                <Text style={styles.formLabel}>Phone : </Text>
                <TextInput editable={false}  style={styles.textInput} value={phone} />
              </View>
              <View style={styles.formField}>
                <Text style={styles.formLabel}>Name : </Text>
                <TextInput
                  style={styles.textInput}
                  ref={userName}
                  value={Name}
                  onChangeText={e => {
                    setName(e);
                    setDisable(false);
                  }}
                />
              </View>
              <View style={styles.formField}>
                <Text style={styles.formLabel}>Email : </Text>
                <TextInput
                  style={styles.textInput}
                  ref={userEmail}
                  value={Email}
                  onChangeText={e => {
                    setEmail(e);
                    setDisable(false);
                  }}
                />
              </View>
              <View style={styles.formField}>
                <Text style={styles.formLabel}>Address : </Text>
                <TextInput
                  style={styles.textInput}
                  ref={userAddress}
                  value={Address}
                  onChangeText={e => {
                    setAddress(e);
                    setDisable(false);
                  }}
                />
              </View>
            </View>
            <View>
              {disable ? (
                <View style={styles.btnDisableCover}>
                  <Text style={styles.btnDisable}>Update</Text>
                </View>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.6}
                  onPress={submitHandler}
                  style={styles.btn}>
                  <LinearGradient
                    start={{x: 0, y: 0}}
                    end={{x: 5, y: 1}}
                    colors={['#B26006', '#F2C380', '#F0D49E']}
                    style={{
                      height: WIDTH * 0.08,
                      justifyContent: 'center',
                      paddingLeft: 10,
                      paddingRight: 10,
                      borderRadius: 20,
                      marginTop: 5,
                    }}>
                    <View
                      style={{
                        justifyContent: 'center',
                      }}>
                      <Text
                        style={{
                          textAlign: 'center',
                          color: 'white',
                          fontSize: 13,
                          fontWeight: '700',
                          paddingHorizontal: 30,
                        }}>
                        Update
                      </Text>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
      <CameraModal
        circle={true}
        setDisable={setDisable}
        setImage={setImage}
        width={500}
        height={500}
        closeModal={closeModal}
        showPopup={showPopup}
      />
    </>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  pageHeading: {
    fontSize: 25,
    color: '#000',
    fontWeight: '700',
    textAlign: 'center',
  },
  form: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  formField: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 45,
  },
  formLabel: {
    color: 'black',
    fontWeight: '700',
  },
  phoneNum: {
    marginTop: 10,
    fontWeight: '700',
  },
  textInput: {
    color: 'black',
    borderColor: '#ccc',
    borderBottomWidth: 1,
    width: WIDTH * 0.72,
    paddingVertical: 0,
  },
  profileImageContainer: {
    backgroundColor: '#ddd',
    padding: 15,
    borderRadius: 100,
  },
  profileImage: {
    resizeMode: 'contain',
    width: WIDTH * 0.19,
    height: WIDTH * 0.19,
    alignSelf: 'center',
    borderRadius: 50,
  },
  btn: {
    flexDirection: 'row',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  btnDisableCover: {
    marginLeft: 'auto',
    marginRight: 'auto',
    height: WIDTH * 0.08,
    justifyContent: 'center',
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 20,
    marginTop: 5,
    backgroundColor: '#888',
  },
  btnDisable: {
    textAlign: 'center',
    color: 'white',
    fontSize: 13,
    fontWeight: '700',
    paddingHorizontal: 30,
  },
  logoStyle: {
    height: Imp.Util.getHeight(5),
    width: Imp.Util.getWidth(10),
  },
});
