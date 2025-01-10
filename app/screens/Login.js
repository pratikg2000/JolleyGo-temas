import React, {useEffect, useContext, useState, useRef} from 'react';
import {
  View,
  Text,
  ImageBackground,
  Image,
  ScrollView,
  Keyboard,
  TouchableOpacity,
  Alert,
  Platform,
  AsyncStorage,
  SafeAreaView,
} from 'react-native';
// import {AuthContext} from '../../reducer/context';
import {Style} from './Style';
import {useNavigation} from '@react-navigation/native';
import {ButtonCustom, ErrorText} from '../component/Button/index';
import SimpleReactValidator from 'simple-react-validator';
import {Imp} from '../BasicImport';
import {LoaderIndicator} from '../component/loader/index';
import {ShowBottomModal} from '../component/ShowModal/ShowBottomModal';
import {Icons} from '../component/Icon/index';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import NetInfo from '@react-native-community/netinfo';
import {DarkTheme, TextInput} from 'react-native-paper';
// import {GoogleSignin, statusCodes} from '@react-native-community/google-signin';
// import {
//   AccessToken,
//   LoginManager,
//   GraphRequest,
//   GraphRequestManager,
// } from 'react-native-fbsdk-next';
import {useDispatch} from 'react-redux';
import CustomStatusBar from '../component/CustomStatusBar';
//import {FloatingLabelInput} from 'react-native-floating-label-input';
// import appleAuth, {
//   AppleAuthCredentialState,
// } from '@invertase/react-native-apple-authentication';
// import messaging from '@react-native-firebase/messaging';
// import FcmService from '../../utilities/FcmService';

const Login = props => {
  //const dispatch = useDispatch();
  // const {signIn, alertBox} = useContext(AuthContext);
  const {navigation, navigate} = useNavigation();
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loader, setLoader] = useState(false);
  const [fcmToken, setFcmToken] = useState('');
  const [validError, setValidError] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [, forceUpdate] = useState();


  const simpleValidator = useRef(
    new SimpleReactValidator({
      validators: {
        mobileNumber: {
          message: 'attribute must be a valid contact number',
          rule: (val, params, validator) => {
            return validator.helpers.testRegex(val, /^[0]?[789]\d{9}$/);
          },
        },
      },
      autoForceUpdate: {forceUpdate: () => forceUpdate(1)},
    }),
  );

  useEffect(() => {
    // declare the data fetching function
    // const fetchToken = async () => {
    //   const token = await Imp.Util.getFcmTokens();
    //   console.log('Fetch Token :', token);
    //   token ? setFcmToken(token) : null;
    // };
    // fetchToken().catch(console.error);
    // GoogleSignin.configure();
    // setTimeout(() => {}, 2000);
  }, [forceUpdate]);



  
  async function onSubmit() {
    Keyboard.dismiss();
    await NetInfo.fetch().then(state => {
      try {
        if (state.isConnected) {

          if (mobileNumber.match('[0-9]{10}')) {
            setValidError(false);
            navigate('MobileVerification');
            // setLoader(true);
            // var collection = {};
            // collection.email = email;
            // collection.password = password;
            // collection.device_token = fcmToken;
            // collection.device_type = Platform.OS;
            // setShowModal(false);
            // Imp.Util.call_Post_by_URI(
            //   Imp.Constant.SIGN_IN,
            //   collection,
            //   socialCallback,
            // );
          } else {
            try {
            setValidError(true);
            } catch (error) {
              console.log('error', error);
            }
          }
        } else {
          setShowModal(true);
        }
      } catch (err) {}
    });
  }

 

  function alertData() {
    return (
      <ScrollView
        style={{
          width: '100%',
          backgroundColor: Imp.COLOR.EXTRA_COLORS.WHITE,
          padding: Imp.Util.normalize(20),
          paddingTop: Imp.Util.normalize(20),
        }}>
        <View style={{width: '100%', alignItems: 'center'}}>
          <View
            style={[
              {
                height: Imp.Util.getHeight(0.5),
                width: Imp.Util.normalize(80),
                backgroundColor: '#EAEAEA',
                alignItems: 'center',
              },
            ]}
          />
        </View>
        {/* <Icons
          name="closecircleo"
          type="antdesign"
          color="red"
          size={Imp.Util.normalize(55)}
          style={[Imp.GlobalStyle.mv30]}
        /> */}

        <Text
          style={[
            Imp.GlobalStyle.fontBigger,
            Imp.GlobalStyle.fontBold,
            Imp.GlobalStyle.textBold,
            Imp.GlobalStyle.textBlack,
            Imp.GlobalStyle.textCenter,
            Imp.GlobalStyle.mv20,
          ]}>
          {'Login Failed'}
        </Text>

        <Text
          style={[
            Imp.GlobalStyle.fontMedium,
            Imp.GlobalStyle.fontRegular,
            Imp.GlobalStyle.textCenter,
            Imp.GlobalStyle.ml10,
            Imp.GlobalStyle.mb10,
            {color: '#383838'},
          ]}>
          {
            'You cannot login at the moment, check your internet connection and try again.'
          }
        </Text>

        <ButtonCustom
          label={'Try Again'}
          onPress={() => {
            setShowModal(false);
          }}
          styleText={[Imp.GlobalStyle.fontBig, Imp.GlobalStyle.fontBold]}
          styleView={[
            Imp.GlobalStyle.mv20,
            {
              width: '100%',
              height: Imp.Util.normalize(40),
              borderRadius: Imp.Util.normalize(30),
              backgroundColor: '#35323E',
            },
          ]}
        />
      </ScrollView>
    );
  }

  return (
    <>
      {loader && <LoaderIndicator />}
      <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
        <CustomStatusBar />
        <ImageBackground style={Style.container}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={[Style.innerView]}
            showsVerticalScrollIndicator={false}>
            <View
              style={[
                Imp.GlobalStyle.fullWidth,
                Imp.GlobalStyle.alignItemsCenter,
              ]}>
              <Image
                resizeMode={'contain'}
                style={[Style.logoStyle]}
                source={Imp.Image.academeet}
              />
            </View>

            <View
              style={[
                {
                  width: '90%',
                  alignSelf: 'center',
                  alignItems: 'center',
                  marginTop: Imp.Util.getHeight(2.5),
                },
              ]}>
              <Text
                style={[
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontBigger,
                  {color: Imp.COLOR.EXTRA_COLORS.BLACK},
                  {marginBottom: Imp.Util.getHeight(5)},
                ]}>
                {Imp.Variable.signIn}
              </Text>

              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  marginTop: Imp.Util.normalize(17),
                }}>
                <TextInput
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    backgroundColor: 'white',
                  }}
                  dense={false}
                  label="  Contact number"
                  mode="outlined"
                  theme={theme}
                  direction="rtl"
                  value={mobileNumber}
                  onChangeText={text => setMobileNumber(text)}
                />
              </View>

              {validError && (
                <ErrorText
                  textStyle={{
                    marginTop: Imp.Util.normalize(10),
                    marginLeft: Imp.Util.normalize(-20),
                  }}
                  label={'Please provide a valid mobile number'}
                />
              )}
            </View>

            <View
              style={{
                flex: 1,
                paddingStart: 20,
                paddingEnd: 20,
                alignContent: 'flex-end',
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
                alignSelf: 'flex-end',
              }}>
              <ButtonCustom
                label={'Next'}
                onPress={() => {
                  onSubmit();
                }}
                styleView={[
                  {
                    width: Imp.Util.getHeight(13),
                    height: Imp.Util.getHeight(5.2),
                    backgroundColor: Imp.COLOR.EXTRA_COLORS.ButtonColor,
                  },
                ]}
              />
            </View>

            {/* <View
              style={{
                flex: 1,
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingStart: 20,
                paddingEnd: 20,
                alignItems: 'center',
                marginTop: Imp.Util.normalize(15),
              }}>
              <TouchableOpacity onPress={() => signInGoogle()}>
                <Image
                  resizeMode={'cover'}
                  style={{
                    borderRadius: 6,
                    borderColor: Imp.COLOR.EXTRA_COLORS.BORDER_GREY,
                    borderWidth: 1,
                    paddingBottom: Imp.Util.getHeight(2),
                    paddingTop: Imp.Util.getHeight(2),
                    paddingEnd: 50,
                    paddingStart: 50,
                    width: 40,
                    height: 42,
                  }}
                  source={Imp.Image.google}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => loginWithFacebook()}>
                <View
                  style={{
                    borderRadius: 6,
                    borderColor: Imp.COLOR.EXTRA_COLORS.BORDER_GREY,
                    borderWidth: 1,
                    paddingBottom: Imp.Util.getHeight(0.7),
                    paddingTop: Imp.Util.getHeight(0.7),
                    paddingEnd: 35,
                    paddingStart: 35,
                  }}>
                  <Icon name={'facebook'} size={30} color="#4267B2" solid />
                </View>
              </TouchableOpacity>
              {Platform.OS === 'ios' && (
                <TouchableOpacity onPress={() => onAppleButtonPress()}>
                  <View
                    style={{
                      borderRadius: 6,
                      borderColor: Imp.COLOR.EXTRA_COLORS.BORDER_GREY,
                      borderWidth: 1,
                      paddingBottom: Imp.Util.getHeight(0.7),
                      paddingTop: Imp.Util.getHeight(0.7),
                      paddingEnd: 35,
                      paddingStart: 35,
                    }}>
                    <Icon name={'apple'} size={30} color="#000" solid />
                  </View>
                </TouchableOpacity>
              )}
            </View> */}
          </ScrollView>
        </ImageBackground>
      </SafeAreaView>
      <ShowBottomModal
        showModal={showModal}
        closeModal={() => {
          setShowModal(false);
        }}
        modal={alertData()}
      />
    </>
  );
};
const fontConfig = {
  default: {
    regular: {
      // fontFamily:Imp.GlobalStyle.fontRegular,
      fontWeight: 'normal',
      fontSize: 20, // <-- Try using this but not work
    },
  },
};

const theme = {
  ...DarkTheme,
  roundness: 6,
  colors: {
    text: Imp.COLOR.EXTRA_COLORS.BLACK,
    placeholder: '#C6C6C6',
    primary: '#6897E4',
    background: 'transparent',
  },
  fonts: {regular: Imp.GlobalStyle.fontMedium},
};

export default Login;
