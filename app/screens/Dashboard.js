import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
  Animated,
} from "react-native";
import { Imp } from "../BasicImport";
import { useDispatch, useSelector } from "react-redux";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import AntDesign from "react-native-vector-icons/AntDesign";
import Entypo from "react-native-vector-icons/Entypo";
import { scale, verticalScale } from "react-native-size-matters";
import moment from "moment";
import CustomStatusBar from "../component/CustomStatusBar";
import Last30DaysSelector from "../component/Date/Last30DaysSelector";
import BackgroundImage from "../component/Background/BackgroundImage";
import { logout } from "../redux/slices/authSlice";
import store from "../redux/store/store";
import {
  Container,
  Tab,
  MaterialTabBar,
  FlatList as TabsFlatList,
} from "react-native-collapsible-tab-view";
import { SafeAreaView } from "react-native-safe-area-context";

const Dashboard = (props) => {
  const dispatch = useDispatch();
  const selectedOutlet = useSelector((state) => state.auth.selectedOutlet);
  const userDetails = useSelector((state) => state.auth.userDetails);
  const outletid = selectedOutlet.id;
  const name = selectedOutlet.name;
  const [taskList, setTaskList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const [selectedDate, setSelectedDate] = useState(null);
  const [activeTab, setActiveTab] = useState("pending");
  const flatListRef = useRef(null);

  const handleSelectDate = (date) => {
    setSelectedDate(date);
  };

  const HEADER_HEIGHT = 300;

  useEffect(() => {
    if (selectedDate && outletid) {
      fetchTaskList();
    }
  }, [selectedDate, outletid]);

  useFocusEffect(
    React.useCallback(() => {
      const timeout = setTimeout(() => {
        if (selectedDate && outletid) {
          fetchTaskList();
        }
      }, 100);
      return () => clearTimeout(timeout);
    }, [selectedDate, outletid])
  );

  const filteredTaskListPending = taskList.filter(
    (item) => item.status === "pending"
  );
  const filteredTaskListCompleted = taskList.filter(
    (item) => item.status === "completed"
  );

  const fetchTaskList = async () => {
    try {
      if (!selectedDate) return;

      setLoading(true);
      setTaskList([]);

      const formattedDate = moment(selectedDate).format("YYYY-MM-DD");
      const queryParams = `${outletid}/${formattedDate}`;
      const fullUrl = `${Imp.Constant.GET_TASK_BY_OUTLET}/${queryParams}`;

      Imp.Util.call_Get_by_URI(
        fullUrl,
        (response, success) => {
          if (success && response?.data) {
            setTaskList(response.data);
          } else {
            setTaskList([]);
            console.log("hi");
          }

          setLoading(false);
        },
        dispatch,
        navigation
      );
    } catch (error) {
      console.log("Error fetching tasks:", error?.message);
      setLoading(false);
      setTaskList([]);
    }
  };

  const openTaskScreen = (id, title, scheduled_at) => {
    navigation.navigate("TaskScreen", {
      taskId: id,
      taskName: title,
      taskTime: scheduled_at,
    });
    console.log("All", id, title, scheduled_at);
  };

  const redoTask = (id, title, scheduled_times) => {
    navigation.navigate("TaskRedoScreen", {
      taskId: id,
      taskName: title,
      taskTime: scheduled_times,
    });
    console.log("All", id, title, scheduled_times);
  };

  const taskView = (id, title, scheduled_times) => {
    navigation.navigate("CompleteTaskView", {
      taskId: id,
      taskName: title,
      taskTime: scheduled_times,
    });
    console.log("all", id, title, scheduled_times);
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
          height: "100%",
        }}
      >
        {item.status === "completed" ? (
          <TouchableOpacity
            onPress={() =>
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
                  marginBottom: 5,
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
                          <Text style={styles.tagText}>{tag.name}</Text>
                        </View>
                      ))}
                    </View>
                  )}
              </View>
            </View>
          </TouchableOpacity>
        ) : item?.redo === 1 ? (
          <TouchableOpacity
            onPress={() =>
              redoTask(item.id, item?.task?.title, item?.task?.scheduled_times)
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
                          <Text style={styles.tagText}>{tag.name}</Text>
                        </View>
                      ))}
                    </View>
                  )}
              </View>
            </View>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() =>
              openTaskScreen(item.id, item?.task?.title, item.scheduled_at)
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
                          <Text style={styles.tagText}>{tag.name}</Text>
                        </View>
                      ))}
                    </View>
                  )}
              </View>
            </View>
          </TouchableOpacity>
        )}
      </View>
    );
  }, []);

  const ListHeader = () => (
    <BackgroundImage>
      <View
        style={{
          // marginHorizontal: scale(20),
          paddingHorizontal: scale(15),
          marginBottom: 30,
          width: "100%",
          elevation: 10,
        }}
      >
        <View style={{ paddingTop: 50, flexDirection: "row" }}>
          <View>
            <Image
              source={require("../assets/Images/users.png")}
              style={{ width: 50, height: 50 }}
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
              {userDetails?.user?.name || "null"}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("SelectOutLet")}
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

        <View style={{ marginTop: scale(20) }}>
          <Last30DaysSelector
            selectedDate={selectedDate}
            onSelectDate={handleSelectDate}
          />
        </View>
      </View>
    </BackgroundImage>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Container headerHeight={HEADER_HEIGHT + 100} renderHeader={ListHeader}>
        <Tab name="pending">
          <TabsFlatList
            data={filteredTaskListPending}
            keyExtractor={(item) =>
              item?.id?.toString() || Math.random().toString()
            }
            contentContainerStyle={{
              paddingVertical: 10,
            }}
            renderItem={renderTaskItem}
            showsVerticalScrollIndicator={false}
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
        </Tab>

        <Tab name="completed">
          <TabsFlatList
            data={filteredTaskListCompleted}
            keyExtractor={(item) =>
              item?.id?.toString() || Math.random().toString()
            }
            contentContainerStyle={{
              paddingVertical: 100,
            }}
            renderItem={renderTaskItem}
            showsVerticalScrollIndicator={false}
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
        </Tab>
      </Container>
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
    marginTop: scale(10),
    marginBottom: 10,
    borderRadius: scale(10),
    marginHorizontal: scale(15),
    flex: 1,
    height: "100%",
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
    marginTop: -6,
  },
  skeletonItem: {
    backgroundColor: "#e0e0e0",
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    marginTop: 10,
    borderRadius: 10,
  },
  skeletonLine: {
    backgroundColor: "#b0b0b0",
    height: 12,
    borderRadius: 4,
    marginBottom: 8,
    width: "90%",
    marginTop: -6,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    marginTop: -6,
  },
  emptyText: {
    color: "black",
    fontSize: scale(18),
  },
  tabHeader: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: scale(5),
    marginHorizontal: scale(10),
    width: "100%",
  },
  tabButton: {
    paddingHorizontal: scale(15),
  },
  activeTabButton: {
    borderBottomColor: "white",
    borderBottomWidth: 4,
    marginBottom: 5,
  },
  tabText: {
    color: "#ded3d3",
    letterSpacing: 1,
    fontWeight: "bold",
    marginBottom: 10,
  },
  activeTabText: {
    color: "white",
  },
  emptyText: {
    textAlign: "center",
    marginTop: scale(20),
    color: "gray",
  },
});

export default Dashboard;
