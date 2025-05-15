// BackgroundImage.js
import React from "react";
import { View, ImageBackground, StyleSheet } from "react-native";
import { scale } from "react-native-size-matters";
import { Imp } from "../../BasicImport";

const BackgroundImage = ({ children }) => {
  return (
    <ImageBackground
      source={Imp.Image.backgroundimage} // Replace this with your background image
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay}>{children}</View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
});

export default BackgroundImage;
