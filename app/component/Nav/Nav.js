import {
  View,
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  Keyboard,
  Platform,
} from "react-native";
import { StyleSheet } from "react-native";
import { Imp } from "../../BasicImport";
import LinearGradient from "react-native-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { Icons } from "../Icon";
import CustomStatusBar from "../CustomStatusBar";
import Util from "../../utilities/util";
import { useSelector } from "react-redux";
import SelectOutLet from "../../screens/SelectOutLet";
import { scale, verticalScale } from "react-native-size-matters";
import Entypo from "react-native-vector-icons/Entypo";
const WIDTH = Dimensions.get("window").width;

const Nav = (props) => {
  const navigation = useNavigation();
  const {
    backgroundColor,
    color,
    title,
    navContainerStyle,
    NavBtn,
    route,
    text,
  } = props;
  const count = useSelector((state) => state.auth.count);

  const Dashboard = (
    <>
      <View
        style={{
          marginTop: Util.getHeight(2),
          height: Util.getHeight(5),
          alignContent: "center",
          justifyContent: "center",
          backgroundColor: backgroundColor,
        }}
        onPress={() => navigation.navigate("App")}
      >
        <TouchableOpacity
          onPress={() => {
            Keyboard.dismiss();
            navigation.toggleDrawer();
          }}
        >
          <Image
            source={Imp.Image.drawer}
            style={{
              height: 25,
              width: 25,
              alignSelf: "center",
              marginBottom: 5,
              tintColor: "grey",
            }}
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={{ flexDirection: "row" }}
        onPress={() => navigation.navigate("SelectOutLet")}
      >
        <Text
          style={[
            styles.title,
            Imp.GlobalStyle.fontRegular,
            Imp.GlobalStyle.fontS17,
          ]}
        >
          {text}
        </Text>
        <Entypo
          size={scale(20)}
          color={"black"}
          name="chevron-down"
          style={{ marginTop: verticalScale(10) }}
        />
      </TouchableOpacity>
      <View style={styles.rightSide}>
        <TouchableOpacity
          style={[
            {
              alignSelf: "center",
              justifyContent: "center",
            },
          ]}
          onPress={() => {
            // readNotification();
            navigation.navigate("EditProfile");
          }}
        >
          <Image
            source={Imp.Image.users}
            style={{
              height: 25,
              width: 25,
              alignSelf: "center",
              marginTop: 7,
              tintColor: "grey",
            }}
          />
        </TouchableOpacity>
        {/* <TouchableOpacity
          activeOpacity={0.5}
          style={[styles.iconOuter, { borderWidth: 1, borderColor: '#000' }]}
          onPress={() => navigation.navigate('Profile')}>
          <Image source={Imp.Image.user} style={styles.icon} />
        </TouchableOpacity> */}
      </View>
    </>
  );
  const nav = (
    <>
      <View
        style={{
          marginTop: Util.getHeight(2),
          height: Util.getHeight(6),
          alignContent: "center",
          justifyContent: "space-between",
          backgroundColor: backgroundColor,
          flexDirection: "row",
          width: "55%",
        }}
        //onPress={() => navigation.navigate("App")}
      >
        <TouchableOpacity
          style={{
            alignSelf: "center",
            justifyContent: "center",
            alignSelf: "center",
            tintColor: "black",
          }}
          onPress={() => {
            // Keyboard.dismiss();
            // navigation.toggleDrawer();
            navigation.goBack();
          }}
        >
          <Image
            source={Imp.Image.left_arrow}
            style={{
              height: 20,
              width: 20,
              alignSelf: "center",
              justifyContent: "center",
              alignSelf: "center",
              tintColor: "white",
            }}
          />
        </TouchableOpacity>

        <Text
          // ellipsizeMode="tail"
          style={[
            Imp.GlobalStyle.fontMedium,
            Imp.GlobalStyle.fontS17,
            Imp.GlobalStyle.fontSemiBold,
            Imp.GlobalStyle.textAlignVerticalCenter,
            { color: "white", textAlign: "center" },
          ]}
        >
          {title}
        </Text>
      </View>
    </>
  );
  return (
    <View
    // style={[
    //   navContainerStyle,
    //   { backgroundColor: backgroundColor ? "black" : "transparent" },
    // ]}
    >
      {/* <CustomStatusBar background={"black"} /> */}
      <View style={[styles.nav]}>
        <View style={[styles.navContent]}>
          {props.Dashboard ? Dashboard : nav}
        </View>
      </View>
    </View>
  );
};

export default Nav;

const styles = StyleSheet.create({
  nav: {},
  navTitle: {
    color: "#000",
    fontSize: 18,
    fontWeight: "600",
    paddingTop: 2,
  },
  menu: {
    resizeMode: "contain",
    width: Util.getWidth(10),
    height: Util.getWidth(10),
  },
  backBtn: {
    justifyContent: "center",
    alignContent: "center",
    alignSelf: "center",
  },
  navContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    // backgroundColor: ,
    // elevation: 5,
    // borderBottomWidth: 0.5,
    borderBottomColor: "grey",
  },
  title: {
    fontWeight: "700",
    textAlign: "center",
    marginTop: verticalScale(10),
    color: "black",
  },

  rightSide: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    alignContent: "center",
  },
  iconOuter: {
    padding: 10,
    backgroundColor: "#fff",
    elevation: 8,
    borderRadius: 50,
    marginLeft: 10,
  },
  icon: {
    resizeMode: "contain",
    width: 17,
    height: 17,
  },
  logoImage: {
    width: WIDTH * 0.2,
    height: WIDTH * 0.13,
    resizeMode: "contain",
  },
  btn: {
    borderRadius: 20,
    backgroundColor: "#fff",
    elevation: 10,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    paddingHorizontal: 18,
    paddingVertical: 9,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
    fontFamily: "Poppins-SemiBold",
  },
});
