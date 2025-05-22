import React, { useEffect, useContext, useState, useRef } from "react";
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
  SafeAreaView,
  Dimensions,
} from "react-native";
// import {AuthContext} from '../../reducer/context';
import { Style } from "./Style";
import { useNavigation } from "@react-navigation/native";
import { ButtonCustom, ErrorText } from "../component/Button/index";
import SimpleReactValidator from "simple-react-validator";
import { Imp } from "../BasicImport";
import { LoaderIndicator } from "../component/loader/index";
import { ShowBottomModal } from "../component/ShowModal/ShowBottomModal";
import { Icons } from "../component/Icon/index";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import NetInfo from "@react-native-community/netinfo";
import { scale, verticalScale } from "react-native-size-matters";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, DarkTheme, TextInput } from "react-native-paper";
// import {GoogleSignin, statusCodes} from '@react-native-community/google-signin';
// import {
//   AccessToken,
//   LoginManager,
//   GraphRequest,
//   GraphRequestManager,
// } from 'react-native-fbsdk-next';
import { useDispatch, useSelector } from "react-redux";
import CustomStatusBar from "../component/CustomStatusBar";
import { addUserDetails, setSelectedOutlet } from "../redux/slices/authSlice";
import Util from "../utilities/util";
import DeviceInfo from "react-native-device-info";
import BackgroundImage from "../component/Background/BackgroundImage";
import { StatusBar } from "react-native";

//import {FloatingLabelInput} from 'react-native-floating-label-input';
// import appleAuth, {
//   AppleAuthCredentialState,
// } from '@invertase/react-native-apple-authentication';
// import messaging from '@react-native-firebase/messaging';
// import FcmService from '../../utilities/FcmService';

const Login = (props) => {
  const dispatch = useDispatch();
  // const {signIn, alertBox} = useContext(AuthContext);
  const { navigation, navigate } = useNavigation();
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const [loader, setLoader] = useState(false);
  const [fcmToken, setFcmToken] = useState("");
  const [EmailvalidError, setEmailValidError] = useState(false);
  const [passValidError, setPassValidError] = useState(false);
  const [appversion, setAppVersion] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [, forceUpdate] = useState();
  useEffect(() => {
    const fetchData = async () => {
      const build_version = DeviceInfo.getVersion();
      setAppVersion(build_version);
    };
    fetchData().catch(console.error);
  }, []);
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

  // const callback = (res) => {
  //   console.log(res);
  //   setLoader(false);

  //   dispatch(addUserDetails(res));
  // };

  const callback = async (res) => {
    console.log("res", res);
    setLoader(false);
    await Util.setTokens(res.access_token);

    dispatch(addUserDetails(res));
    try {
      if (res?.access_token) {
        // Assuming token is inside res.access_token
        await AsyncStorage.setItem("userToken", res.access_token);
      } else {
        console.log("Token not found in response");
      }
    } catch (error) {
      console.log("Error saving token:", error);
    }
  };

  async function onSubmit() {
    // Keyboard.dismiss();
    await NetInfo.fetch().then((state) => {
      try {
        if (state.isConnected) {
          const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          // if (pattern.test(email)) {
          // console.log(email);
          if (email.length > 0) {
            setEmailValidError(false);
            // navigate("D");
            //setLoader(true);
            // console.log("password", password);
            const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
            if (password === "") {
              setPassValidError(true);
              return;
            } else {
              setPassValidError(false);
              setLoader(true);
              var collection = {};
              collection.email = email;
              collection.password = password;
              // collection.device_token = fcmToken;
              // collection.device_type = Platform.OS;
              //  setShowModal(false);
              // console.log(collection);
              Imp.Util.call_Post_by_URI_Login(
                Imp.Constant.SIGN_IN,
                collection,
                callback
              );
            }
          } else {
            try {
              setEmailValidError(true);
              return;
            } catch (error) {
              console.log("error", error);
            }
          }
        } else {
          setShowModal(true);
        }
      } catch (err) {}
    });
  }

  return (
    <>
      {/* {loader && <LoaderIndicator />} */}
      <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="#1E5948"
          translucent={true}
        />
        <BackgroundImage>
          <View
            style={{
              // flex: 1,
              width: "100%",
              height: "100%",
              justifyContent: "space-between",
              // alignSelf: "center",
              // alignItems: "center",
              // justifyContent: "center",
              // alignContent: "center",
            }}
          >
            {/* <Text
              style={[
                Imp.GlobalStyle.fontRegular,
                Imp.GlobalStyle.fontS10,
                { color: Imp.COLOR.EXTRA_COLORS.BLACK },
                {
                  marginBottom: Imp.Util.getHeight(2),
                  position: "absolute",
                  bottom: 0,
                },
              ]}
            >
              App Version: {appversion}
            </Text> */}
            <View
              style={{
                height: "40%",
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                source={require("../assets/Images/JollyGo.png")}
                style={{
                  width: 200,
                  height: 110,
                  borderRadius: scale(10),
                }}
              />
            </View>
            {/* <View
              style={[
                {
                  width: "100%",
                  // alignSelf: "center",
                  // alignItems: "center",
                  // justifyContent: "center",
                  // alignContent: "center",
                  // marginTop: Imp.Util.getHeight(2.5),
                  paddingBottom: verticalScale(20),
                  backgroundColor: "white",
                  borderTopEndRadius: scale(30),
                  borderTopStartRadius: scale(30),
                },
              ]}
            > */}
            {/* <Text
              style={[
                Imp.GlobalStyle.fontRegular,
                Imp.GlobalStyle.fontS24,
                { color: Imp.COLOR.EXTRA_COLORS.BLACK },
                { marginBottom: Imp.Util.getHeight(2) },
              ]}
            >
              JollyGo Teams
            </Text> */}

            <View
              style={{
                width: "100%",
                backgroundColor: "white",
                alignItems: "center",
                borderTopEndRadius: scale(30),
                borderTopStartRadius: scale(30),
                paddingBottom: verticalScale(30),
              }}
            >
              <Text
                style={[
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontS16,
                  {
                    color: Imp.COLOR.EXTRA_COLORS.BLACK,
                    alignSelf: "center",
                    padding: 10,
                    marginTop: Imp.Util.normalize(15),
                  },
                  ,
                ]}
              >
                Welcome To JollyGo Teams
              </Text>
              <View
                style={{
                  width: "90%",
                  height: 50,
                  marginTop: Imp.Util.normalize(15),
                }}
              >
                <TextInput
                  style={{
                    width: "100%",
                    textAlign: "left",
                    backgroundColor: "white",
                    // height: verticalScale(50),
                  }}
                  dense={false}
                  label="User Name"
                  placeholder="User Name"
                  mode="outlined"
                  theme={theme}
                  direction="rtl"
                  value={email}
                  onChangeText={(text) => setemail(text)}
                />
                {EmailvalidError && (
                  <ErrorText
                    textStyle={{
                      fontSize: 11,
                      paddingVertical: 5,
                      marginLeft: Util.getWidth(1),
                    }}
                    label={"Required fields"}
                  />
                )}
              </View>
              <View
                style={{
                  width: "90%",
                  height: 50,
                  marginTop: Imp.Util.getHeight(5),
                }}
              >
                <TextInput
                  secureTextEntry={true}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    backgroundColor: "white",
                    // height: verticalScale(55),
                  }}
                  dense={false}
                  label="Password"
                  placeholder="Password"
                  mode="outlined"
                  theme={theme}
                  direction="rtl"
                  value={password}
                  onChangeText={(text) => setPassword(text)}
                />
                {passValidError && (
                  <ErrorText
                    textStyle={{
                      fontSize: 11,
                      paddingVertical: 5,
                      marginLeft: Util.getWidth(1),
                    }}
                    label={"Required fields"}
                  />
                )}
              </View>

              <View
                style={{
                  alignContent: "center",
                  justifyContent: "center",
                  alignItems: "center",
                  height: Imp.Util.getHeight(10),

                  alignSelf: "center",
                  marginTop: Util.getHeight(4),
                }}
              >
                {loader ? (
                  <ActivityIndicator animating size="small" color={"black"} />
                ) : (
                  <ButtonCustom
                    height={verticalScale(50)}
                    label={"Sign In"}
                    onPress={() => {
                      onSubmit();
                    }}
                    styleView={[
                      {
                        width: Imp.Util.getWidth(90),
                        backgroundColor: Imp.COLOR.EXTRA_COLORS.ButtonColor,
                      },
                    ]}
                  />
                )}
              </View>
            </View>
          </View>
          {/* </View> */}
        </BackgroundImage>
      </SafeAreaView>
    </>
  );
};
const fontConfig = {
  default: {
    regular: {
      // fontFamily:Imp.GlobalStyle.fontRegular,
      fontWeight: "normal",
      fontSize: 20, // <-- Try using this but not work
    },
  },
};

const theme = {
  ...DarkTheme,
  roundness: 6,
  colors: {
    text: Imp.COLOR.EXTRA_COLORS.BLACK,
    placeholder: "#C6C6C6",
    primary: "#6897E4",
    background: "transparent",
  },
  fonts: { regular: Imp.GlobalStyle.fontMedium },
};

export default Login;
