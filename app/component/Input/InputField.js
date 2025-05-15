import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Animated,
  Platform,
} from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

const InputField = ({ value, onChangeText, placeholder }) => {
  const [isFocused, setIsFocused] = useState(false);
  const isActive = isFocused || value;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, isActive && styles.labelActive]}>
        {placeholder}
      </Text>
      <TextInput
        multiline={true}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </View>
  );
};

export default InputField;

const styles = StyleSheet.create({
  container: {
    marginVertical: verticalScale(10),
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: scale(10),
    paddingHorizontal: scale(10),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(8),
    position: "relative",
  },
  label: {
    position: "absolute",
    left: scale(10),
    top: verticalScale(14),
    fontSize: scale(16),
    color: "grey",
    backgroundColor: "#fff",
    paddingHorizontal: 4,
  },
  labelActive: {
    top: verticalScale(-8),
    fontSize: scale(12),
    color: "#007AFF",
  },
  input: {
    fontSize: scale(16),
    color: "black",
    padding: 0,
    margin: 0,
  },
});
