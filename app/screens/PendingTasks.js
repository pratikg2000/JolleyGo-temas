import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import moment from "moment";
import AntDesign from "react-native-vector-icons/AntDesign";
import Entypo from "react-native-vector-icons/Entypo";
import { scale } from "react-native-size-matters";

const PendingTasks = () => {
  const taskList = useSelector((state) => state.tasks?.taskList || []);
  const pendingTasks = taskList.filter((task) => task.status === "pending");

  const renderTask = ({ item }) => (
    <View style={styles.taskBox}>
      <View>
        <Text style={styles.taskTitle}>{item.task?.title}</Text>
        <View style={{ flexDirection: "row" }}>
          <AntDesign name="clockcircleo" size={scale(15)} color="red" />
          <Text style={styles.taskTime}>
            {moment(item.scheduled_at).format("hh:mm A")}
          </Text>
        </View>
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <Entypo name="circle-with-cross" size={scale(20)} color="red" />
    </View>
  );

  return (
    <FlatList
      data={pendingTasks}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderTask}
      ListEmptyComponent={<Text style={styles.empty}>No Pending Tasks</Text>}
    />
  );
};

const styles = StyleSheet.create({
  taskBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f2f2f2",
    padding: scale(10),
    borderRadius: scale(10),
    marginVertical: scale(5),
  },
  taskTitle: {
    color: "black",
    fontWeight: "600",
  },
  taskTime: {
    marginLeft: scale(5),
    color: "#555",
  },
  statusBox: {
    backgroundColor: "red",
    borderRadius: scale(5),
    marginTop: scale(5),
    paddingHorizontal: scale(6),
  },
  statusText: {
    color: "white",
  },
  empty: {
    textAlign: "center",
    marginTop: scale(20),
    color: "black",
  },
});

export default PendingTasks;
