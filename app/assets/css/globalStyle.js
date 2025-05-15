import Util from "../../utilities/util";
import { COLOR } from "./colors";

export const GlobalStyle = {
  viewStyle: {
    flex: 1,
    backgroundColor: "white",
  },
  otpviewStyle: {
    flex: 1,
    width: "90%",
    backgroundColor: "white",
  },
  footerStyle: {
    flex: 1,
    justifyContent: "flex-end",
  },
  errorTextColor: {
    color: "red",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "stretch",
  },
  errorContainer: {},
  btnStyle: {
    // height: 55,
    height: Util.getHeight(6.5),
    width: Util.getWidth(80),
  },
  btnTextStyle: {
    fontStyle: "normal",
    fontWeight: "bold",
    fontSize: Util.normalize(14),
    lineHeight: 19,
  },
  searchInput: {
    width: Util.getWidth(80),
    borderColor: COLOR.EXTRA_COLORS.DARK_BORDER,
    elevation: 0.5,
    shadowColor: COLOR.EXTRA_COLORS.DARK_BORDER,
    alignSelf: "center",
    fontSize: Util.normalize(28),
    borderWidth: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLOR.EXTRA_COLORS.WHITE,
  },
  fontBold: {
    fontFamily: "Poppins-Bold",
    includeFontPadding: false,
  },
  fontSemiBold: {
    fontFamily: "Poppins-Medium",
    includeFontPadding: false,
  },
  fontExtraLight: {
    fontFamily: "Poppins-Thin",
    includeFontPadding: false,
  },
  fontLight: {
    fontFamily: "Poppins-Light",
    includeFontPadding: false,
  },
  fontRegular: {
    fontFamily: "Poppins-Regular",
    includeFontPadding: false,
  },
  errorText: {
    color: "red",
    textAlign: "left",
  },
  fullWidth: {
    width: "100%",
  },

  Width90: {
    width: "90%",
  },
  fullHeight: {
    height: "100%",
  },
  font60: {
    fontSize: Util.normalize(13),
  },

  font55: {
    fontSize: Util.normalize(7),
  },
  font30: {
    fontSize: Util.normalize(4.6),
  },
  font28: {
    fontSize: Util.normalize(4.4),
  },
  font26: {
    fontSize: Util.normalize(3.2),
  },
  font24: {
    fontSize: Util.normalize(3),
  },
  font22: {
    fontSize: Util.normalize(2.8),
  },
  font20: {
    fontSize: Util.normalize(2.6),
  },
  font18: {
    fontSize: Util.normalize(2.4),
  },
  font17: {
    fontSize: Util.normalize(2.2),
  },
  font16: {
    fontSize: Util.normalize(2),
  },
  font14: {
    fontSize: Util.normalize(1.8),
  },
  font12: {
    fontSize: Util.normalize(1.6),
  },
  font10: {
    fontSize: Util.normalize(1.4),
  },

  fontS55: {
    fontSize: Util.normalize(55),
  },
  fontS30: {
    fontSize: Util.normalize(30),
  },
  fontS28: {
    fontSize: Util.normalize(28),
  },
  fontS26: {
    fontSize: Util.normalize(26),
  },
  fontS24: {
    fontSize: Util.normalize(24),
  },
  fontS22: {
    fontSize: Util.normalize(22),
  },
  fontS20: {
    fontSize: Util.normalize(20),
  },
  fontS18: {
    fontSize: Util.normalize(18),
  },
  fontS17: {
    fontSize: Util.normalize(17),
  },
  fontS16: {
    fontSize: Util.normalize(16),
  },

  fontS13: {
    fontSize: Util.normalize(13),
  },
  fontS14: {
    fontSize: Util.normalize(14),
  },
  fontS15: {
    fontSize: Util.normalize(15),
  },
  fontS12: {
    fontSize: Util.normalize(12),
  },
  fontS10: {
    fontSize: Util.normalize(10),
  },
  fontS11: {
    fontSize: Util.normalize(11),
  },
  fontS8: {
    fontSize: Util.normalize(8),
  },

  textBold: {
    fontWeight: "bold",
  },
  heading1: {
    fontSize: Util.normalize(4),
  },
  heading2: {
    fontSize: Util.normalize(2.4),
  },
  heading3: {
    fontSize: Util.normalize(2.2),
  },
  heading4: {
    fontSize: Util.normalize(2),
  },
  textTheme: {
    color: COLOR.APP_THEME,
  },

  textWhite: {
    color: COLOR.TextColor.White,
  },
  textThemeColor: {
    color: COLOR.TextColor.theme,
  },
  textWarning: {
    color: COLOR.TextColor.Warning,
  },
  textGreen: {
    color: COLOR.ThemeGreen,
  },
  textBlue: {
    color: COLOR.ThemeBlue,
  },
  textYellow: {
    color: COLOR.TextColor.Success,
  },
  textThemeGray: {
    color: COLOR.TextColor.Success,
  },
  textRed: {
    color: COLOR.EXTRA_COLORS.RED,
  },
  textMaroon: {
    color: COLOR.ThemeMaroon,
  },
  textGrey: {
    color: COLOR.ThemeTextGray,
  },
  textOrange: {
    color: COLOR.EXTRA_COLORS.APP_COLOR,
  },
  textPink: {
    color: COLOR.EXTRA_COLORS.APP_COLOR,
  },
  textLightGray: {
    color: COLOR.EXTRA_COLORS.APP_COLOR,
  },
  textDarkGray: {
    color: COLOR.EXTRA_COLORS.APP_COLOR,
  },
  textBlack: {
    color: COLOR.EXTRA_COLORS.BLACK,
  },
  textUppercase: {
    textTransform: "uppercase",
  },
  textCapitalize: {
    textTransform: "capitalize",
  },
  m1: {
    margin: Util.normalize(0.1),
  },
  m2: {
    margin: Util.normalize(0.5),
  },
  m3: {
    margin: Util.normalize(1),
  },
  m4: {
    margin: 4,
  },
  m5: {
    margin: 5,
  },
  m6: {
    margin: 6,
  },
  m7: {
    margin: 7,
  },
  m8: {
    margin: 8,
  },
  m9: {
    margin: 9,
  },
  m10: {
    margin: Util.normalize(10),
  },
  m11: {
    margin: Util.normalize(4),
  },
  mt0: {
    marginTop: 0,
  },
  mt1: {
    marginTop: Util.normalize(0.5),
  },
  mb0: {
    marginBottom: 0,
  },
  mb1: {
    marginBottom: Util.normalize(0.5),
  },
  ml1: {
    marginLeft: Util.normalize(0.5),
  },
  mr1: {
    marginRight: Util.normalize(0.5),
  },
  mt2: {
    marginTop: Util.normalize(2),
  },
  mb2: {
    marginBottom: 2,
  },
  ml2: {
    marginLeft: 2,
  },
  mr2: {
    marginRight: Util.normalize(2),
  },
  mt3: {
    marginTop: Util.normalize(3),
  },
  mb3: {
    marginBottom: Util.normalize(1),
  },
  mh3: {
    marginHorizontal: Util.normalize(3),
  },
  mh5: {
    marginHorizontal: Util.normalize(5),
  },
  mh10: {
    marginHorizontal: Util.normalize(10),
  },
  mh20: {
    marginHorizontal: Util.normalize(20),
  },
  ph20: {
    paddingHorizontal: Util.normalize(20),
  },
  ph10: {
    paddingHorizontal: Util.normalize(10),
  },
  pt20: {
    paddingTop: Util.normalize(20),
  },
  mh2: {
    marginHorizontal: Util.normalize(0.5),
  },
  mv0: {
    marginVertical: 0,
  },
  mv3: {
    marginVertical: Util.normalize(3),
  },
  mv5: {
    marginVertical: Util.normalize(5),
  },
  mv8: {
    marginVertical: Util.normalize(8),
  },
  mv10: {
    marginVertical: Util.normalize(10),
  },
  mv12: {
    marginVertical: Util.normalize(12),
  },
  mv20: {
    marginVertical: Util.normalize(20),
  },
  mv30: {
    marginVertical: Util.normalize(30),
  },
  mv2: {
    marginVertical: 2,
  },
  pb2: {
    paddingBottom: 2,
  },

  pbS2: {
    paddingBottom: Util.getHeight(2),
  },

  pbS3: {
    paddingBottom: Util.getHeight(3),
  },

  pbS4: {
    paddingBottom: Util.getHeight(4),
  },

  ml3: {
    marginLeft: Util.normalize(1),
  },
  mr3: {
    marginRight: Util.normalize(3),
  },
  mt4: {
    marginTop: Util.normalize(4),
  },
  mb4: {
    marginBottom: Util.normalize(1.2),
  },
  ml4: {
    marginLeft: Util.normalize(1.2),
  },
  mr4: {
    marginRight: Util.normalize(1.2),
  },
  mt5: {
    marginTop: Util.normalize(5),
  },
  mb5: {
    marginBottom: Util.normalize(3),
  },
  ml5: {
    marginLeft: Util.normalize(5),
  },
  mr5: {
    marginRight: Util.normalize(5),
  },
  mt10: {
    marginTop: Util.normalize(10),
  },
  mb10: {
    marginBottom: Util.normalize(10),
  },
  ml10: {
    marginLeft: Util.normalize(10),
  },
  mr10: {
    marginRight: Util.normalize(10),
  },
  mt12: {
    marginTop: Util.normalize(12),
  },
  mb12: {
    marginBottom: Util.normalize(12),
  },
  ml12: {
    marginLeft: Util.normalize(12),
  },

  ml14: {
    marginLeft: Util.normalize(14),
  },
  ml18: {
    marginLeft: Util.normalize(18),
  },

  mr12: {
    marginRight: 12,
  },
  mt15: {
    marginTop: Util.normalize(15),
  },
  mt20: {
    marginTop: Util.normalize(20),
  },
  mb15: {
    marginBottom: Util.normalize(10),
  },
  ml15: {
    marginLeft: Util.normalize(15),
  },
  ml16: {
    marginLeft: Util.normalize(16),
  },
  ml17: {
    marginLeft: Util.normalize(17),
  },

  ml20: {
    marginLeft: Util.normalize(20),
  },
  ml24: {
    marginLeft: Util.normalize(24),
  },
  ml26: {
    marginLeft: Util.normalize(26),
  },
  ml34: {
    marginLeft: Util.normalize(34),
  },

  ptS2: {
    paddingTop: Util.getHeight(2),
  },
  ptS3: {
    paddingTop: Util.getHeight(3),
  },

  ptS4: {
    paddingTop: Util.getHeight(4),
  },

  ptS14: {
    paddingTop: Util.getHeight(14),
  },

  ptS15: {
    paddingTop: Util.getHeight(15),
  },
  ptS16: {
    paddingTop: Util.getHeight(16),
  },
  ptS18: {
    paddingTop: Util.getHeight(18),
  },
  ptS20: {
    paddingTop: Util.getHeight(20),
  },
  ptS22: {
    paddingTop: Util.getHeight(22),
  },
  ptS25: {
    paddingTop: Util.getHeight(25),
  },
  ptS28: {
    paddingTop: Util.getHeight(28),
  },
  ptS30: {
    paddingTop: Util.getHeight(30),
  },
  ptS32: {
    paddingTop: Util.getHeight(32),
  },
  ptS34: {
    paddingTop: Util.getHeight(34),
  },
  ptS36: {
    paddingTop: Util.getHeight(36),
  },
  ptS38: {
    paddingTop: Util.getHeight(38),
  },
  ptS40: {
    paddingTop: Util.getHeight(40),
  },
  ptS42: {
    paddingTop: Util.getHeight(42),
  },
  ptS44: {
    paddingTop: Util.getHeight(44),
  },
  ptS46: {
    paddingTop: Util.getHeight(46),
  },
  ptS48: {
    paddingTop: Util.getHeight(15),
  },

  mtS20: {
    marginTop: Util.getHeight(20),
  },
  mbS15: {
    marginBottom: Util.getHeight(10),
  },

  mlS1: {
    marginLeft: Util.getHeight(1),
  },

  mlS2: {
    marginLeft: Util.getHeight(2),
  },

  mlS3: {
    marginLeft: Util.getHeight(3),
  },
  mlS4: {
    marginLeft: Util.getHeight(4),
  },
  mrS4: {
    marginRight: Util.getHeight(4),
  },
  mrS3: {
    marginRight: Util.getHeight(3),
  },
  mrS2: {
    marginRight: Util.getHeight(2),
  },
  mlS5: {
    marginLeft: Util.getHeight(5),
  },
  mlS12: {
    marginLeft: Util.getHeight(12),
  },
  mlS13: {
    marginLeft: Util.getHeight(13),
  },
  mlS14: {
    marginLeft: Util.getHeight(14),
  },

  mlS15: {
    marginLeft: Util.getHeight(15),
  },
  mlS16: {
    marginLeft: Util.getHeight(16),
  },
  mlS17: {
    marginLeft: Util.getHeight(17),
  },

  mlS20: {
    marginLeft: Util.getHeight(20),
  },
  mlS24: {
    marginLeft: Util.getHeight(24),
  },
  mlS26: {
    marginLeft: Util.getHeight(26),
  },
  mlS34: {
    marginLeft: Util.getHeight(34),
  },

  mtS4: {
    marginTop: Util.getHeight(4),
  },
  mtS3: {
    marginTop: Util.getHeight(3),
  },
  mtS2: {
    marginTop: Util.getHeight(2),
  },
  mtSP5: {
    marginTop: Util.getHeight(0.5),
  },
  mtS1: {
    marginTop: Util.getHeight(1),
  },
  mtS6: {
    marginTop: Util.getHeight(6),
  },
  mtS5: {
    marginTop: Util.getHeight(5),
  },
  mtS7: {
    marginTop: Util.getHeight(7),
  },
  mtS8: {
    marginTop: Util.getHeight(8),
  },
  mtS9: {
    marginTop: Util.getHeight(9),
  },
  mtS10: {
    marginTop: Util.getHeight(10),
  },
  mtS11: {
    marginTop: Util.getHeight(11),
  },
  mtS12: {
    marginTop: Util.getHeight(12),
  },
  mtS13: {
    marginTop: Util.getHeight(13),
  },
  mtS14: {
    marginTop: Util.getHeight(14),
  },
  mtS15: {
    marginTop: Util.getHeight(15),
  },
  mtS20: {
    marginTop: Util.getHeight(20),
  },
  mbS15: {
    marginBottom: Util.getHeight(10),
  },
  mlS15: {
    marginLeft: Util.getHeight(15),
  },
  mlS16: {
    marginLeft: Util.getHeight(16),
  },
  mlS17: {
    marginLeft: Util.getHeight(17),
  },

  mlS20: {
    marginLeft: Util.getHeight(20),
  },
  mlS24: {
    marginLeft: Util.getHeight(24),
  },
  mlS26: {
    marginLeft: Util.getHeight(26),
  },
  mlS34: {
    marginLeft: Util.getHeight(34),
  },

  mbS2: {
    marginBottom: Util.getHeight(2),
  },
  mbS3: {
    marginBottom: Util.getHeight(3),
  },
  mbS4: {
    marginBottom: Util.getHeight(4),
  },
  mbS5: {
    marginBottom: Util.getHeight(5),
  },
  mbS6: {
    marginBottom: Util.getHeight(6),
  },
  mbS7: {
    marginBottom: Util.getHeight(7),
  },
  mbS8: {
    marginBottom: Util.getHeight(8),
  },
  mbS9: {
    marginBottom: Util.getHeight(9),
  },
  mbS10: {
    marginBottom: Util.getHeight(10),
  },

  fontS55: {
    fontSize: Util.normalize(55),
  },

  fontS45: {
    fontSize: Util.normalize(45),
  },
  fontS40: {
    fontSize: Util.normalize(40),
  },
  fontS30: {
    fontSize: Util.normalize(30),
  },
  fontS28: {
    fontSize: Util.normalize(28),
  },
  fontS26: {
    fontSize: Util.normalize(26),
  },
  fontS24: {
    fontSize: Util.normalize(24),
  },
  fontS22: {
    fontSize: Util.normalize(22),
  },
  fontS20: {
    fontSize: Util.normalize(20),
  },
  fontS18: {
    fontSize: Util.normalize(18),
  },
  fontS17: {
    fontSize: Util.normalize(17),
  },
  fontS16: {
    fontSize: Util.normalize(16),
  },
  fontS14: {
    fontSize: Util.normalize(14),
  },
  fontS12: {
    fontSize: Util.normalize(12),
  },
  fontS10: {
    fontSize: Util.normalize(10),
  },
  fontS9: {
    fontSize: Util.normalize(9),
  },
  fontS8: {
    fontSize: Util.normalize(8),
  },
  fontS7: {
    fontSize: Util.normalize(7),
  },
  fontS6: {
    fontSize: Util.normalize(6),
  },
  fontS5: {
    fontSize: Util.normalize(5),
  },
  mr15: {
    marginRight: Util.normalize(15),
  },
  mt50: {
    marginTop: 40,
  },
  mb50: {
    marginBottom: 40,
  },
  ml50: {
    marginLeft: 40,
  },
  mr50: {
    marginRight: 40,
  },
  p10: {
    padding: 10,
  },
  p20: {
    padding: Util.normalize(20),
  },
  p0: {
    padding: 0,
  },
  p1: {
    padding: 1,
  },
  pv10: {
    paddingVertical: 10,
  },
  pv20: {
    paddingVertical: 20,
  },
  pv3: {
    paddingVertical: 3,
  },
  pv5: {
    paddingVertical: 5,
  },
  pv0: {
    paddingVertical: 0,
  },
  ph5: {
    paddingHorizontal: 5,
  },
  p5: {
    padding: Util.normalize(5),
  },
  textLeft: {
    textAlign: "left",
  },
  textRight: {
    textAlign: "right",
  },
  textCenter: {
    textAlign: "center",
  },
  textCenterNew: {
    textAlign: "center",
    justifyContent: "center",
  },
  textAlignVerticalCenter: { textAlignVertical: "center" },
  displayFlex: {
    display: "flex",
  },
  displayNone: {
    display: "none",
  },
  alignContentStart: {
    alignContent: "flex-start",
  },
  alignContentEnd: {
    alignContent: "flex-end",
  },
  alignContentStretch: {
    alignContent: "stretch",
  },
  alignContentCenter: {
    alignContent: "center",
  },
  alignContentBetween: {
    alignContent: "space-between",
  },
  alignContentAround: {
    alignContent: "space-around",
  },
  alignSelfAuto: {
    alignSelf: "auto",
  },
  alignSelfStart: {
    alignSelf: "flex-start",
  },
  alignSelfEnd: {
    alignSelf: "flex-end",
  },
  alignSelfCenter: {
    alignSelf: "center",
  },
  alignSelfStretch: {
    alignSelf: "stretch",
  },
  alignSelfBase: {
    alignSelf: "baseline",
  },
  justifyStart: {
    justifyContent: "flex-start",
  },
  justifyEnd: {
    justifyContent: "flex-end",
  },
  justifyCenter: {
    justifyContent: "center",
  },
  justifyBetween: {
    justifyContent: "space-between",
  },
  justifyAround: {
    justifyContent: "space-around",
  },
  justifyEvenly: {
    justifyContent: "space-evenly",
  },
  flexRow: {
    flexDirection: "row",
  },
  flexRowReverse: {
    flexDirection: "row-reverse",
  },
  flexColumn: {
    flexDirection: "column",
  },
  flexColumnReverse: {
    flexDirection: "column-reverse",
  },
  flexWrap: {
    flexWrap: "wrap",
  },
  flexNowrap: {
    flexWrap: "nowrap",
  },
  flexWrapReverse: {
    flexWrap: "wrap-reverse",
  },
  posAbsolute: {
    position: "absolute",
  },
  posAbsolute: {
    position: "relative",
  },
  objectCenter: {
    justifyContent: "center",
    alignItems: "center",
  },
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
  },
  flex3: {
    flex: 3,
  },
  boxContainer: {
    flex: 1,
    paddingHorizontal: 10,
    width: "100%",
  },
  lgCard: {
    marginTop: 10,
    width: Util.normalize(18),
    alignContent: "center",
    alignItems: "center",
    padding: 5,
    backgroundColor: COLOR.TextColor.White,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  innerBg: {
    paddingLeft: 30,
    paddingRight: 30,
  },
  pageBackground: {
    paddingLeft: 50,
    paddingRight: 50,
  },
  formGroup: {
    width: "100%",
    marginBottom: 5,
  },
  inputHolder: {
    flexDirection: "row",
    display: "flex",
    alignItems: "center",
  },
  textInput: {
    width: "100%",
    flex: 1,
  },
  inputImg: {
    width: 25,
    resizeMode: "contain",
    position: "absolute",
    left: 5,
  },
  inputRight: {
    width: 25,
    margin: "5%",
  },
  labelBtn: {
    height: 30,
  },
  solidBtn: {
    height: 50,
    width: "90%",
  },
  roundBtn: {
    height: 40,
    width: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLOR.EXTRA_COLORS.WHITE,
    borderRadius: 100,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dashboardBlock: {
    padding: 10,
    borderRadius: 5,
  },
  dashPrl: {
    backgroundColor: "#6D80FF",
  },
  dashBlue: {
    backgroundColor: "#3ECAFF",
  },
  dashYellow: {
    backgroundColor: "#FFB74A",
  },
  dashGreen: {
    backgroundColor: "#00B850",
  },
  col6: {
    width: "50%",
    paddingLeft: 10,
    paddingRight: 10,
  },
  manage: {
    marginLeft: -20,
    marginRight: -20,
  },
  listItem: {
    width: "100%",
    borderRadius: 10,
    backgroundColor: COLOR.EXTRA_COLORS.WHITE,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    marginBottom: 10,
  },
  mainCardContainer: {
    width: "100%",
    marginHorizontal: 10,
    backgroundColor: COLOR.EXTRA_COLORS.WHITE,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    alignSelf: "center",
  },
  mainChildContainer: {
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  tbRow: {
    flexDirection: "row",
  },
  notificationList: {
    flexDirection: "row",
    borderColor: "#EFEFEF",
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
  },
  userDetails: {
    height: 50,
    width: 50,
    borderRadius: 50,
    backgroundColor: "#ddd",
    overflow: "hidden",
  },
  tinyImg: {
    resizeMode: "contain",
    height: "100%",
    width: "100%",
  },
  InlineGroup: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  alignItemsCenter: {
    alignItems: "center",
  },
  alignItemsStart: {
    alignItems: "flex-start",
  },
  alignItemsEnd: {
    alignItems: "flex-end",
  },
  themeBackground: {
    backgroundColor: COLOR.APP_THEME,
  },
  themeYellowBackground: {
    backgroundColor: COLOR.EXTRA_COLORS.WHITE,
  },
  grayBackground: {
    backgroundColor: COLOR.EXTRA_COLORS.GREY,
  },
  lightGrayBackground: {
    backgroundColor: COLOR.EXTRA_COLORS.LIGHT_GREY,
  },
  whiteBackground: {
    backgroundColor: COLOR.EXTRA_COLORS.WHITE,
  },
  appBackground: {
    backgroundColor: COLOR.EXTRA_COLORS.BROWN,
  },
  EventBackground: {
    backgroundColor: "#F7F8FA",
  },
  noDataFound: {
    flex: 1,
    height: Util.normalize(100),
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  thinHeading: {
    fontSize: Util.normalize(11),
    fontFamily: "Roboto-Regular",
    includeFontPadding: false,
    textAlign: "left",
    color: COLOR.ThinHeading,
    alignContent: "flex-start",
    alignSelf: "flex-start",
  },

  SubHeading: {
    fontSize: Util.normalize(14),
    fontFamily: "Roboto-Medium",
    includeFontPadding: false,
    textAlign: "left",
    color: COLOR.BLACK,
    alignContent: "flex-start",
    alignSelf: "flex-start",
  },

  SubHeading1: {
    fontSize: Util.normalize(14),
    includeFontPadding: false,
    textAlign: "left",
    color: COLOR.BLACK,
    alignContent: "flex-start",
    alignSelf: "flex-start",
  },

  SubHeadinBlue: {
    fontSize: Util.normalize(11),
    fontFamily: "Roboto-Regular",
    includeFontPadding: false,
    textAlign: "left",
    color: "#0071FF",
    alignContent: "flex-start",
    alignSelf: "flex-start",
  },

  fontSmallest: {
    fontSize: Util.normalize(10),
  },
  fontSmall: {
    fontSize: Util.normalize(12),
  },
  fontMedium: {
    fontSize: Util.normalize(14),
  },
  fontBig: {
    fontSize: Util.normalize(16),
  },
  fontBigger: {
    fontSize: Util.normalize(20),
  },
  fontBiggest: {
    fontSize: Util.normalize(28),
  },
  search: {
    backgroundColor: COLOR.EXTRA_COLORS.WHITE,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    alignSelf: "center",
    alignItems: "center",
    flexDirection: "row",
    margin: 5,
    padding: 5,
    borderRadius: 5,
    height: Util.normalize(8),
    width: "100%",
  },
  searchText: {
    borderBottomColor: COLOR.EXTRA_COLORS.TRANSPARENT,
    borderBottomWidth: 0,
    paddingLeft: 0,
  },
  borderTop1ThemeColor: {
    borderTopWidth: 1,
    borderTopColor: COLOR.APP_THEME,
  },
  borderBottom1ThemeColor: {
    borderBottomWidth: 1,
    borderBottomColor: COLOR.APP_THEME,
  },
  borderTop1Black: {
    borderTopWidth: 1,
    borderTopColor: COLOR.EXTRA_COLORS.BLACK,
  },
  borderBottom1Gray: {
    borderBottomWidth: 1,
    borderBottomColor: COLOR.EXTRA_COLORS.GREY,
  },
  themeBorder: {
    borderWidth: 1,
    borderColor: COLOR.APP_THEME,
    padding: 5,
    borderRadius: 5,
  },
  grayBorder: {
    borderWidth: 1,
    borderColor: COLOR.EXTRA_COLORS.LIGHT_GREY,
    padding: 5,
    borderRadius: 5,
  },
  themeBorder: {
    borderWidth: 0.5,
    borderColor: COLOR.APP_THEME,
    padding: 10,
    borderRadius: 5,
  },
  buttonHeightN: { height: Util.normalize(5) },
  paddingLeft: {
    paddingLeft: 5,
  },
  paddingLeft5: {
    paddingLeft: "5%",
  },
  PSL1: {
    paddingLeft: Util.getHeight(1),
  },
  PSL2: {
    paddingLeft: Util.getHeight(2),
  },
  PSL3: {
    paddingLeft: Util.getHeight(3),
  },
  PST3: {
    paddingTop: Util.getHeight(3),
  },
  PST2: {
    paddingTop: Util.getHeight(2),
  },
};
