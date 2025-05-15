import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
  FlatList,
  StatusBar,
  Animated,
} from "react-native";
import { Imp } from "../../BasicImport";
import { useDispatch, useSelector } from "react-redux";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import AntDesign from "react-native-vector-icons/AntDesign";
import Entypo from "react-native-vector-icons/Entypo";
import { scale, verticalScale } from "react-native-size-matters";
import moment from "moment";
import Last30DaysSelector from "../../component/Date/Last30DaysSelector";
import BackgroundImage from "../../component/Background/BackgroundImage";
import {
  removeToken,
  removeUserDetails,
  resetState,
} from "../../redux/slices/authSlice";
import store from "../../redux/store/store";
// import TabScreen from "../navigation/DashboardTopTab";

const SupervisorDashboard = (props) => {
  const selectedOutlet = useSelector((state) => state.auth.selectedOutlet);
  const userDetails = useSelector((state) => state.auth.userDetails);
  const outletid = selectedOutlet.id;
  const name = selectedOutlet.name;
  const [taskList, setTaskList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const [selectedDate, setSelectedDate] = useState(null);

  const flatListRef = useRef(null);

  const handleSelectDate = (date) => {
    setSelectedDate(date);
  };

  useEffect(() => {
    if (selectedDate) {
      fetchTaskList();
    }
  }, [selectedDate, outletid]);

  useFocusEffect(
    React.useCallback(() => {
      fetchTaskList();
    }, [selectedDate, outletid])
  );

  const fetchTaskList = async () => {
    try {
      if (!selectedDate) return;
      setLoading(true);
      setTaskList([]);
      const type = `${type}`;
      const formattedDate = moment(selectedDate).format("YYYY-MM-DD");
      const queryParams = `${outletid}/${formattedDate}/${type}`;
      const fullUrl = `${Imp.Constant.GET_ACTIVITY_LIST}/${queryParams}`;

      console.log("fullUrl", fullUrl);
      Imp.Util.call_Get_by_URI(fullUrl, (response, success) => {
        if (success && response) {
          if (response?.message === "Unauthenticated") {
            store.dispatch(logout());
            navigation.reset({
              index: 0,
              routes: [{ name: "Login" }],
            });
            return;
          }
          const taskLists = response.data || [];
          setTaskList(taskLists);
        } else {
          setTaskList([]);
        }
        setLoading(false);
      });
    } catch (error) {
      console.log("Error fetching tasks:", error?.message);
      setLoading(false);
      setTaskList([]);
    }
  };

  // const fetchTaskList = async () => {
  //   try {
  //     if (!selectedDate) return;

  //     setLoading(true);
  //     setTaskList([]);
  //     const type = `${type}`;
  //     const formattedDate = moment(selectedDate).format("YYYY-MM-DD");
  //     const queryParams = `${outletid}/${formattedDate}/${type}`;
  //     const fullUrl = `${Imp.Constant.GET_ACTIVITY_LIST}/${queryParams}`;

  //     console.log("fullUrl", fullUrl);

  //     Imp.Util.call_Get_by_URI(fullUrl, (response, success) => {
  //       console.log("response", response);
  //       const isUnauthorized =
  //         response?.status === 401 ||
  //         response?.message === "Unauthenticated" ||
  //         response === "Unauthenticated";

  //       if (isUnauthorized) {
  //         console.log("HELLO");
  //         Imp.Util.call_Post_by_URI(Imp.Constant.LOG_OUT, {}, () => {
  //           dispatch(removeUserDetails(""));
  //           dispatch(resetState());
  //           store.dispatch(logout());
  //           navigation.reset({
  //             index: 1,
  //             routes: [{ name: "Login" }],
  //           });
  //         });

  //         setLoading(false);
  //         return;
  //       }

  //       if (success && response) {
  //         const taskLists = response.data || [];
  //         setTaskList(taskLists);
  //       } else {
  //         setTaskList([]);
  //       }

  //       setLoading(false);
  //     });
  //   } catch (error) {
  //     console.log("Error fetching tasks:", error?.message);
  //     setLoading(false);
  //     setTaskList([]);
  //   }
  // };
  console.log("resetState", resetState, userDetails);

  const taskView = (id, title, scheduled_times) => {
    navigation.navigate("SupervisorTaskView", {
      taskId: id,
      taskName: title,
      taskTime: scheduled_times,
    });
    console.log(id, title, scheduled_times);
  };

  const SkeletonItem = () => (
    <Animated.View style={[styles.skeletonItem]}>
      <View style={styles.skeletonLine} />
      <View style={[styles.skeletonLine, { width: "70%" }]} />
      <View style={[styles.skeletonLine, { width: "50%", marginTop: 10 }]} />
    </Animated.View>
  );

  const SkeletonLoader = () => (
    <View style={styles.skeletonContainer}>
      {[...Array(5)].map((_, index) => (
        <SkeletonItem key={index} />
      ))}
    </View>
  );

  const renderTaskItem = useMemo(() => {
    return ({ item, index }) => (
      <View
        style={{
          backgroundColor: "#f2f2f2",
          flex: 1,
          borderTopStartRadius: index === 0 ? 30 : 0,
          borderTopEndRadius: index === 0 ? 30 : 0,
          height: "100%",
          marginTop: -50,
        }}
      >
        {item.status === "pending" && item.completed_at === null ? (
          <TouchableOpacity
            // onPress={(index) =>
            //   taskView(item.id, item?.task?.title, item?.task?.scheduled_times)
            // }
            style={styles.taskBox}
          >
            <View>
              <Text
                numberOfLines={2}
                ellipsizeMode="tail"
                style={[
                  styles.taskTitle,
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontS16,
                ]}
              >
                {item?.task?.title}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <View style={{ flexDirection: "row" }}>
                  <AntDesign
                    name={"clockcircleo"}
                    size={scale(15)}
                    color={"grey"}
                    style={{ marginVertical: scale(6) }}
                  />
                  <Text
                    style={[
                      styles.taskTime,
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS14,
                      { marginLeft: scale(5) },
                    ]}
                  >
                    {moment(item?.scheduled_at).format("hh:mm A")}
                  </Text>
                </View>

                <View style={{ flexDirection: "row" }}>
                  {item?.completed_at ? (
                    <>
                      <AntDesign
                        name="clockcircleo"
                        size={scale(15)}
                        color="grey"
                        style={{ marginVertical: scale(6) }}
                      />
                      <Text
                        style={[
                          styles.taskTime,
                          Imp.GlobalStyle.fontRegular,
                          Imp.GlobalStyle.fontS14,
                          { marginLeft: scale(5) },
                        ]}
                      >
                        {moment(item.completed_at).format("hh:mm A")}
                      </Text>
                    </>
                  ) : null}
                </View>
              </View>

              <View>
                {Array.isArray(item.status_tags) &&
                  item.status_tags.length > 0 && (
                    <View style={{ flexDirection: "row" }}>
                      {item.status_tags.map((tag, i) => (
                        <View
                          key={i}
                          style={[
                            {
                              backgroundColor: `#${tag.color}`,
                              flexDirection: "row",
                              borderWidth: 1,
                              borderRadius: scale(5),
                              // width: scale(80),
                              borderColor: "lightgrey",
                              marginRight: scale(5),
                              padding: 5,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Imp.GlobalStyle.fontRegular,
                              Imp.GlobalStyle.fontS12,
                              { color: "black" },
                            ]}
                          >
                            {tag.name}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
              </View>
              <View style={{ flexDirection: "row" }}></View>
            </View>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={(index) =>
              taskView(item.id, item?.task?.title, item?.task?.scheduled_times)
            }
            style={styles.taskBox}
          >
            <View>
              <Text
                numberOfLines={2}
                ellipsizeMode="tail"
                style={[
                  styles.taskTitle,
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontS16,
                ]}
              >
                {item?.task?.title}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <View style={{ flexDirection: "row" }}>
                  <AntDesign
                    name={"clockcircleo"}
                    size={scale(15)}
                    color={"grey"}
                    style={{ marginVertical: scale(6) }}
                  />
                  <Text
                    style={[
                      styles.taskTime,
                      Imp.GlobalStyle.fontRegular,
                      Imp.GlobalStyle.fontS14,
                      { marginLeft: scale(5) },
                    ]}
                  >
                    {moment(item?.scheduled_at).format("hh:mm A")}
                  </Text>
                </View>

                <View style={{ flexDirection: "row" }}>
                  {item?.completed_at ? (
                    <>
                      <AntDesign
                        name="clockcircleo"
                        size={scale(15)}
                        color="grey"
                        style={{ marginVertical: scale(6) }}
                      />
                      <Text
                        style={[
                          styles.taskTime,
                          Imp.GlobalStyle.fontRegular,
                          Imp.GlobalStyle.fontS14,
                          { marginLeft: scale(5) },
                        ]}
                      >
                        {moment(item.completed_at).format("hh:mm A")}
                      </Text>
                    </>
                  ) : // <Text>No time available</Text>
                  null}
                </View>
              </View>

              <View>
                {Array.isArray(item.status_tags) &&
                  item.status_tags.length > 0 && (
                    <View style={{ flexDirection: "row" }}>
                      {item.status_tags.map((tag, i) => (
                        <View
                          key={i}
                          style={[
                            {
                              backgroundColor: `#${tag.color}`,
                              flexDirection: "row",
                              borderWidth: 1,
                              borderRadius: scale(5),
                              // width: scale(80),
                              borderColor: "lightgrey",
                              marginRight: scale(5),
                              padding: 5,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Imp.GlobalStyle.fontRegular,
                              Imp.GlobalStyle.fontS12,
                              { color: "black" },
                            ]}
                          >
                            {tag.name}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
              </View>
              <View style={{ flexDirection: "row" }}>
                {/* <View>
                {item?.status === "completed" ? null : (
                  <View
                    style={{
                      flexDirection: "row",
                      borderWidth: 1,
                      borderRadius: scale(5),
                      borderColor: "lightgrey",
                      backgroundColor: "red",
                    }}
                  >
                    <Text
                      style={{
                        backgroundColor: "red",
                        color: "white",
                        margin: scale(5),
                      }}
                    >
                      {item.status}
                    </Text>
                  </View>
                )}
              </View> */}
              </View>
            </View>
          </TouchableOpacity>
        )}
      </View>
    );
  }, []);

  const Name = userDetails?.user?.name;

  const ListHeader = () => (
    <BackgroundImage>
      <View
        style={{
          paddingHorizontal: scale(15),
          marginBottom: 70,
          width: "100%",
        }}
      >
        <View style={{ paddingTop: 50, flexDirection: "row" }}>
          <View>
            <Image
              source={require("../../assets/Images/users.png")}
              style={{
                width: 50,
                height: 50,
              }}
            />
          </View>
          <View style={{ marginHorizontal: 20 }}>
            <Text
              style={[
                Imp.GlobalStyle.fontRegular,
                Imp.GlobalStyle.fontS15,
                { color: "white" },
              ]}
            >
              Welcome back
            </Text>
            <Text
              style={[
                Imp.GlobalStyle.fontRegular,
                Imp.GlobalStyle.fontS18,
                { color: "white", fontWeight: "700" },
              ]}
            >
              {Name}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("SupervisorSelectOutLet")}
          style={styles.chooseOutLet}
        >
          <View style={{ flexDirection: "row" }}>
            <View style={{ flexDirection: "column" }}>
              <Text
                style={[
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontS15,
                  { color: "black", fontWeight: "600" },
                ]}
              >
                {selectedOutlet.name}
              </Text>
              <Text
                style={[
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontS15,
                  { color: "black", fontWeight: "600" },
                ]}
              >
                {selectedOutlet.address}
              </Text>
            </View>
          </View>
          <Entypo size={scale(20)} color={"black"} name="chevron-small-right" />
        </TouchableOpacity>

        <View style={{ marginTop: 20 }}>
          <Last30DaysSelector
            selectedDate={selectedDate}
            onSelectDate={handleSelectDate}
          />
        </View>
      </View>
    </BackgroundImage>
  );

  return (
    <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1E5948"
        translucent={true}
      />
      <View
        style={{
          flex: 1,
        }}
      >
        <FlatList
          data={taskList}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{
            flexGrow: 1,
            paddingTop: scale(10),
          }}
          showsVerticalScrollIndicator={false}
          renderItem={renderTaskItem}
          ListHeaderComponent={ListHeader}
          ListEmptyComponent={
            loading ? (
              <SkeletonLoader />
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No Task Available</Text>
              </View>
            )
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  chooseOutLet: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    padding: scale(10),
    marginTop: scale(15),
    borderRadius: scale(10),
  },
  taskBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: scale(10),
    paddingVertical: 20,
    marginTop: scale(15),
    borderRadius: scale(10),
    marginHorizontal: scale(15),
    backgroundColor: "grey",
    flex: 1,
    height: "100%",
    backgroundColor: "white",
    marginBottom: 50,
  },
  taskTitle: {
    color: "black",
  },
  taskTime: {
    color: "#777",
    marginTop: verticalScale(4),
  },
  skeletonContainer: {
    backgroundColor: "#f2f2f2",
    flex: 1,
    borderTopStartRadius: 30,
    borderTopEndRadius: 30,
    paddingTop: 15,
    marginTop: -50,
  },
  skeletonItem: {
    backgroundColor: "#e0e0e0",
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
  skeletonLine: {
    backgroundColor: "#b0b0b0",
    height: 12,
    borderRadius: 4,
    marginBottom: 8,
    width: "90%",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    borderTopStartRadius: 30,
    borderTopEndRadius: 30,
    marginTop: -50,
  },
  emptyText: {
    color: "black",
    fontSize: 16,
  },
});

export default SupervisorDashboard;
