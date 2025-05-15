import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { ScrollView } from "react-native-gesture-handler";
import Util from "../../utilities/util";
import { Imp } from "../../BasicImport";
const DropDownDrawerOutlet = ({
  onSelect,
  value,
  label,
  data,
  heading,
  language,
  pickLevelItem,
}) => {
  console.log("Student Data", data);
  const [showOption, setShowOtion] = useState(false);
  return (
    <>
      {true && (
        <>
          <View
            style={{
              flex: 1,
              backgroundColor: "white",
              elevation: 10,
              paddingVertical: 10,
              borderRadius: 10,
              justifyContent: "center",
              alignContent: "center",
              alignItems: "center",
              alignSelf: "center",
              marginHorizontal: 15,
              paddingHorizontal: 10,
              width: Util.getWidth(70),
              minHeight: Util.getHeight(50),
            }}
          >
            <ScrollView style={{ flex: 1, alignContent: "center" }}>
              {data.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={{
                      height: Util.getHeight(5),
                      width: "90%",
                      flexDirection: "row",
                      marginVertical: 5,
                      paddingVertical: 10,
                      marginHorizontal: 15,
                      backgroundColor: "white",
                      justifyContent: "center",
                      alignContent: "center",
                      alignItems: "center",
                      alignSelf: "center",
                      borderRadius: 10,
                      elevation: 4,
                    }}
                    onPress={() => {
                      pickLevelItem(item);
                    }}
                  >
                    <Text
                      style={[
                        Imp.GlobalStyle.fontSemiBold,
                        { color: "black", textAlign: "center" },
                      ]}
                    >
                      {item?.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </>
      )}
    </>
  );
};

export default DropDownDrawerOutlet;

const styles = StyleSheet.create({
  dropdownStyle: {
    borderColor: Imp.COLOR.ThemeTextGray,
    borderWidth: 1,
    flexDirection: "row",
    height: Util.getHeight(5.4),
    backgroundColor: "white",
    borderRadius: 40,
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingLeft: 35,
    alignItems: "center",
    zIndex: 3,
  },
});
