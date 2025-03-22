import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  TextInput,
  Platform,
  RefreshControl,
  ScrollView,
  PermissionsAndroid,
} from "react-native";

import React, { useState, useEffect } from "react";
import CustomStatusBar from "../component/CustomStatusBar";
import { Imp } from "../BasicImport";
import { Style } from "./Style";
import { BannerSlider } from "../component/Banner/Banner";
import Search from "../component/Search/Search";
import { LoaderIndicator, NoData } from "../component/loader";
// import PostFilter from '../component/PostFilter/PostFilter';
// import ListCard from '../component/Testimonial/ListCard';
// import Tips from '../component/Testimonial/Tips';
import Util from "../utilities/util";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-simple-toast";
import { useNavigation } from "@react-navigation/native";
import Nav from "../component/Nav/Nav";

import { Image } from "react-native";
import { BlurView } from "@react-native-community/blur";

import { FlatList } from "react-native-gesture-handler";
import { addBottomNavList } from "../redux/slices/bottomNav";
import { addMenuItems } from "../redux/slices/authSlice";
import SmsListener from "@ernestbies/react-native-android-sms-listener";
import SmsAndroid from "react-native-get-sms-android";
import KeepAwake from "react-native-keep-awake";

const Dashboard = (props) => {
  const [loader, setLoader] = useState(false);
  const [smsData, setSmsData] = useState([]);
  const [smsStatus, setSmsStatus] = useState(null);

  const [parentItems, setParentitems] = useState([]);
  const [footeritems, setFooterItems] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  const dispatch = useDispatch();

  const { navigate } = useNavigation();
  //Pagination
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    isReload: false,
  });
  const [filter, setFilter] = useState({
    animal_type_id: "",
    breedId: "",
    breedName: "",
    priceType: "",
    priceHeading: "",
    showFilter: false,
    lat: "",
    long: "",
    filterType: "latest",
    animalName: "",
    breedName: "",
  });
  const [totalCount, setTotalCount] = useState(0);
  useEffect(() => {
    const unsubscribe = props.navigation.addListener("focus", () => {
      setSmsStatus(Math.random());
    });
    return unsubscribe;
  }, [props.navigation]);
  useEffect(() => {
    async function requestLocationPermission() {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_SMS,
          PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
          {
            title: "SMS Access Required",
            message: "This App needs to Access your SMS",
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        } else {
          Util.toastMessage("Please allow this app to access your SMS.");
        }
      } catch (err) {
        console.warn(err);
      }
    }
    requestLocationPermission();
  }, []);

  useEffect(() => {
    const filter = {
      box: "inbox",
      // bodyRegex:"" //regex
      //body:"selam",
      //adress:"+905545455"
      //minDate: 123213213,
      //maxDate:12312321321
      // read: 0,

      indexFrom: 0,
      maxCount: 10,
    };
    SmsAndroid.list(
      JSON.stringify(filter),
      (fail) => {
        console.log("fail", fail);
      },
      (count, smsList) => {
        console.log("count", count);
        console.log("smsList", JSON.parse(smsList));
        setSmsData(JSON.parse(smsList));
      }
    );
  }, [smsStatus]);
   useEffect(() => {
     const subscribe = SmsListener.addListener((message) => {
       console.log("gelen sms", message);
     });
     return () => subscribe.remove();
   }, []);
  const handleEndReached = () => {
    //.log('Reached');
    // console.log(totalCount, animalData?.animals?.length);
    // if (totalCount > animalData?.animals?.length && !FilterLoding) {
    //   setcurFilter({...curFilter, page: curFilter.page + 1});
    // }
  };

  function itemTitles(item, index) {
    return (
      <>
        <TouchableOpacity
          onPress={() => {}}
          style={{
            borderRadius: 10,
            width: "95%",
            margin: 10,
            borderWidth: 1,
            paddingVertical: 5,
            borderColor: "grey",
            justifyContent: "center",
          }}
        >
          <Text
            style={[
              Imp.GlobalStyle.fontSemiBold,
              {
                color: "black",
                fontSize: Util.normalize(10),
                width: "100%",
                paddingHorizontal: 10,
              },
            ]}
          >
            {item?.body}
          </Text>
        </TouchableOpacity>
      </>
    );
  }

  return (
    <>
      <Nav Dashboard title={""} under={""} />
      <KeepAwake />
      <View
        style={{
          flex: 1,
          width: "100%",
          height: "100%",
          justifyContent: "center",
          backgroundColor: "white",
          alignSelf: "center",
        }}
      >
        {/* <Image
          source={Imp.Image.leo}
          style={{
            height: Util.getHeight(8.2),
            width: Util.getHeight(8.2),
            bottom: 0,
            alignSelf: 'center',
            backgroundColor: 'transparent',
          }}
        /> */}
        {/* {loader && <LoaderIndicator />} */}

        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          scrollEnabled={true}
          style={{
            flex: 1,
            width: "100%",

            backgroundColor: "white",
          }}
          nestedScrollEnabled={true}
        >
          <View
            style={{
              flex: 1,
              width: "98%",
              justifyContent: "center",
              backgroundColor: "white",
              alignSelf: "center",
            }}
          >
            <View style={[Style.innerView, { marginTop: 20 }]}>
              {/* <BannerSlider Images={sliderData} /> */}
            </View>
            <View>
              <FlatList
                scrollEnabled={true}
                nestedScrollEnabled={true}
                contentContainerStyle={{
                  flex: 1,
                  marginTop: 10,
                  marginBottom: 20,
                  alignSelf: "center",
                  width: "100%",
                }}
                data={smsData}
                extraData={smsData}
                removeClippedSubviews={true} // Unmount components when outside of window
                updateCellsBatchingPeriod={30} // Increase time between renders
                onEndReached={handleEndReached}
                onEndReachedThreshold={4}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => <>{itemTitles(item)}</>}
              />
            </View>
          </View>
        </ScrollView>
      </View>

      {/* <View
        style={{
          height:
            Platform.OS === 'android' ? Util.getHeight(8) : Util.getHeight(9),
          backgroundColor: '#142569',
          flexDirection: 'row',
        }}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          scrollEnabled={true}
          nestedScrollEnabled={true}
          contentContainerStyle={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            flexGrow: 1,
            backgroundColor: '#142569',
          }}
          data={footeritems}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => <>{itemNav(item, index)}</>}
        />
      </View> */}
    </>
  );
};

export default Dashboard;
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  splashLogo: {
    height: Imp.Util.getHeight(30),
    width: Imp.Util.getWidth(50),
  },
  container: {
    width: "100%",
    // paddingBottom: Imp.Util.getHeight(5),
  },

  logoStyleStatic: {
    height: Imp.Util.getHeight(15),
    width: Imp.Util.getWidth(15),
  },
  logoStyle: {
    height: Imp.Util.getHeight(350),
    width: Imp.Util.getWidth(350),
  },
  slide: {
    flex: 1, // Take up all screen
    height: "20%",
    backgroundColor: "white",
    alignItems: "center", // Center horizontally
  },
  text: {
    color: "black",
    fontSize: Imp.Util.normalize(15),
    textAlign: "center",
  },
  button: {
    color: Imp.COLOR.EXTRA_COLORS.WHITE,
    fontFamily: "Avenir",
    fontSize: Imp.Util.normalize(14),
    textAlign: "center",
    padding: Imp.Util.normalize(5),
    backgroundColor: Imp.COLOR.APP_THEME,
    paddingHorizontal: Imp.Util.normalize(10),
    position: "absolute",
    alignSelf: "center",
    width: Imp.Util.getWidth(30),
    bottom: Imp.Util.normalize(40),
    zIndex: 100000,
  },
  call: {
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f4b43b",
    borderRadius: 20,
    margin: 10,
    overflow: "hidden",
    width: Imp.Util.getWidth(30),
    height: Imp.Util.getWidth(10),
  },
  profileBtn: {
    fontFamily: "Poppins-Regular",
    includeFontPadding: false,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "900",
    color: "#fff",
  },
  filterLogo: {
    width: 10,
    height: 10,
    marginLeft: 5,
    resizeMode: "contain",
  },
  sortStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignContent: "center",
    height: Util.getHeight(3),
    borderRadius: 10,
    backgroundColor: "white",
    elevation: 5,
    paddingLeft: 10,
    paddingRight: 10,

    marginLeft: 5,
    shadowColor: "grey",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  modalView: {
    flex: 1,
    borderRadius: 5,
    marginHorizontal: 1,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: "center",
    elevation: 4,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    width: Util.getHeight(18.5),
    shadowColor: "grey",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,

    height: Util.getHeight(3),
    flexDirection: "row",
    alignContent: "center",
    alignItems: "center",
  },
  textInputOuter: {
    flexDirection: "row",
    height: 40,
    width: "95%",
    borderWidth: 1,
    borderColor: Imp.COLOR.EXTRA_COLORS.GREY,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  txtInput: {
    fontFamily: "Poppins-Regular",
    includeFontPadding: false,
    width: "90%",
    height: Util.getHeight(5),
    color: "black",
    paddingLeft: 15,
    fontSize: 11,
    textAlignVertical: "center",
  },
});
