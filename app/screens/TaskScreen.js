import {
  Image,
  PermissionsAndroid,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  StatusBar,
} from "react-native";
import React, { useState } from "react";
import CustomStatusBar from "../component/CustomStatusBar";
import { Imp } from "../BasicImport";
import InputField from "../component/Input/InputField";
import { ActionButton } from "../component/Button";
import { useNavigation, useRoute } from "@react-navigation/native";
import { scale, verticalScale } from "react-native-size-matters";
import { launchCamera } from "react-native-image-picker";
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import NetInfo from "@react-native-community/netinfo";
import { Dropdown } from "react-native-element-dropdown";
import DropDownRemark from "../component/DropDown/DropDownRemark";
import BackgroundImage from "../component/Background/BackgroundImage";
import Nav from "../component/Nav/Nav";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
const TaskScreen = ({ route }) => {
  const { taskId, taskName, taskTime, taskIndex } = route.params;
  const userDetails = useSelector((state) => state.auth.userDetails);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  // const [data, setData] = useState([
  //   { label: "Excellent ✔", value: "Excellent ✔" },
  //   { label: "Good 😊", value: "Good 😊" },
  //   { label: "Average 😐", value: "Average 😐" },
  //   { label: "Poor 😕", value: "Poor 😕" },
  //   { label: "Very Poor 😞", value: "Very Poor 😞" },
  //   {
  //     label: "➕ Custom Remark",
  //     value: "custom",
  //     color: "orange",
  //     fontSize: 18,
  //   },
  // ]);
  const [img, setImg] = useState([]);
  const [remark, setRemark] = useState(null);
  const [supervisorRemark, setSupervisorRemark] = useState(null);
  const [loading, setLoading] = useState(false);

  const isToday = (someDate) => {
    const taskDate = new Date(someDate);
    const today = new Date();

    return (
      taskDate.getDate() === today.getDate() &&
      taskDate.getMonth() === today.getMonth() &&
      taskDate.getFullYear() === today.getFullYear()
    );
  };

  const requestCameraPermission = async () => {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: "Camera Permissions",
          message: "App needs access to your camera",
          buttonNeutral: "Ask Me Later",
          buttonPositive: "Ok",
          buttonNegative: "Cancel",
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const handleCapture = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      console.log("Camera Permission denied");
      return;
    }
    launchCamera(
      {
        mediaType: "photo",
        cameraType: "back",
        saveToPhotos: true,
        quality: 0.5,
        includeBase64: false,
        maxWidth: 800,
        maxHeight: 800,
      },
      (response) => {
        if (response.didCancel) {
          console.log("User cancelled camera");
        } else if (response.errorCode) {
          console.log("Camera error: ", response.errorMessage);
        } else if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri;
          setImg((prev) => [...prev, uri]);
        }
      }
    );
  };

  const handleDeleteImage = (index) => {
    const newImages = [...img];
    newImages.splice(index, 1);
    setImg(newImages);
  };

  const SubmitData = async () => {
    try {
      if (img.length === 0) return;
      const activity_id = taskId;
      const supervisor_remark = supervisorRemark;

      const payload = new FormData();
      payload.append("activity_id", activity_id);
      payload.append("remark", remark);
      payload.append("supervisor_remark", supervisor_remark);

      img.forEach((imageUri, index) => {
        const uriParts = imageUri.split(".");
        const fileType = uriParts[uriParts.length - 1];

        const fixedUri = imageUri.startsWith("file://")
          ? imageUri
          : "file://" + imageUri;

        payload.append("images[]", {
          uri: fixedUri,
          type: `image/${fileType}`,
          name: `image${index + 1}.${fileType}`,
        });
      });

      payload._parts.forEach(([key, value]) => {
        console.log(`${key}:`, value);
      });

      setLoading(true);

      ToastAndroid.show("Submitted Successfully", ToastAndroid.SHORT);
      Imp.Util.call_Get_by_URI_Task(
        Imp.Constant.ACTIVITY_UPLOAD,
        payload,
        "multipart",
        (response, success) => {
          setLoading(false);
          if (success) {
            console.log(
              "Submission Successful, Response:",
              JSON.stringify(response)
            );

            setImg([]);
          } else {
            console.log(
              "Submission Failed, Response:",
              JSON.stringify(response)
            );
            console.log("hiii");

            ToastAndroid.show(
              response?.message || "Something went wrong",
              ToastAndroid.SHORT
            );
          }
        },
        dispatch,
        navigation
      );
      setTimeout(() => {
        navigation.navigate("Home");
      }, 2000);
    } catch (error) {
      console.log("Error submitting data:", error?.message);
      setLoading(false);
      setImg([]);
    }
  };

  const Name = userDetails.user.username;
  return (
    <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: "white", paddingBottom: 100 }}
      >
        <StatusBar
          barStyle="light-content"
          backgroundColor="#1E5948"
          translucent={true}
        />
        <BackgroundImage>
          <View style={{ marginTop: 40, width: "100%" }}>
            <Nav nav title={"Task"} backgroundColor={"transparent"} />
          </View>
          <View
            style={{
              flex: 1,
              width: "100%",
              backgroundColor: "white",
              borderTopEndRadius: scale(30),
              borderTopStartRadius: scale(30),
              marginTop: verticalScale(40),
            }}
          >
            <View
              style={{
                // marginHorizontal: scale(15),
                // marginTop: verticalScale(40),
                flex: 1,
                backgroundColor: "white",
                justifyContent: "space-between",
                borderTopEndRadius: scale(30),
                borderTopStartRadius: scale(30),
              }}
            >
              <View style={{ marginHorizontal: scale(13) }}>
                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS14,
                    {
                      color: "black",
                      marginBottom: 5,
                      marginTop: 20,
                      alignSelf: "flex-end",
                    },
                  ]}
                >
                  {moment.utc(taskTime).local().format("DD-MM-YYYY")}
                </Text>

                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS17,
                    { color: "black", fontWeight: "700" },
                  ]}
                >
                  {taskName}
                </Text>
              </View>
              <View
                style={{
                  marginHorizontal: 15,
                  flexDirection: "row",
                  marginTop: 10,
                }}
              >
                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS14,
                    {
                      color: "grey",
                      marginBottom: 5,
                      // alignSelf: "flex-end",
                    },
                  ]}
                >
                  Scheduled At :
                </Text>
                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS14,
                    {
                      color: "black",
                      marginBottom: 5,
                      marginLeft: 5,
                      // alignSelf: "flex-end",
                    },
                  ]}
                >
                  {moment.utc(taskTime).local().format("hh:mm A")}
                </Text>
              </View>
              <View style={{ marginHorizontal: scale(13) }}>
                <ScrollView
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  scrollEnabled={img.length > 1}
                  bounces={false}
                  overScrollMode="never"
                >
                  <View style={styles.imageGallery}>
                    <TouchableOpacity
                      onPress={handleCapture}
                      style={{
                        alignItems: "center",
                        // marginVertical: verticalScale(20),
                        backgroundColor: "lightgrey",
                        padding: scale(10),
                        borderRadius: scale(10),
                        width: scale(100),
                        height: scale(100),
                        borderRadius: 10,
                        margin: scale(5),
                        justifyContent: "center",
                      }}
                    >
                      <AntDesign name="camera" size={scale(40)} color="grey" />
                    </TouchableOpacity>
                    {img.length > 0
                      ? img.map((uri, index) => (
                          <View key={index} style={styles.imageWrapper}>
                            <Image source={{ uri }} style={styles.imageBox} />
                            <TouchableOpacity
                              style={styles.deleteIcon}
                              onPress={() => handleDeleteImage(index)}
                            >
                              <MaterialCommunityIcons
                                name="delete-circle"
                                size={scale(20)}
                                color="grey"
                              />
                            </TouchableOpacity>
                          </View>
                        ))
                      : null}
                  </View>
                </ScrollView>

                {/* 
                drop down list for the manager
                <DropDownRemark
              onValueChange={setRemark}
              dropdownPosition={"bottom"}
            /> */}
                <View>
                  <Text
                    style={[
                      { color: "black" },
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS16,
                    ]}
                  >
                    Remark
                  </Text>
                  <TextInput
                    onChangeText={setRemark}
                    value={remark}
                    numberOfLines={4}
                    multiline={true}
                    textAlignVertical={"top"}
                    style={{
                      borderWidth: 1,
                      borderRadius: scale(6),
                      marginTop: scale(5),
                    }}
                    placeholder=" Remark"
                  />
                </View>
                <View style={{ marginVertical: 20 }}>
                  <Text
                    style={[
                      { color: "black" },
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS16,
                    ]}
                  >
                    Supervisor Remark
                  </Text>
                  <TextInput
                    onChangeText={setSupervisorRemark}
                    value={supervisorRemark}
                    numberOfLines={4}
                    multiline={true}
                    textAlignVertical={"top"}
                    style={{
                      borderWidth: 1,
                      borderRadius: scale(6),
                      marginTop: scale(5),
                    }}
                    placeholder=" Remark"
                  />
                </View>
              </View>
            </View>
          </View>
        </BackgroundImage>
      </ScrollView>
      {isToday(taskTime) && (
        <View
          style={{
            marginBottom: verticalScale(20),
            marginHorizontal: scale(13),
          }}
        >
          <ActionButton
            label="Submit"
            onPress={SubmitData}
            width="100%"
            height={50}
            disabled={img.length === 0}
            borderRadius={scale(10)}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default TaskScreen;

const styles = StyleSheet.create({
  imageGallery: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: verticalScale(10),
  },
  imageBox: {
    width: scale(100),
    height: scale(100),
    borderRadius: 10,
    margin: scale(5),
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(15),
  },
  captureButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#070B1F",
    padding: scale(10),
    borderRadius: scale(8),
    flex: 1,
    justifyContent: "center",
  },
  captureText: {
    color: "white",
    marginLeft: scale(8),
  },
  imageWrapper: {
    position: "relative",
    marginRight: scale(10),
  },
  deleteIcon: {
    position: "absolute",
    top: scale(7),
    right: scale(7),
    backgroundColor: "white",
    borderRadius: scale(20),
    padding: scale(2),
    zIndex: 1,
  },
  dropdown: {
    height: verticalScale(50),
    borderColor: "lightgrey",
    borderWidth: scale(1),
    borderRadius: scale(8),
    paddingHorizontal: scale(10),
    marginBottom: verticalScale(10),
  },
});
