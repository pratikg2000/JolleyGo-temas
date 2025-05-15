import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  StatusBar,
  ActivityIndicator,
  TextInput,
  ToastAndroid,
  FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { scale, verticalScale } from "react-native-size-matters";
import BackgroundImage from "../component/Background/BackgroundImage";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Nav from "../component/Nav/Nav";
import moment from "moment-timezone";
import { Imp } from "../BasicImport";
import AntDesign from "react-native-vector-icons/AntDesign";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import ImageViewing from "react-native-image-viewing";

const TaskScreen = ({ route }) => {
  const navigation = useNavigation();
  const { taskId } = route.params;
  const [taskDetails, setTaskDetails] = useState(null);
  const [remark, setRemark] = useState("");
  const [supervisorRemark, setSupervisorRemark] = useState("");
  const [editRemark, setEditRemark] = useState(true);
  const [editSupervisorRemark, setEditSupervisorRemark] = useState(true);
  const [Loading, setLoading] = useState(false);
  const [visible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const isToday = (someDate) => {
    const taskDate = new Date(someDate);
    const today = new Date();

    return (
      taskDate.getDate() === today.getDate() &&
      taskDate.getMonth() === today.getMonth() &&
      taskDate.getFullYear() === today.getFullYear()
    );
  };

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

  useEffect(() => {
    if (taskDetails) {
      setRemark(taskDetails.remark || "");
      setSupervisorRemark(taskDetails.supervisor_remark || "");
    }
  }, [taskDetails]);

  const handleButtonPress = async () => {
    setLoading(true);

    try {
      const payload = {
        activity_id: taskId,
        remark: remark,
        supervisor_remark: supervisorRemark,
      };

      console.log("Payload:", payload);
      console.log("API URL:", Imp.Constant.UPDATE_REMARK);

      Imp.Util.Call_Post_Update_Activity(
        Imp.Constant.UPDATE_REMARK,
        payload,
        (response, success) => {
          console.log("Callback triggered:", { response, success });
          setLoading(false);

          if (success) {
            ToastAndroid.show("Submitted Successfully", ToastAndroid.SHORT);
            navigation.navigate("Home");
          } else {
            ToastAndroid.show(
              response?.message || "Something went wrong",
              ToastAndroid.SHORT
            );
          }
        }
      );
    } catch (error) {
      console.log("Exception in handleButtonPress:", error?.message);
      setLoading(false);
      ToastAndroid.show("An error occurred", ToastAndroid.SHORT);
    }
  };

  const renderImage = ({ item, index }) => {
    if (item.type === "redo") {
      return (
        <TouchableOpacity
          onPress={() => {
            setCurrentIndex(index);
            setIsVisible(true);
          }}
          style={[styles.imageBox, { marginTop: 20 }]} // Adjust the top margin for redo image
        >
          <Image source={{ uri: item.image_url }} style={styles.image} />
        </TouchableOpacity>
      );
    }
    return null; // Do not render the completed image here
  };

  const renderCompletedImage = ({ item, index }) => {
    if (item.type === "completed") {
      return (
        <TouchableOpacity
          onPress={() => {
            setCurrentIndex(index);
            setIsVisible(true);
          }}
          style={styles.imageBox}
        >
          <Image source={{ uri: item.image_url }} style={styles.image} />
        </TouchableOpacity>
      );
    }
    return null;
  };
  return (
    <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: "white" }}
      >
        <StatusBar
          barStyle="light-content"
          backgroundColor="#1E5948"
          translucent={true}
        />
        <BackgroundImage>
          <View style={{ marginTop: 40, marginBottom: 60, width: "100%" }}>
            <Nav nav title={"Task View"} backgroundColor={"transparent"} />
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
                      // marginBottom: 10,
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
                    {/* <Text>{taskDetails.completed_at}</Text> */}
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
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <View style={{ width: "45%" }}>
                    {taskDetails?.latest_status_log?.user?.name && (
                      <>
                        <Text
                          style={[
                            Imp.GlobalStyle.fontRegular,
                            Imp.GlobalStyle.fontS15,
                            { color: "grey" },
                          ]}
                        >
                          Completed By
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
                      </>
                    )}
                  </View>
                  <View style={{ width: "50%" }}>
                    {taskDetails?.latest_redo_status_log?.user?.username && (
                      <View>
                        <Text
                          style={[
                            Imp.GlobalStyle.fontRegular,
                            Imp.GlobalStyle.fontS15,
                            { color: "grey" },
                          ]}
                        >
                          Redo By
                        </Text>

                        <Text
                          style={[
                            Imp.GlobalStyle.fontRegular,
                            Imp.GlobalStyle.fontS15,
                            { color: "black", marginBottom: 10 },
                          ]}
                        >
                          {taskDetails?.latest_redo_status_log?.user
                            ?.username || "N/A"}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
                {taskDetails?.latest_status_log?.user?.name && (
                  <View>
                    <Text
                      style={[
                        Imp.GlobalStyle.fontRegular,
                        Imp.GlobalStyle.fontS15,
                        { color: "grey" },
                      ]}
                    >
                      Reviewed By
                    </Text>

                    <Text
                      style={[
                        Imp.GlobalStyle.fontRegular,
                        Imp.GlobalStyle.fontS15,
                        { color: "black", marginBottom: 10 },
                      ]}
                    >
                      {taskDetails?.latest_reviewed_status_log?.user
                        ?.username || "N/A"}
                    </Text>
                  </View>
                )}
                <Text
                  style={[
                    styles.remarkTitle,
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS15,
                  ]}
                >
                  Images
                </Text>
                {/* <View style={styles.imageGallery}>
                  <ScrollView
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                  >
                    {taskDetails.activity_images?.type?.==="completed"((imageData, index) => (
                      <View key={index} style={styles.imageBox}>
                        <Image
                          source={{
                            uri: `${imageData.image_url}`,
                          }}
                          style={styles.image}
                        />
                      </View>
                    ))}
                  </ScrollView>
                </View> */}
                {/* <View style={styles.imageGallery}>
                  <ScrollView
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                  >
                    {taskDetails.activity_images?.filter(
                      (imageData) => imageData.type === "completed"
                    ).length > 0
                      ? taskDetails.activity_images
                          .filter((imageData) => imageData.type === "completed")
                          .map((imageData, index) => (
                            <View key={index} style={styles.imageBox}>
                              <Image
                                source={{
                                  uri: `${imageData.image_url}`,
                                }}
                                style={styles.image}
                              />
                            </View>
                          ))
                      : null}
                  </ScrollView>
                </View>
                {taskDetails.activity_images?.filter(
                  (imageData) => imageData.type === "redo"
                ).length > 0 && (
                  <Text
                    style={[
                      styles.remarkTitle,
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                    ]}
                  >
                    Redo Image
                  </Text>
                )}
                <View style={styles.imageGallery}>
                  <ScrollView
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                  >
                    {taskDetails.activity_images
                      ?.filter((imageData) => imageData.type === "redo")
                      .map((imageData, index) => (
                        <View key={index} style={styles.imageBox}>
                          <Image
                            source={{
                              uri: `${imageData.image_url}`,
                            }}
                            style={styles.image}
                          />
                        </View>
                      ))}
                  </ScrollView>
                </View> */}

                {/* {taskDetails.activity_images?.filter(
                  (imageData) => imageData.type === "completed"
                ).length > 0 && (
                  <Text
                    style={[
                      styles.remarkTitle,
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                    ]}
                  >
                    Image
                  </Text>
                )} */}
                <FlatList
                  data={taskDetails.activity_images.filter(
                    (item) => item.type === "completed"
                  )}
                  renderItem={renderCompletedImage}
                  keyExtractor={(item, index) => index.toString()}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                />
                {taskDetails.activity_images?.filter(
                  (imageData) => imageData.type === "redo"
                ).length > 0 && (
                  <Text
                    style={[
                      styles.remarkTitle,
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                    ]}
                  >
                    Redo Image
                  </Text>
                )}
                <FlatList
                  data={taskDetails.activity_images}
                  renderItem={renderImage}
                  keyExtractor={(item, index) => index.toString()}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                />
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
                      Remark
                    </Text>
                    {editRemark ? (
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
                    ) : (
                      <Text style={styles.remarkText}>{remark || "N/A"}</Text>
                    )}
                  </View>
                  <TouchableOpacity onPress={() => setEditRemark(!editRemark)}>
                    {/* <MaterialCommunityIcons
                      size={scale(18)}
                      color={"black"}
                      name={
                        editRemark
                          ? "check-circle-outline"
                          : "pencil-circle-outline"
                      }
                    /> */}
                  </TouchableOpacity>
                </View>
                {/* <Text
                  style={[
                    styles.remarkTitle,
                    Imp.GlobalStyle.fontRegular,
                    Imp.GlobalStyle.fontS15,
                  ]}
                >
                  Supervisor Remark:
                </Text>
                <Text style={styles.remarkText}>
                  {taskDetails.supervisor_remark || "N/A"}
                </Text> */}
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
                    {editSupervisorRemark ? (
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
                    ) : (
                      <Text style={styles.remarkText}>
                        {supervisorRemark || "N/A"}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={() =>
                      setEditSupervisorRemark(!editSupervisorRemark)
                    }
                  >
                    {/* <MaterialCommunityIcons
                      size={scale(18)}
                      color={"black"}
                      name={
                        editSupervisorRemark
                          ? "check-circle-outline"
                          : "pencil-circle-outline"
                      }
                    /> */}
                  </TouchableOpacity>
                </View>
                {/* <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: scale(20),
                    marginTop: scale(10),
                  }}
                >
                  <TouchableOpacity
                    style={{
                      borderWidth: 1,
                      padding: scale(10),
                      borderRadius: scale(8),
                    }}
                    onPress={() => navigation.goBack()}
                  >
                    <Text
                      style={[
                        Imp.GlobalStyle.fontRegular,
                        Imp.GlobalStyle.fontS15,
                        { marginHorizontal: scale(30), color: "black" },
                      ]}
                    >
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleButtonPress}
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
                      Update
                    </Text>
                  </TouchableOpacity>
                </View> */}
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
        {taskDetails?.activity_images && (
          <ImageViewing
            images={taskDetails.activity_images.map((img) => ({
              uri: img.image_url,
            }))}
            imageIndex={currentIndex}
            visible={visible}
            onRequestClose={() => setIsVisible(false)}
            onChange={setCurrentIndex}
          />
        )}
      </ScrollView>
      {isToday(taskDetails?.scheduled_at) && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: scale(20),
            marginTop: scale(10),
            marginHorizontal: scale(15),
          }}
        >
          <TouchableOpacity
            style={{
              borderWidth: 1,
              padding: scale(10),
              borderRadius: scale(8),
              borderColor: "grey",
            }}
            onPress={() => navigation.goBack()}
          >
            <Text
              style={[
                Imp.GlobalStyle.fontRegular,
                Imp.GlobalStyle.fontS15,
                { marginHorizontal: scale(30), color: "black" },
              ]}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleButtonPress}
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
              Update
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default TaskScreen;

const styles = StyleSheet.create({
  taskTitle: {
    fontWeight: "bold",
    marginTop: 5,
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
  section: {
    marginRight: scale(20),
  },
  sectionTitle: {
    fontWeight: "bold",
    fontSize: scale(16),
    color: "black",
    marginBottom: verticalScale(5),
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
});
