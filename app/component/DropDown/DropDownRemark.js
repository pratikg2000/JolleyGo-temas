import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { scale, verticalScale } from "react-native-size-matters";

const DropDownRemark = ({ onValueChange, dropdownPosition }) => {
  const [data, setData] = useState([
    { label: "Excellent ✔", value: "Excellent ✔" },
    { label: "Good 😊", value: "Good 😊" },
    { label: "Average 😐", value: "Average 😐" },
    { label: "Poor 😕", value: "Poor 😕" },
    { label: "Very Poor 😞", value: "Very Poor 😞" },
    { label: "➕ Custom Remark", value: "custom" },
  ]);
  const [value, setValue] = useState(null);
  const [customInput, setCustomInput] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);

  const handleDropdownChange = (item) => {
    if (item.value === "custom") {
      setShowCustomInput(true);
      setValue(null);
      onValueChange(null);
    } else {
      setShowCustomInput(false);
      setValue(item.value);
      onValueChange(item.value);
    }
  };

  const handleAddCustomRemark = () => {
    if (customInput.trim() === "") return;

    const newItem = { label: customInput, value: customInput };
    const filteredData = data.filter((item) => item.value !== "custom");

    const newData = [
      ...filteredData,
      newItem,
      { label: "➕ Custom Remark", value: "custom" },
    ];
    setData(newData);
    setValue(customInput);
    onValueChange(customInput);
    setCustomInput("");
    setShowCustomInput(false);
  };

  return (
    <View>
      <Dropdown
        style={styles.dropdown}
        data={data}
        labelField="label"
        valueField="value"
        placeholder="Select Feedback"
        search
        searchPlaceholder="search"
        value={value}
        onChange={handleDropdownChange}
        dropdownPosition={dropdownPosition}
      />

      {showCustomInput && (
        <View style={styles.customInputWrapper}>
          <TextInput
            style={styles.customInput}
            placeholder="Enter your custom remark"
            value={customInput}
            onChangeText={setCustomInput}
          />
          <TouchableOpacity
            onPress={handleAddCustomRemark}
            style={[styles.addBtn, { opacity: customInput.trim() ? 1 : 0.5 }]}
            disabled={!customInput.trim()}
          >
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    height: verticalScale(50),
    borderColor: "lightgrey",
    borderWidth: scale(1),
    borderRadius: scale(8),
    paddingHorizontal: scale(10),
    marginTop: scale(5),
  },
  customInputWrapper: {
    marginTop: verticalScale(15),
  },
  customInput: {
    height: verticalScale(45),
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
  },
  addBtn: {
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default DropDownRemark;
