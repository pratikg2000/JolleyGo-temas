import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import moment from "moment";
import AntDesign from "react-native-vector-icons/AntDesign";
import Entypo from "react-native-vector-icons/Entypo";
import { scale, verticalScale } from "react-native-size-matters";
import { Imp } from "../BasicImport";
import { TouchableOpacity } from "react-native";

const CompletedTasks = () => {
  const taskList = useSelector((state) => state.tasks?.taskList || []);
  const completedTasks = taskList.filter((task) => task.status === "completed");

  const ListHeader = () => (
    <>
      <View style={{ paddingTop: verticalScale(20) }}>
        {/* <Image
          source={require("../assets/Images/users.png")}
          style={{ width: scale(30), height: scale(30) }}
        /> */}
        <Text
          style={[
            Imp.GlobalStyle.fontRegular,
            Imp.GlobalStyle.fontS15,
            { color: "white", marginTop: scale(10) },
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
          pratik
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate("SelectOutLet")}
        style={styles.chooseOutLet}
      >
        <View style={{ flexDirection: "row" }}>
          <Text
            style={[
              Imp.GlobalStyle.fontRegular,
              Imp.GlobalStyle.fontS15,
              { color: "black", fontWeight: "600" },
            ]}
          >
            {/* {selectedOutlet.name}
            {selectedOutlet.address}*/}
            dkaskld ncaslcdlsk
          </Text>
        </View>
        {/* <Entypo size={scale(20)} color={"black"} name="chevron-small-right" /> */}
      </TouchableOpacity>

      <View style={{ marginTop: scale(20) }}>
        {/* <Last30DaysSelector
          selectedDate={selectedDate}
          onSelectDate={handleSelectDate}
        /> */}
      </View>
    </>
  );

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
      <AntDesign name="checkcircle" size={scale(20)} color="green" />
    </View>
  );

  return (
    <FlatList
      data={completedTasks}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderTask}
      //   ListHeaderComponent={ListHeader}
      ListEmptyComponent={<Text style={styles.empty}>No Completed Tasks</Text>}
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
    backgroundColor: "green",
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

export default CompletedTasks;
