import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  ToastAndroid,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { scale, verticalScale } from "react-native-size-matters";
import BackgroundImage from "../component/Background/BackgroundImage";
import Nav from "../component/Nav/Nav";
import moment from "moment-timezone";
import { Imp } from "../BasicImport";
import { launchCamera } from "react-native-image-picker";
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import FastImage from "react-native-fast-image";
import { PermissionsAndroid, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";

const TaskRedoScreen = ({ route }) => {
  const navigation = useNavigation();
  const { taskId } = route.params;
  console.log(taskId);
  const [taskDetails, setTaskDetails] = useState(null);
  const [img, setImg] = useState([]);
  const [remark, setRemark] = useState("");
  const [supervisorRemark, setSupervisorRemark] = useState("");
  const [editRemark, setEditRemark] = useState(false);
  const [editSupervisorRemark, setEditSupervisorRemark] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (taskDetails) {
      setRemark(taskDetails.remark || "");
      setSupervisorRemark(taskDetails.supervisor_remark || "");
    }
  }, [taskDetails]);

  const getCompleteView = async () => {
    try {
      const queryParams = `${taskId}`;
      const fullUrl = `${Imp.Constant.GET_TASK_ACTIVITY}/${queryParams}`;

      Imp.Util.call_Get_by_Task_View(fullUrl, (response, success) => {
        if (success && response) {
          setTaskDetails(response.data || {});
        } else {
          setTaskDetails(null);
        }
      });
    } catch (error) {
      console.log("Error fetching tasks:", error?.message);
      setTaskDetails(null);
    }
  };

  useEffect(() => {
    getCompleteView();
  }, []);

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

  const redoTaskImage = async () => {
    try {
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
      navigation.navigate("Home");
      ToastAndroid.show("Submitted Successfully", ToastAndroid.SHORT);

      Imp.Util.call_Post_By_Redo_Activity(
        Imp.Constant.REDO_ACTIVITY_UPLOAD,
        payload,
        "multipart",
        (response, success) => {
          setLoading(false);
          if (success) {
            console.log("hii");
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
        }
      );
    } catch (error) {
      console.log("Error submitting data:", error?.message);
      setLoading(false);
      setImg([]);
    }
  };

  return (
    <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1E5948"
        translucent={true}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: "white" }}
      >
        <BackgroundImage>
          <View style={{ marginTop: 40, marginBottom: 60, width: "100%" }}>
            <Nav nav title={"Redo Task"} backgroundColor={"transparent"} />
          </View>
        </BackgroundImage>

        <View
          style={{
            flex: 1,
            width: "100%",
            backgroundColor: "white",
            borderTopEndRadius: scale(30),
            borderTopStartRadius: scale(30),
            marginTop: -30,
            paddingHorizontal: scale(15),
            justifyContent: "space-between",
          }}
        >
          <View>
            {taskDetails ? (
              <>
                <Text
                  style={[
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS14,
                    {
                      color: "black",
                      marginTop: 20,
                      alignSelf: "flex-end",
                    },
                  ]}
                >
                  {moment
                    .utc(taskDetails?.scheduled_at)
                    .local()
                    .format("DD-MM-YYYY")}
                </Text>
                <Text
                  style={[
                    styles.taskTitle,
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS17,
                    { marginBottom: 10 },
                  ]}
                >
                  {taskDetails.task.title}
                </Text>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={[
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                      { color: "grey", marginBottom: verticalScale(5) },
                    ]}
                  >
                    Scheduled At
                  </Text>
                  <Text
                    style={[
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                      { color: "grey", marginBottom: verticalScale(5) },
                    ]}
                  >
                    Completed At
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <View style={{ flexDirection: "row" }}>
                    <AntDesign
                      name={"clockcircleo"}
                      size={scale(15)}
                      color={"black"}
                      style={{
                        marginTop: scale(2),
                        marginRight: scale(8),
                      }}
                    />
                    <Text
                      style={[
                        styles.remarkText,
                        Imp.GlobalStyle.fontRegular,
                        Imp.GlobalStyle.fontS14,
                        { color: "black", marginBottom: 10 },
                      ]}
                    >
                      {moment
                        .utc(taskDetails?.scheduled_at)
                        .local()
                        .format("hh:mm A")}
                    </Text>
                  </View>

                  <View style={{ flexDirection: "row" }}>
                    <AntDesign
                      name={"clockcircleo"}
                      size={scale(15)}
                      color={"black"}
                      style={{
                        marginTop: scale(2),
                        marginRight: scale(8),
                      }}
                    />
                    <Text
                      style={[
                        styles.remarkText,
                        Imp.GlobalStyle.fontRegular,
                        Imp.GlobalStyle.fontS14,
                        { color: "black", marginBottom: 10 },
                      ]}
                    >
                      {moment
                        .utc(taskDetails?.completed_at)
                        .local()
                        .format("hh:mm A")}
                    </Text>
                  </View>
                </View>

                <View>
                  <Text
                    style={[
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                      { color: "grey" },
                    ]}
                  >
                    Completed By{" "}
                  </Text>

                  <Text
                    style={[
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                      { color: "black", marginBottom: 10 },
                    ]}
                  >
                    {taskDetails?.latest_status_log?.user?.name || "N/A"}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.remarkTitle,
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS15,
                  ]}
                >
                  Images
                </Text>
                <View style={styles.imageGallery}>
                  {taskDetails.activity_images?.map((imageData, index) => (
                    <View key={index} style={styles.imageBox}>
                      <Image
                        source={{
                          uri: `${imageData.image_url}`,
                        }}
                        style={styles.image}
                      />
                    </View>
                  ))}
                </View>
                <Text
                  style={[
                    styles.remarkTitle,
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS15,
                  ]}
                >
                  Redo Images
                </Text>
                <View>
                  <ScrollView
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                  >
                    <View style={styles.imageGalleryRedo}>
                      <TouchableOpacity
                        onPress={handleCapture}
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                          //   marginVertical: verticalScale(20),
                          backgroundColor: "lightgrey",
                          //   padding: scale(10),
                          borderRadius: scale(10),
                          width: scale(100),
                          height: scale(100),
                          borderRadius: 10,
                          margin: scale(5),
                        }}
                      >
                        <AntDesign
                          name="camera"
                          size={scale(40)}
                          color="grey"
                        />
                      </TouchableOpacity>
                      {img.length > 0
                        ? img.map((uri, index) => (
                            <View key={index} style={styles.imageWrapper}>
                              <FastImage
                                source={{ uri }}
                                style={styles.imageBox}
                              />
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
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <View
                    style={{
                      width: "100%",
                      marginBottom: scale(10),
                    }}
                  >
                    <Text
                      style={[
                        styles.remarkTitle,
                        Imp.GlobalStyle.fontRegular,
                        Imp.GlobalStyle.fontS15,
                      ]}
                    >
                      Remark
                    </Text>
                    {/* {editRemark ? ( */}
                    <TextInput
                      value={remark}
                      onChangeText={setRemark}
                      numberOfLines={4}
                      placeholder="Enter Manager Remark"
                      multiline={true}
                      textAlignVertical={"top"}
                      style={{
                        borderWidth: 1,
                        padding: 5,
                        borderColor: "grey",
                        borderRadius: 5,
                        color: "black",
                        width: "100%",
                      }}
                    />
                    {/* ) : (
                      <Text style={styles.remarkText}>{remark || "N/A"}</Text>
                    )} */}
                  </View>
                  {/* <TouchableOpacity onPress={() => setEditRemark(!editRemark)}>
                    <MaterialCommunityIcons
                      size={scale(18)}
                      color={"black"}
                      name={
                        editRemark
                          ? "check-circle-outline"
                          : "pencil-circle-outline"
                      }
                    />
                  </TouchableOpacity> */}
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <View
                    style={{
                      justifyContent: "space-between",
                      width: "100%",
                      marginBottom: scale(10),
                    }}
                  >
                    <Text
                      style={[
                        styles.remarkTitle,
                        Imp.GlobalStyle.fontRegular,
                        Imp.GlobalStyle.fontS15,
                      ]}
                    >
                      Supervisor Remark
                    </Text>
                    {/* {editSupervisorRemark ? ( */}
                    <TextInput
                      value={supervisorRemark}
                      onChangeText={setSupervisorRemark}
                      numberOfLines={4}
                      multiline={true}
                      textAlignVertical={"top"}
                      placeholder="Enter Supervisor Remark"
                      style={{
                        borderWidth: 1,
                        borderColor: "grey",
                        padding: 5,
                        borderRadius: 5,
                        color: "black",
                        width: "100%",
                      }}
                    />
                    {/* ) : (
                      <Text style={styles.remarkText}>
                        {supervisorRemark || "N/A"}
                      </Text>
                    )} */}
                  </View>
                  {/* <TouchableOpacity
                    onPress={() =>
                      setEditSupervisorRemark(!editSupervisorRemark)
                    }
                  >
                    <MaterialCommunityIcons
                      size={scale(18)}
                      color={"black"}
                      name={
                        editSupervisorRemark
                          ? "check-circle-outline"
                          : "pencil-circle-outline"
                      }
                    />
                  </TouchableOpacity> */}
                </View>
              </>
            ) : (
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  marginVertical: scale(50),
                }}
              >
                <ActivityIndicator size="large" color="#0000ff" />
              </View>
            )}
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginVertical: scale(10),
          marginHorizontal: scale(15),
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.navigate("Home")}
          style={{
            borderWidth: 1,
            padding: scale(10),
            borderRadius: scale(8),
            borderColor: "grey",
          }}
        >
          <Text
            style={[
              Imp.GlobalStyle.fontRegular,
              Imp.GlobalStyle.fontS15,
              { marginHorizontal: scale(30), color: "black" },
            ]}
          >
            cancel
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={redoTaskImage}
          style={{
            borderWidth: 1,
            padding: scale(10),
            borderRadius: scale(8),
            backgroundColor: "#070B1F",
          }}
        >
          <Text
            style={[
              Imp.GlobalStyle.fontRegular,
              Imp.GlobalStyle.fontS15,
              { marginHorizontal: scale(30), color: "white" },
            ]}
          >
            Redo Done
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TaskRedoScreen;

const styles = StyleSheet.create({
  taskTitle: {
    fontWeight: "bold",
    marginTop: 10,
    color: "black",
  },
  taskDescription: {
    fontSize: scale(14),
    marginBottom: verticalScale(20),
  },
  remarkTitle: {
    // fontWeight: "bold",
    color: "grey",
    marginBottom: verticalScale(5),
  },
  remarkText: {
    fontSize: scale(14),
    marginBottom: verticalScale(15),
  },
  imageGallery: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    marginBottom: verticalScale(10),
  },
  imageBox: {
    width: scale(100),
    height: scale(100),
    borderRadius: 10,
    margin: scale(5),
    overflow: "hidden",
  },
  image: {
    width: scale(100),
    height: scale(100),
    borderRadius: 10,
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
  imageGalleryRedo: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: verticalScale(10),
  },
});
