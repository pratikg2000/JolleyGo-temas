// import React from "react";
// import { FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";
// import moment from "moment";
// import { scale } from "react-native-size-matters";
// import { Imp } from "../../BasicImport";

// const Last30DaysSelector = ({ selectedDate, onSelectDate }) => {
//   const last30Days = Array.from({ length: 30 }, (_, i) =>
//     moment().subtract(i, "days").format("YYYY-MM-DD")
//   );

//   const handleDatePress = (date) => {
//     onSelectDate(date);
//   };

//   const renderItem = ({ item }) => {
//     const isSelected = item === selectedDate;
//     return (
//       <TouchableOpacity
//         onPress={() => handleDatePress(item)}
//         style={[styles.dateItem, isSelected ? styles.selectedDateItem : null]}
//       >
//         <Text
//           style={[
//             styles.dayText,
//             isSelected && styles.selectedText,
//             Imp.GlobalStyle.fontRegular,
//             Imp.GlobalStyle.fontS14,
//           ]}
//         >
//           {moment(item).format("ddd")}
//         </Text>
//         <Text
//           style={[
//             styles.dateText,
//             isSelected && styles.selectedText,
//             Imp.GlobalStyle.fontRegular,
//             Imp.GlobalStyle.fontS15,
//           ]}
//         >
//           {moment(item).format("DD")}
//         </Text>
//         <Text
//           style={[
//             styles.dayText,
//             isSelected && styles.selectedText,
//             Imp.GlobalStyle.fontRegular,
//             Imp.GlobalStyle.fontS14,
//           ]}
//         >
//           {moment(item).format("MMM")}
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <FlatList
//       data={last30Days}
//       horizontal
//       showsHorizontalScrollIndicator={false}
//       renderItem={renderItem}
//       keyExtractor={(item) => item}
//       contentContainerStyle={styles.listContainer}
//     />
//   );
// };

// const styles = StyleSheet.create({
//   listContainer: {
//     // paddingHorizontal: scale(10),
//   },
//   dateItem: {
//     alignItems: "center",
//     justifyContent: "center",
//     padding: scale(8),
//     borderRadius: scale(10),
//     backgroundColor: "#f2f2f2",
//     marginRight: scale(10),
//     width: scale(60),
//   },
//   selectedDateItem: {
//     backgroundColor: "#007bff",
//   },
//   dateText: {
//     color: "black",
//     fontWeight: "500",
//   },
//   dayText: {
//     color: "#777",
//   },
//   selectedText: {
//     color: "white",
//   },
// });

// export default Last30DaysSelector;

import React, { useState, useEffect } from "react";
import { FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";
import moment from "moment";
import { scale } from "react-native-size-matters";
import { Imp } from "../../BasicImport";

const Last30DaysSelector = ({ selectedDate, onSelectDate }) => {
  const [currentDate, setCurrentDate] = useState(moment().format("YYYY-MM-DD"));

  const last30Days = Array.from({ length: 30 }, (_, i) =>
    moment().subtract(i, "days").format("YYYY-MM-DD")
  );

  useEffect(() => {
    // Set the current date as the default selected date
    if (!selectedDate) {
      onSelectDate(currentDate);
    }
  }, [currentDate, selectedDate, onSelectDate]);

  const handleDatePress = (date) => {
    onSelectDate(date);
  };

  const renderItem = ({ item }) => {
    const isSelected = item === selectedDate;
    return (
      <TouchableOpacity
        onPress={() => handleDatePress(item)}
        style={[styles.dateItem, isSelected ? styles.selectedDateItem : null]}
      >
        <Text
          style={[
            styles.dayText,
            isSelected && styles.selectedText,
            Imp.GlobalStyle.fontRegular,
            Imp.GlobalStyle.fontS14,
          ]}
        >
          {moment(item).format("ddd")}
        </Text>
        <Text
          style={[
            styles.dateText,
            isSelected && styles.selectedText,
            Imp.GlobalStyle.fontRegular,
            Imp.GlobalStyle.fontS15,
          ]}
        >
          {moment(item).format("DD")}
        </Text>
        <Text
          style={[
            styles.dayText,
            isSelected && styles.selectedText,
            Imp.GlobalStyle.fontRegular,
            Imp.GlobalStyle.fontS14,
          ]}
        >
          {moment(item).format("MMM")}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={last30Days}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={renderItem}
      keyExtractor={(item) => item}
      contentContainerStyle={styles.listContainer}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    // paddingHorizontal: scale(10),
  },
  dateItem: {
    alignItems: "center",
    justifyContent: "center",
    padding: scale(8),
    borderRadius: scale(10),
    backgroundColor: "#f2f2f2",
    marginRight: scale(10),
    width: scale(60),
  },
  selectedDateItem: {
    backgroundColor: "#007bff",
  },
  dateText: {
    color: "black",
    fontWeight: "500",
  },
  dayText: {
    color: "#777",
  },
  selectedText: {
    color: "white",
  },
});

export default Last30DaysSelector;
