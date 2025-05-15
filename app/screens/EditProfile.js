import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from "react-native";
import React, { useState } from "react";
import BackgroundImage from "../component/Background/BackgroundImage";
import { Imp } from "../BasicImport";
import { DarkTheme, TextInput } from "react-native-paper";
import { verticalScale, scale } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import Util from "../utilities/util";
import {
  removeUserDetails,
  resetState,
  setSelectedOutlet,
} from "../redux/slices/authSlice";
import { ToastAndroid } from "react-native";
import { constants } from "../values/strings";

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
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    let isValid = true;

    if (!currentPassword.trim()) {
      setCurrentPassValidError(true);
      isValid = false;
    } else {
      setCurrentPassValidError(false);
    }

    if (!newPassword.trim() || newPassword.length < 6) {
      setNewPassValidError(true);
      isValid = false;
    } else {
      setNewPassValidError(false);
    }

    if (newPassword !== confirmPassword) {
      setconfirmPassValidError(true);
      isValid = false;
    } else {
      setconfirmPassValidError(false);
    }

    if (isValid) {
      Alert.alert("Success", "Password has been successfully changed!");
    }
    return isValid;
  };

  const upadatePassword = async () => {
    if (!validateForm()) {
      console.log("Form not valid ");
      Util.toastMessage("Please correct the form fields");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        current_password: currentPassword,
        new_password: newPassword,
        new_password_confirmation: newPassword,
      };

      console.log("payload", payload);
      Imp.Util.call_Post_By_Update_Password(
        Imp.Constant.UPDATE_PASSWORD,
        payload,
        "application/json",
        (response, success) => {
          if (success) {
            console.log("aaaa");
            setLoading(false);
            ToastAndroid.show("Submitted Successfully", ToastAndroid.SHORT);
          } else {
            console.log(
              "Submission Failed, Response:",
              JSON.stringify(response)
            );
            ToastAndroid.show(
              response || "Something went wrong",
              ToastAndroid.SHORT
            );
          }
        }
      );
    } catch (err) {
      console.log("Caught error in updatePassword:", err);
      setLoading(false);
      Util.toastMessage("Something went wrong");
    }
  };

  // const upadateProfile = async () => {
  //   if (!onSubmit()) {
  //     console.log("Form not valid ");
  //     Util.toastMessage("Please correct the form fields");
  //     return;
  //   }

  //   try {
  //     setLoading(true);

  //     const payload = {
  //       name: name,
  //       email: email,
  //     };

  //     console.log("payload", payload);
  //     Imp.Util.call_Post_By_Update_Profile(
  //       Imp.Constant.UPDATE_PROFILE,
  //       payload,
  //       "application/json",
  //       (response, success) => {
  //         if (success) {
  //           setLoading(false);
  //           console.log("Hii");
  //           ToastAndroid.show("Submitted Successfully", ToastAndroid.SHORT);
  //         } else {
  //           console.log(
  //             "Submission Failed, Response:",
  //             JSON.stringify(response)
  //           );
  //           ToastAndroid.show(
  //             response || "Something went wrong",
  //             ToastAndroid.SHORT
  //           );
  //         }
  //       }
  //     );
  //   } catch (err) {
  //     console.log("Caught error in updatePassword:", err);
  //     setLoading(false);
  //     Util.toastMessage("Something went wrong");
  //   }
  // };

  // const onSubmit = () => {
  //   let isValid = true;

  //   if (!name.trim()) {
  //     setNameValidError(true);
  //     isValid = false;
  //   } else {
  //     setNameValidError(false);
  //   }

  //   const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  //   if (!emailPattern.test(email.trim())) {
  //     setEmailValidError(true);
  //     isValid = false;
  //   } else {
  //     setEmailValidError(false);
  //   }

  //   if (isValid) {
  //     Alert.alert("Success", "Profile updated successfully!");
  //   }
  // };

  const onSubmit = () => {
    let isValid = true;

    if (!name.trim()) {
      setNameValidError(true);
      isValid = false;
    } else {
      setNameValidError(false);
    }

    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(email.trim())) {
      setEmailValidError(true);
      isValid = false;
    } else {
      setEmailValidError(false);
    }

    if (isValid) {
      Alert.alert("Success", "Profile updated successfully!");
    }

    return isValid; // 🔁 return value added
  };

  const updateProfile = async () => {
    if (!onSubmit()) {
      console.log("Form not valid ");
      Util.toastMessage("Please correct the form fields");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: name,
        email: email,
      };

      console.log("payload", payload);
      Imp.Util.call_Post_By_Update_Profile(
        Imp.Constant.UPDATE_PROFILE,
        payload,
        "application/json",
        (response, success) => {
          setLoading(false);

          if (success) {
            ToastAndroid.show("Submitted Successfully", ToastAndroid.SHORT);
          } else {
            console.log(
              "Submission Failed, Response:",
              JSON.stringify(response)
            );
            ToastAndroid.show(
              response || "Something went wrong",
              ToastAndroid.SHORT
            );
          }
        }
      );
    } catch (err) {
      console.log("Caught error in updatePassword:", err);
      setLoading(false);
      Util.toastMessage("Something went wrong");
    }
  };

  function askLogout() {
    Alert.alert("Confirm", "Are you want to logout", [
      {
        text: "CANCEL",
        onPress: () => undefined,
      },
      {
        text: "OK",
        onPress: () => {
          Imp.Util.call_Post_by_URI(Imp.Constant.LOG_OUT, {}, () => {
            dispatch(removeUserDetails(""));
            dispatch(resetState());
            dispatch(setSelectedOutlet(""));
            navigation.replace("Login");
          });
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1E5948"
        translucent={true}
      />
      <BackgroundImage>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={{ width: "100%" }}
        >
          <View style={{ width: "100%", backgroundColor: "transparent" }}>
            <View style={styles.headerContainer}>
              <Text style={styles.header}>Profile</Text>
            </View>

            <View style={styles.whiteContainer}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Profile Information</Text>
                <Text style={styles.sectionSubtitle}>
                  Update your account's profile information and email address.
                </Text>

                <TextInput
                  style={styles.input}
                  label="Name"
                  placeholder="Name"
                  mode="outlined"
                  theme={theme}
                  value={name}
                  onChangeText={(text) => {
                    setName(text);
                    setNameValidError(false);
                  }}
                  error={nameValidError}
                />
                {nameValidError && (
                  <Text style={styles.errorText}>Name is required</Text>
                )}

                <TextInput
                  style={styles.input}
                  label="Email"
                  placeholder="Email"
                  mode="outlined"
                  theme={theme}
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setEmailValidError(false);
                  }}
                  keyboardType="email-address"
                  error={EmailvalidError}
                />
                {EmailvalidError && (
                  <Text style={styles.errorText}>Valid email is required</Text>
                )}

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={updateProfile}
                >
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Update Password</Text>
                <Text style={styles.sectionSubtitle}>
                  Ensure your account is using a long, random password to stay
                  secure.
                </Text>

                <TextInput
                  style={styles.input}
                  label="Current Password"
                  placeholder="Current Password"
                  mode="outlined"
                  theme={theme}
                  value={currentPassword}
                  onChangeText={(text) => {
                    setCurrentPassword(text);
                    setCurrentPassValidError(false);
                  }}
                  secureTextEntry
                  error={currentPassValidError}
                />
                {currentPassValidError && (
                  <Text style={styles.errorText}>
                    Current password is required
                  </Text>
                )}

                <TextInput
                  style={styles.input}
                  label="New Password"
                  placeholder="New Password"
                  mode="outlined"
                  theme={theme}
                  value={newPassword}
                  onChangeText={(text) => {
                    setNewPassword(text);
                    setNewPassValidError(false);
                  }}
                  secureTextEntry
                  error={newPassValidError}
                />
                {newPassValidError && (
                  <Text style={styles.errorText}>
                    Password must be at least 6 characters
                  </Text>
                )}

                <TextInput
                  style={styles.input}
                  label="Confirm Password"
                  placeholder="Confirm Password"
                  mode="outlined"
                  theme={theme}
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    setconfirmPassValidError(false);
                  }}
                  secureTextEntry
                  error={confirmPassValidError}
                />
                {confirmPassValidError && (
                  <Text style={styles.errorText}>Passwords do not match</Text>
                )}

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={upadatePassword}
                >
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
                <View style={{ alignItems: "center", marginTop: scale(20) }}>
                  <TouchableOpacity
                    style={{
                      width: Util.getWidth(40),
                      elevation: 5,
                      borderRadius: 20,
                      backgroundColor: "white",
                      marginBottom: 15,
                      alignContent: "center",
                      alignItems: "center",
                      paddingHorizontal: 10,
                      paddingVertical: 10,
                    }}
                    onPress={() => {
                      // navigation.toggleDrawer();
                      askLogout();
                    }}
                  >
                    <Text style={{ color: "black", textAlign: "center" }}>
                      Logout
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </BackgroundImage>
    </SafeAreaView>
  );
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

const styles = StyleSheet.create({
  scrollContainer: {
    // flexGrow: 1,
  },
  headerContainer: {
    paddingTop: verticalScale(60),
    alignItems: "center",
  },
  header: {
    ...Imp.GlobalStyle.fontRegular,
    ...Imp.GlobalStyle.fontS17,
    color: "white",
    fontWeight: "700",
  },
  whiteContainer: {
    backgroundColor: "white",
    borderTopLeftRadius: scale(30),
    borderTopRightRadius: scale(30),
    marginTop: verticalScale(40),
    paddingHorizontal: 0, // Removed horizontal padding
    paddingTop: 0, // Removed top padding
  },
  section: {
    marginBottom: verticalScale(30),
    paddingHorizontal: scale(15), // Added padding to sections instead
    paddingTop: verticalScale(20), // Added top padding to first section
  },
  sectionTitle: {
    ...Imp.GlobalStyle.fontRegular,
    ...Imp.GlobalStyle.fontS15,
    color: Imp.COLOR.EXTRA_COLORS.BLACK,
    marginBottom: verticalScale(5),
    fontWeight: "bold",
  },
  sectionSubtitle: {
    ...Imp.GlobalStyle.fontRegular,
    ...Imp.GlobalStyle.fontS14,
    color: "#666",
    marginBottom: verticalScale(15),
  },
  input: {
    backgroundColor: "white",
    marginBottom: verticalScale(5),
  },
  errorText: {
    ...Imp.GlobalStyle.fontRegular,
    fontSize: scale(11),
    color: "red",
    marginBottom: verticalScale(10),
    marginLeft: scale(5),
  },
  saveButton: {
    backgroundColor: Imp.COLOR.EXTRA_COLORS.ButtonColor,
    padding: scale(12),
    borderRadius: scale(5),
    alignItems: "center",
    alignSelf: "flex-end",
    width: scale(80),
    marginTop: verticalScale(10),
  },
  saveButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: scale(12),
  },
});

export default EditProfile;
