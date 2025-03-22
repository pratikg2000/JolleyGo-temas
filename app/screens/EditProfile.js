import {
  StyleSheet,
  Text,
  View,
  I18nManager,
  Image,
  Switch,
  Alert,
  ImageBackground,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import CustomStatusBar from "../component/CustomStatusBar";
import { Imp } from "../BasicImport";
import { Icon, CheckBox } from "@rneui/base";
import { useNavigation } from "@react-navigation/native";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import LangComponent from "../component/ListItems/LangComponent";
import { ButtonCustom, ErrorText, SubmitButton } from "../component/Button";
import Util from "../utilities/util";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "../redux/slices/LangSlice";
import LinearGradient from "react-native-linear-gradient";
import { LoaderIndicator } from "../component/loader";
import Nav from "../component/Nav/Nav";
import VideoPlayer from "react-native-video-controls";
import { ActivityIndicator, DarkTheme, TextInput } from "react-native-paper";

const EditProfile = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selector = useSelector((state) => state.lang);
  const [loader, setLoader] = useState(false);
  const [password, setPassword] = useState("");
  const [fcmToken, setFcmToken] = useState("");
  const [EmailvalidError, setEmailValidError] = useState(false);
  const [nameValidError, setNameValidError] = useState(false);
  const [passValidError, setPassValidError] = useState(false);
  const [currentPassValidError, setCurrentPassValidError] = useState(false);
  const [newPassValidError, setNewPassValidError] = useState(false);
  const [confirmPassValidError, setconfirmPassValidError] = useState(false);
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [, forceUpdate] = useState();

  const [name, setName] = useState("");

  const validateForm = () => {
    // Validate current password
    if (!currentPassword.trim()) {
      setCurrentPassValidError(true);
      return;
    }
    setCurrentPassValidError(false);

    // Validate new password (minimum 6 characters for example)
    if (!newPassword.trim()) {
      setNewPassValidError(true);
      return;
    }
    setNewPassValidError(false);

    // Validate confirm password
    if (newPassword !== confirmPassword) {
      Alert.alert(
        "Validation Error",
        "Confirm password does not match new password."
      );
      return;
    }

    // If all validations pass
    // Alert.alert("Success", "Password has been successfully changed!");
  };

  const onSubmit = () => {
    // Validate name (ensure it's not empty)
    if (!name.trim()) {
      setNameValidError(true);
      return;
    }
    setNameValidError(false);

    // Validate email using a simple regex pattern
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!email.trim()) {
      setEmailValidError(true);
      return;
    }
    setEmailValidError(false);

    // If both validations pass, show a success message
    // Alert.alert("Success", "Form submitted successfully!");
  };

  return (
    <>
      <Nav nav title={"Profile"} />

      <View
        style={{
          flex: 1,
          width: "100%",
          height: "100%",
          justifyContent: "center",
          backgroundColor: "white",
          alignSelf: "center",
        }}
      >
        <ScrollView
          scrollEnabled={true}
          style={{
            flex: 1,
            width: "100%",
            backgroundColor: "white",
          }}
          nestedScrollEnabled={false}
        >
          <ImageBackground
            style={{
              flex: 1,
              justifyContent: "center",

              width: Util.getWidth(100),
              justifyContent: "center",
              alignSelf: "center",
            }}
          >
            <View
              style={{
                width: "100%",
                backgroundColor: "white",
                paddingHorizontal: 20,
              }}
            >
              <View
                style={{
                  width: "100%",
                  marginTop: Imp.Util.getHeight(3),
                }}
              >
                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS12,
                    {
                      color: Imp.COLOR.EXTRA_COLORS.BLACK,
                      alignSelf: "flex-start",
                    },
                    ,
                  ]}
                >
                  Profile Information
                </Text>
                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS10,
                    Imp.GlobalStyle.mt5,
                    Imp.GlobalStyle.mb10,

                    {
                      color: Imp.COLOR.EXTRA_COLORS.BLACK,
                      alignSelf: "flex-start",
                    },
                    ,
                  ]}
                >
                  Update your account's profile information and email address.
                </Text>
                <TextInput
                  style={{
                    width: "100%",
                    textAlign: "left",
                    backgroundColor: "white",
                    flex: 1,
                    textAlignVertical: "center",
                    fontSize: 15,
                    justifyContent: "center",
                    padding: -10,
                  }}
                  dense={false}
                  label="Name"
                  placeholder="Name"
                  mode="outlined"
                  theme={theme}
                  direction="rtl"
                  value={name}
                  onChangeText={setName}
                />
                {nameValidError && (
                  <ErrorText
                    textStyle={{
                      fontSize: 11,
                      paddingVertical: 5,
                      marginLeft: Util.getWidth(1),
                    }}
                    label={"Field Required"}
                  />
                )}
              </View>
              <View
                style={{
                  width: "100%",
                  marginTop: Util.getHeight(1),
                }}
              >
                <TextInput
                  secureTextEntry={true}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    backgroundColor: "white",
                  }}
                  dense={false}
                  label="Email"
                  placeholder="Email"
                  mode="outlined"
                  theme={theme}
                  direction="rtl"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                />
                {EmailvalidError && (
                  <ErrorText
                    textStyle={{
                      fontSize: 11,
                      paddingVertical: 5,
                      marginLeft: Util.getWidth(1),
                    }}
                    label={"Field Required"}
                  />
                )}
              </View>
              <View
                style={{
                  alignContent: "flex-end",
                  justifyContent: "flex-end",
                  alignItems: "flex-end",
                  width: Imp.Util.getHeight(10),

                  alignSelf: "flex-end",
                  marginTop: Util.getHeight(2),
                }}
              >
                {loader ? (
                  <ActivityIndicator animating size="small" color={"black"} />
                ) : (
                  <ButtonCustom
                    height={35}
                    label={"Save"}
                    onPress={() => {
                      onSubmit();
                    }}
                    styleView={[
                      {
                        width: Imp.Util.getHeight(10),
                        backgroundColor: Imp.COLOR.EXTRA_COLORS.ButtonColor,
                      },
                    ]}
                  />
                )}
              </View>
              <View
                style={{
                  width: "100%",
                  marginTop: Imp.Util.normalize(15),
                }}
              >
                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS12,
                    {
                      color: Imp.COLOR.EXTRA_COLORS.BLACK,
                      alignSelf: "flex-start",
                    },
                    ,
                  ]}
                >
                  Update Password
                </Text>
                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS10,
                    Imp.GlobalStyle.mt2,

                    {
                      color: Imp.COLOR.EXTRA_COLORS.BLACK,
                      alignSelf: "flex-start",
                    },
                    ,
                  ]}
                >
                  Ensure your account is using a long, random password to stay
                  secure.
                </Text>
                <TextInput
                  style={{
                    width: "100%",
                    textAlign: "left",
                    backgroundColor: "white",
                    marginTop: Util.getHeight(1),
                  }}
                  dense={false}
                  label="Current Password"
                  placeholder="Current Password"
                  mode="outlined"
                  theme={theme}
                  direction="rtl"
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                  secureTextEntry
                />
                {currentPassValidError && (
                  <ErrorText
                    textStyle={{
                      fontSize: 11,
                      paddingVertical: 5,
                      marginLeft: Util.getWidth(1),
                    }}
                    label={"Field Required"}
                  />
                )}
                <TextInput
                  style={{
                    width: "100%",
                    textAlign: "left",
                    backgroundColor: "white",
                    marginTop: Util.getHeight(1),
                  }}
                  dense={false}
                  label="New Password"
                  placeholder="New Password"
                  mode="outlined"
                  theme={theme}
                  direction="rtl"
                  value={newPassword}
                  onChangeText={setNewPassword}
                  secureTextEntry
                />
                {newPassValidError && (
                  <ErrorText
                    textStyle={{
                      fontSize: 11,
                      paddingVertical: 5,
                      marginLeft: Util.getWidth(1),
                    }}
                    label={"Field Required"}
                  />
                )}

                <TextInput
                  style={{
                    width: "100%",
                    textAlign: "left",
                    backgroundColor: "white",
                    marginTop: Util.getHeight(1),
                  }}
                  dense={false}
                  label="Confirm Password"
                  placeholder="Confirm Password"
                  mode="outlined"
                  theme={theme}
                  direction="rtl"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                />
                {confirmPassValidError && (
                  <ErrorText
                    textStyle={{
                      fontSize: 11,
                      paddingVertical: 5,
                      marginLeft: Util.getWidth(1),
                    }}
                    label={"Field Required"}
                  />
                )}
                <View
                  style={{
                    alignContent: "flex-end",
                    justifyContent: "flex-end",
                    alignItems: "flex-end",
                    width: Imp.Util.getHeight(10),

                    alignSelf: "flex-end",
                  }}
                >
                  {loader ? (
                    <ActivityIndicator animating size="small" color={"black"} />
                  ) : (
                    <ButtonCustom
                      height={35}
                      label={"Save"}
                      onPress={() => {
                        validateForm();
                      }}
                      styleView={[
                        {
                          width: Imp.Util.getHeight(10),
                          backgroundColor: Imp.COLOR.EXTRA_COLORS.ButtonColor,
                        },
                      ]}
                    />
                  )}
                </View>
              </View>
            </View>
          </ImageBackground>
        </ScrollView>
      </View>
    </>
  );
};

export default EditProfile;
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
const styles = StyleSheet.create({
  contacttxt: {
    fontSize: 18,
    color: "black",
    fontFamily: "OpenSans-Bold",
    marginHorizontal: 20,
  },
  line: {
    borderBottomColor: "blue",
    borderBottomWidth: 4,
    width: 40,
    marginTop: 4,
    marginLeft: 23,
  },
  picker: { backgroundColor: "#fff", width: "50%" },
  logoStyle: {
    height: Imp.Util.getHeight(5),
    width: Imp.Util.getWidth(10),
  },
});
