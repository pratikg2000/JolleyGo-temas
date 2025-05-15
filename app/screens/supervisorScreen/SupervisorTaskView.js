import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  ToastAndroid,
  FlatList,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { scale, verticalScale } from "react-native-size-matters";
import BackgroundImage from "../../component/Background/BackgroundImage";
import Nav from "../../component/Nav/Nav";
import moment from "moment-timezone";
import { Imp } from "../../BasicImport";
import AntDesign from "react-native-vector-icons/AntDesign";
import { constants } from "../../values/strings";
import { useNavigation } from "@react-navigation/native";
import ImageViewing from "react-native-image-viewing";
import Animated from "react-native-reanimated";

const SupervisorTaskView = ({ route }) => {
  const navigation = useNavigation();
  const { taskId } = route.params;
  const [taskDetails, setTaskDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [visible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  const handleButtonPress = async (actionType) => {
    setLoading(true);
    try {
      const payload = {
        activity_id: taskId,
        type: actionType,
      };
      navigation.navigate("Supervisor");
      Imp.Util.call_Post_By_Activity_Status(
        Imp.Constant.UPDATE_ACTIVITY_STATUS,
        payload,
        "multipart",
        (response, success) => {
          if (success) {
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
    } catch (error) {
      console.log("Error fetching tasks:", error?.message);
      setLoading(false);
    }
  };

  // const renderImage = ({ item, index }) => (
  //   <TouchableOpacity
  //     onPress={() => {
  //       setCurrentIndex(index);
  //       setIsVisible(true);
  //     }}
  //     style={styles.imageBox}
  //   >
  //     <Image source={{ uri: item.image_url }} style={styles.image} />
  //   </TouchableOpacity>
  // );

  const isToday = (someDate) => {
    const taskDate = new Date(someDate);
    const today = new Date();

    return (
      taskDate.getDate() === today.getDate() &&
      taskDate.getMonth() === today.getMonth() &&
      taskDate.getFullYear() === today.getFullYear()
    );
  };

  const renderImage = ({ item, index }) => {
    if (item.type === "redo") {
      return (
        <TouchableOpacity
          onPress={() => {
            setCurrentIndex(index);
            setIsVisible(true);
          }}
          style={[styles.imageBox]}
        >
          <Image source={{ uri: item.image_url }} style={styles.image} />
        </TouchableOpacity>
      );
    }
    return null;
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
            paddingHorizontal: scale(13),
            justifyContent: "space-between",
          }}
        >
          <View style={{ flex: 1 }}>
            {taskDetails ? (
              <>
                <View style={{}}>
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
                            {taskDetails?.latest_status_log?.user?.name ||
                              "N/A"}
                          </Text>
                        </>
                      )}
                    </View>
                    <View style={{ width: "50%" }}>
                      {taskDetails?.latest_redo_status_log?.user?.username && (
                        <View style={{ alignSelf: "flex-end" }}>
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
                  {taskDetails.activity_images?.filter(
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
                  )}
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
                        Imp.GlobalStyle.fontRegular,
                        Imp.GlobalStyle.fontS15,
                        { marginTop: 20, color: "grey" },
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

                  <Text
                    style={[
                      styles.remarkTitle,
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                      { marginTop: 10 },
                    ]}
                  >
                    Remark
                  </Text>
                  <Text style={styles.remarkText}>
                    {taskDetails.remark || "N/A"}
                  </Text>

                  <Text
                    style={[
                      styles.remarkTitle,
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS15,
                      { marginTop: 10 },
                    ]}
                  >
                    Supervisor Remark
                  </Text>
                  <Text style={styles.remarkText}>
                    {taskDetails.supervisor_remark || "N/A"}
                  </Text>
                </View>
              </>
            ) : (
              <View>
                <ActivityIndicator size={"large"} color={"blue"} />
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
        {/* {taskDetails?.activity_images &&
          taskDetails.activity_images.map((img, index) => (
            <Animated.Image
              key={index}
              source={{ uri: img.image_url }} // Use a single image URL
              style={{ width: 300, height: 300 }}
              sharedTransitionTag={`image-${index}`} // Unique tag for each image
            />
          ))} */}
      </ScrollView>

      {taskDetails &&
      isToday(taskDetails?.scheduled_at) &&
      taskDetails.redo === 1 &&
      taskDetails.reviewed === 0 &&
      taskDetails.latest_redo_status_log !== null ? (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: scale(15),
            marginVertical: 10,
          }}
        >
          <TouchableOpacity
            style={{
              borderWidth: 1,
              backgroundColor: "#070B1F",
              padding: scale(10),
              borderRadius: scale(8),
            }}
          >
            <Text
              style={[
                Imp.GlobalStyle.fontRegular,
                Imp.GlobalStyle.fontS15,
                { marginHorizontal: scale(30), color: "white" },
              ]}
            >
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleButtonPress("reviewed")}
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
              Reviewed
            </Text>
          </TouchableOpacity>
        </View>
      ) : taskDetails &&
        isToday(taskDetails?.scheduled_at) &&
        taskDetails.reviewed === 0 &&
        taskDetails.status == "completed" ? (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: scale(15),
            marginVertical: 10,
          }}
        >
          <TouchableOpacity
            onPress={() => handleButtonPress("redo")}
            style={{
              borderWidth: 1,
              backgroundColor: "#070B1F",
              padding: scale(10),
              borderRadius: scale(8),
            }}
          >
            <Text
              style={[
                Imp.GlobalStyle.fontRegular,
                Imp.GlobalStyle.fontS15,
                { marginHorizontal: scale(30), color: "white" },
              ]}
            >
              Redo
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleButtonPress("reviewed")}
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
              Reviewed
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

export default SupervisorTaskView;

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
    // marginBottom: verticalScale(5),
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
});
