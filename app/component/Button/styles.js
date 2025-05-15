import { StyleSheet } from "react-native";
import Util from "../../utilities/util.js";
import { COLOR } from "../../assets/css/colors";

export const Style = StyleSheet.create({
  buttonText: {
    color: COLOR.EXTRA_COLORS.WHITE,
    width: "100%",
    textAlign: "center",
  },
  tbRow: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  font14: {
    fontSize: Util.normalize(1),
  },
  themeButton: {
    justifyContent: "center",
    borderRadius: Util.normalize(20),
    backgroundColor: COLOR.APP_THEME,
    minWidth: Util.getWidth(20),
    height: Util.normalize(20),
    alignItems: "center",
    alignSelf: "center",
    marginVertical: Util.normalize(10),
  },
  button: {
    justifyContent: "center",
    borderRadius: Util.normalize(5),
    backgroundColor: COLOR.APP_THEME,
    // width: Util.getWidth(40),
    height: Util.normalize(35),
    alignItems: "center",
    alignSelf: "center",
    marginVertical: Util.normalize(10),
  },
  buttonText: {
    fontWeight: "500",
    color: COLOR.EXTRA_COLORS.WHITE,
    textAlign: "center",
    alignSelf: "center",
  },
  iconLeft: {
    width: Util.normalize(15),
    height: Util.normalize(15),
    marginLeft: Util.normalize(15),
    marginRight: Util.normalize(10),
  },
  iconRight: {
    width: Util.normalize(15),
    height: Util.normalize(15),
    marginRight: Util.normalize(15),
    marginLeft: Util.normalize(5),
  },
});
