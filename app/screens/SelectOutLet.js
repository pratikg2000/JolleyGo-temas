import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  ActivityIndicator,
  StatusBar,
  ScrollView,
} from "react-native";
import CustomStatusBar from "../component/CustomStatusBar";
import { scale, verticalScale } from "react-native-size-matters";
import { Imp } from "../BasicImport";
import { useNavigation } from "@react-navigation/native";
import Util from "../utilities/util";
import { useDispatch, useSelector } from "react-redux";
import {
  removeUserDetails,
  resetState,
  setSelectedOutlet,
} from "../redux/slices/authSlice";
import Lottie from "lottie-react-native";
import BackgroundImage from "../component/Background/BackgroundImage";
import AntDesign from "react-native-vector-icons/AntDesign";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { Animated } from "react-native";

export default function SelectOutLet() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const selectedOutlet = useSelector((state) => state.auth.selectedOutlet);
  const outletid = selectedOutlet?.id;
  const userDatas = useSelector((state) => state.auth.userDetails);
  console.log("userDatas", userDatas);
  console.log("outletid", outletid);
  const [selectedOption, setSelectedOption] = useState(null);
  const [outlets, setOutlets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userDatas) {
      fetchOutlets();
      if (selectedOutlet) {
        setSelectedOption(selectedOutlet);
      }
    }
  }, [userDatas]);

  const fetchOutlets = async () => {
    try {
      setLoading(true);

      Imp.Util.call_Get_by_URI_Outlet(
        Imp.Constant.ME,
        (response, success) => {
          const outletList = response.user?.outlets || [];
          setOutlets(outletList);
          setLoading(false);
        },
        dispatch,
        navigation
      );
    } catch (error) {
      console.log(
        "Failed to fetch outlets:",
        error?.response?.data || error.message
      );
      setLoading(false);
    }
  };

  const handleContinue = () => {
    if (selectedOption) {
      console.log("Selected Outlet:", {
        id: selectedOption.id,
        name: selectedOption.name,
      });
      dispatch(setSelectedOutlet(selectedOption));
      navigation.replace("Home");
    }
  };

  const SkeletonItem = () => (
    <Animated.View style={[styles.skeletonItem]}>
      <View style={[{ flexDirection: "row" }]}>
        <View>
          <View style={[styles.skeletonCircle, {}]} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={[styles.skeletonLine, { width: "70%" }]} />
          <View style={[styles.skeletonLine, { width: "40%", marginTop: 2 }]} />
        </View>
      </View>
    </Animated.View>
  );

  const SkeletonLoader = () => (
    <View style={styles.skeletonContainer}>
      {[...Array(5)].map((_, index) => (
        <SkeletonItem key={index} />
      ))}
    </View>
  );

  return (
    <SafeAreaView style={Imp.GlobalStyle.viewStyle}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1E5948"
        translucent={true}
      />
      <BackgroundImage>
        {/* <View style={styles.topSection}> */}
        <View style={styles.topSection}>
          <Lottie
            source={require("../assets/lottie/Animation1.json")}
            autoPlay
            loop
            resizeMode="cover"
            style={{ width: 200, height: 200 }}
          />
        </View>

        <View style={styles.middleSection}>
          <Text
            style={[
              styles.title,
              Imp.GlobalStyle.fontRegular,
              Imp.GlobalStyle.fontS15,
            ]}
          >
            Select Outlet
          </Text>
          <ScrollView>
            {loading ? (
              <SkeletonLoader />
            ) : (
              outlets.map((outlet, index) => (
                <React.Fragment key={outlet.id ?? index}>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    key={outlet.id ?? index}
                    onPress={() => setSelectedOption(outlet)}
                    style={[
                      styles.optionButton,
                      selectedOption?.id === outlet.id && styles.selectedButton,
                    ]}
                  >
                    <View style={{ width: "15%" }}>
                      {selectedOption?.id === outlet.id ? (
                        <AntDesign
                          name="checkcircle"
                          size={22}
                          color="green"
                          style={{ marginRight: scale(10) }}
                        />
                      ) : (
                        <FontAwesome
                          name="circle-thin"
                          size={27}
                          color="grey"
                          style={{ marginRight: scale(10) }}
                        />
                      )}
                    </View>

                    <View style={{ width: "70%" }}>
                      <Text
                        style={[
                          styles.optionText,
                          Imp.GlobalStyle.fontRegular,
                          Imp.GlobalStyle.fontS17,
                          selectedOption?.id === outlet.id &&
                            styles.selectedText,
                        ]}
                      >
                        {outlet.name}
                      </Text>
                      <Text
                        style={[
                          styles.optionText,
                          Imp.GlobalStyle.fontRegular,
                          Imp.GlobalStyle.fontS15,
                          {
                            color: "grey",
                          },
                          selectedOption?.id === outlet.id &&
                            styles.selectedText1,
                        ]}
                      >
                        {outlet.address}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </React.Fragment>
              ))
            )}
          </ScrollView>
        </View>

        <View
          style={{
            paddingBottom: scale(10),
            paddingHorizontal: scale(15),
            backgroundColor: "white",
            width: "100%",
            marginTop: 0,
          }}
        >
          <TouchableOpacity
            style={[styles.continueBtn, !selectedOption && styles.disabledBtn]}
            disabled={!selectedOption}
            onPress={handleContinue}
          >
            <Text style={styles.continueText}>Proceed</Text>
          </TouchableOpacity>
        </View>
        {/* </View> */}
      </BackgroundImage>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topSection: {
    height: "40%",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  image: {
    width: scale(80),
    height: verticalScale(80),
  },
  middleSection: {
    padding: scale(15),

    width: "100%",
    height: "100%",
    flex: 1,
    // marginTop: scale(80),
    backgroundColor: "white",
    borderTopEndRadius: scale(30),
    borderTopStartRadius: scale(30),
  },
  title: {
    // fontWeight: "700",
    textAlign: "center",
    marginBottom: verticalScale(10),
    color: "grey",
  },
  optionButton: {
    borderWidth: scale(1),
    borderColor: "lightgrey",
    borderRadius: scale(25),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(20),
    marginVertical: verticalScale(6),
    alignItems: "center",
    flexDirection: "row",
  },
  selectedButton: {
    // backgroundColor: "red",
  },
  optionText: {
    fontSize: Util.normalize(14),
    color: "black",
    fontWeight: "700",
  },
  selectedText: {
    color: "black",
  },
  selectedText1: {
    color: "grey",
  },
  continueBtn: {
    backgroundColor: "#070B1F",
    paddingVertical: verticalScale(14),
    borderRadius: scale(25),
    // marginTop: verticalScale(20),
    alignItems: "center",
  },
  disabledBtn: {
    backgroundColor: "#ccc",
  },
  continueText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: Util.normalize(14),
    // borderRadius: 8,
  },
  skeletonContainer: {
    // backgroundColor: "#f2f2f2",
    flex: 1,
    borderTopStartRadius: 30,
    borderTopEndRadius: 30,
    // paddingTop: 15,
  },
  skeletonItem: {
    backgroundColor: "#e0e0e0",
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    // marginTop: 40,
    borderRadius: 10,
  },
  skeletonCircle: {
    backgroundColor: "#b0b0b0",
    height: 30,
    width: 30,
    borderRadius: 40,
    marginRight: 20,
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
});
