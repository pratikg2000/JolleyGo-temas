import { FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";
import React from "react";
import BackgroundImage from "../component/Background/BackgroundImage";
import { Imp } from "../BasicImport";
import { scale, verticalScale } from "react-native-size-matters";

const Notification = () => {
  const notification = [
    {
      id: 1,
      title: "Teams 1",
      description: "Team 1",
      time: "10:30 AM",
    },
    {
      id: 2,
      title: "Teams 2",
      description: "Team 2",
      time: "11:30 AM",
    },
    {
      id: 3,
      title: "Teams 3",
      description: "Team 3",
      time: "12:30 PM",
    },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.notificationItem}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <View>
          <Text
            style={[
              styles.notificationTitle,
              Imp.GlobalStyle.fontRegular,
              Imp.GlobalStyle.fontS15,
            ]}
          >
            {item.title}
          </Text>
          <Text
            style={[
              styles.notificationDescription,
              Imp.GlobalStyle.fontRegular,
              Imp.GlobalStyle.fontS14,
            ]}
          >
            {item.description}
          </Text>
        </View>
        <View>
          <Text
            style={[
              styles.notificationTime,
              Imp.GlobalStyle.fontRegular,
              Imp.GlobalStyle.fontS14,
            ]}
          >
            {item.time}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
      <BackgroundImage>
        <View style={styles.container}>
          <Text style={styles.header}>Notification</Text>

          <View style={styles.whiteBackgroundContainer}>
            <FlatList
              data={notification}
              renderItem={renderItem}
              keyExtractor={(item) => item.id.toString()}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={<View style={styles.whiteSpace} />}
              ListFooterComponent={<View style={styles.whiteSpace} />}
            />
          </View>
        </View>
      </BackgroundImage>
    </SafeAreaView>
  );
};

export default Notification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    marginTop: 40,
  },
  header: {
    ...Imp.GlobalStyle.fontRegular,
    ...Imp.GlobalStyle.fontS17,
    color: "white",
    fontWeight: "700",
    textAlign: "center",
    marginVertical: verticalScale(20),
  },
  whiteBackgroundContainer: {
    flex: 1,
    backgroundColor: "white",
    borderTopLeftRadius: scale(30),
    borderTopRightRadius: scale(30),
    paddingTop: verticalScale(20),
    marginTop: 20,
  },
  listContainer: {
    flexGrow: 1,
    paddingHorizontal: scale(15),
  },
  notificationItem: {
    backgroundColor: "#f8f8f8",
    borderRadius: scale(10),
    padding: scale(15),
    marginBottom: verticalScale(15),
  },
  notificationTitle: {
    fontWeight: "700",
    color: "black",
    marginBottom: verticalScale(5),
  },
  notificationDescription: {
    color: "grey",
    marginBottom: verticalScale(5),
  },
  notificationTime: {
    fontSize: scale(12),
    color: "grey",
  },
  whiteSpace: {
    // height: verticalScale(20),
  },
});
