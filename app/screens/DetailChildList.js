import {
  StyleSheet,
  Text,
  View,
  I18nManager,
  Image,
  Switch,
  Alert,
  ImageBackground,
  TouchableOpacity,
  Linking,
  TextInput,
  FlatList,
} from "react-native";

import React, { useEffect, useRef, useState } from "react";
import CustomStatusBar from "../component/CustomStatusBar";
import { Imp } from "../BasicImport";
import { Icon, CheckBox } from "@rneui/base";
import { useNavigation } from "@react-navigation/native";
import { ScrollView } from "react-native-gesture-handler";
import LangComponent from "../component/ListItems/LangComponent";
import { ButtonCustom, SubmitButton } from "../component/Button";
import Util from "../utilities/util";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "../redux/slices/LangSlice";
import LinearGradient from "react-native-linear-gradient";
import { LoaderIndicator, NoData } from "../component/loader";
import Nav from "../component/Nav/Nav";
import VideoPlayer from "react-native-video-controls";
import CustomStatusBarBlack from "../component/CustomStatusBarBlack";
import {
  addChildListData,
  removeListItems,
} from "../redux/slices/ChildCartList";
import { SwipeListView } from "react-native-swipe-list-view";

const DetailChildList = (props) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [activeStatus, setActiveStatus] = useState(true);
  const [childList, setChildList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  const [childSavedList, setChildSavedList] = useState([]);
  const [pagination, setPagination] = useState({
    limit: 10,
    page: 1,
    isReload: false,
    search: "",
  });
  const [searchData, setSearchData] = useState([]);
  const [searchTimer, setSearchTimer] = useState(null);

  const { navigate } = useNavigation();
  const [loader, setLoader] = useState(false);
  const [, forceUpdate] = useState();
  const saveList = useSelector((state) => state.childList);
  const navigationList = useSelector((state) => state.nav);
  const [listdata, setListData] = useState(saveList || []);

  useEffect(() => {
    setLoader(true);
    Imp.Util.call_get_with_uri_param(
      Imp.Constant.CHILD_ITEMS + props?.route?.params?.id,
      callBack
    );
  }, []);

  React.useEffect(() => {
    if (pagination.search) {
      activeStatus ? searchInList() : null;
    } else {
      Imp.Util.call_get_with_uri_param(
        Imp.Constant.CHILD_ITEMS + props?.route?.params?.id,
        callBack
      );
    }
  }, [pagination]);
  useEffect(() => {
    setChildSavedList(saveList);
    //console.log("childSavedListss", childSavedList);

    forceUpdate(Math.random());
  }, [saveList]);

  function callBack(res) {
   // console.log("res > > ", res);
    setChildList(res);
    setLoader(false);
    setisLoading(false);
    //setTotalCount(res.pagination.total_records);

    //console.log('childList', res);
  }
  function callback(res) {
  //  console.log("res > > ", res);
    childList.push(...res.data);
    setChildList(childList);
    setLoader(false);
    setisLoading(false);
    setTotalCount(res.pagination.total_records);

    //setSearchData(data);
    // setreportData(res.data.data);
    forceUpdate(Math.random());
    //console.log('childList', res);
  }

  const searchInList = (search) => {
    if (pagination.search.length >= 1) {
      if (searchTimer) {
        clearTimeout(searchTimer);
      }
      setSearchTimer(
        setTimeout(() => {
          pagination.page > 1 ? setisLoading(true) : setisLoading(false);
          pagination.page > 1 ? null : setLoader(true);

          let collection =
            `/${props?.route?.params?.id}?search=${pagination.search}` +
            `&page=${pagination.page}`;
          Imp.Util.call_get_with_uri_param(
            Imp.Constant.SEARCH_CHILD_PAGES + collection,
            callback
          );
          //getAnimalDataSearchLocation(res, 'search');
        }, 1000)
      );
    } else {
      clearTimeout(searchTimer);
      setChildList([]);
    }
    //setPlaceHolder(res);
  };

  function findMyItems(id) {
    return childSavedList.some((item) => item.ID === id);
  }

  function itemNav(item, index) {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            if (item.link) {
              Linking.openURL(item.link);
            } else {
              Util.toastMessage("No data found for this category");
            }
          }}
          style={{
            width: Util.getWidth(28),
            justifyContent: "center",
            marginHorizontal: 10,
            marginVertical: 5,
            paddingBottom: Platform.OS === "android" ? 0 : Util.getHeight(2),
            backgroundColor: item?.isActive ? "grey" : "#142569",
            alignContent: "center",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            source={{ uri: item.image }}
            key={index}
            style={{
              width: Util.getHeight(2.8),
              height: Util.getHeight(2.8),
              tintColor: "white",
              flexDirection: "row",
              alignContent: "center",
              alignItems: "center",
            }}
          />
          <Text
            numberOfLines={2}
            style={[
              Imp.GlobalStyle.fontBold,
              {
                color: "white",
                fontSize: 9,
                marginTop: 4,
                width: "100%",
                justifyContent: "center",
                textAlign: "center",
              },
            ]}
          >
            {item?.title?.replace("&#038;", "&")}
          </Text>
        </TouchableOpacity>
      </>
    );
  }

  // React.useEffect(() => {
  //   console.log(pagination.search.length);
  //   searchText();
  // }, [pagination]);

  const searchText = (search) => {
    if (search) {
      let filteredList = saveList.filter((item) => {
        return item.post_title.toLowerCase().includes(search.toLowerCase());
      });
      console.log("first", filteredList);
      setChildSavedList(filteredList);
      forceUpdate(Math.random());
    } else {
      setChildSavedList(saveList);
    }
    //setPlaceHolder(res);
  };

  const handleEndReached = () => {
    console.log("Reached");
    console.log(totalCount, childList.length);
    if (totalCount > childList.length && !isLoading) {
      setPagination({ ...pagination, page: pagination.page + 1 });
    }
  };
  const itemTitles = (item) => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigate("Details", { id: item.ID });
        }}
        style={{
          backgroundColor: "rgba(52, 52, 52, 0.8)",
          shadowOffset: {
            width: 3,
            height: 3,
          },
          shadowOpacity: 0.5,
          shadowRadius: 5,
          elevation: 2,
          justifyContent: "center",
          marginHorizontal: 10,
          marginVertical: 5,
          borderRadius: 20,
          alignContent: "center",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(52, 52, 52, 0.8)",
        }}
      >
        <Image
          resizeMode="cover"
          source={
            item?.post_thumbnail_url
              ? { uri: item?.post_thumbnail_url }
              : Imp.Image.banner
          }
          style={{
            borderWidth: 1,
            width: Util.getWidth(90),
            borderRadius: 20,
            height: Util.getWidth(20),
            flexDirection: "row",
            alignContent: "center",
            alignItems: "center",
          }}
        ></Image>
        <View
          style={[
            {
              borderRadius: 20,
              color: "white",
              position: "absolute",
              backgroundColor: "rgba(52, 52, 52, 0.6)",
              width: "100%",
              height: "100%",
              justifyContent: "center",
            },
          ]}
        ></View>

        <View
          style={{
            width: "100%",
            position: "absolute",
            flexDirection: "column",
            justifyContent: "flex-start",
            paddingHorizontal: 10,
          }}
        >
          <Text
            style={[
              Imp.GlobalStyle.fontSemiBold,
              {
                color: "white",
                fontSize: 15,

                justifyContent: "center",
                textAlign: "left",
              },
            ]}
          >
            {Util.capitalizeFirstLetter(item.post_title)}
          </Text>

          {item?.categories && (
            <Text
              style={[
                Imp.GlobalStyle.fontSemiBold,
                {
                  backgroundColor: "transparent",
                  color: "#C8C8C8",
                  fontSize: 10,

                  justifyContent: "center",
                  textAlign: "left",
                },
              ]}
            >
              {Util.capitalizeFirstLetter(item?.categories).replace(
                "&amp;",
                "&"
              )}
            </Text>
          )}
        </View>
        <TouchableOpacity
          onPress={() => {
            console.log("stored Darta : ", {});

            let items = {};
            items.ID = item.ID;
            items.post_thumbnail_url = item.post_thumbnail_url;
            items.post_title = item.post_title;
            items.categories = item.categories;
            dispatch(addChildListData(items));
          }}
          style={{
            position: "absolute",
            right: Util.getWidth(4),
            top: Util.getHeight(3),

            width: Util.getWidth(9.5),
            height: Util.getWidth(9.5),
          }}
        >
          <Image
            resizeMode="contain"
            source={Imp.Image.clicked}
            style={{
              width: Util.getWidth(9.5),
              tintColor: findMyItems(item.ID) ? "white" : "grey",
              height: Util.getWidth(9.5),
              flexDirection: "row",
              alignContent: "center",
              alignItems: "center",
              alignSelf: "center",
            }}
          ></Image>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const itemTitlesDelete = (item) => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigate("Details", { id: item.ID });
        }}
        style={{
          backgroundColor: "rgba(52, 52, 52, 0.8)",
          shadowOffset: {
            width: 3,
            height: 3,
          },
          shadowOpacity: 0.5,
          shadowRadius: 5,
          elevation: 2,
          justifyContent: "center",
          marginHorizontal: 10,
          marginVertical: 5,
          borderRadius: 20,
          alignContent: "center",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(52, 52, 52, 0.8)",
        }}
      >
        <Image
          resizeMode="cover"
          source={
            item?.post_thumbnail_url
              ? { uri: item?.post_thumbnail_url }
              : Imp.Image.banner
          }
          style={{
            borderWidth: 1,
            width: Util.getWidth(90),
            borderRadius: 20,
            height: Util.getWidth(20),
            flexDirection: "row",
            alignContent: "center",
            alignItems: "center",
          }}
        ></Image>
        <View
          style={[
            {
              borderRadius: 20,

              color: "white",
              position: "absolute",
              backgroundColor: "rgba(52, 52, 52, 0.6)",
              width: "100%",
              height: "100%",
              justifyContent: "center",
            },
          ]}
        ></View>

        <View
          style={{
            width: "100%",
            position: "absolute",
            flexDirection: "column",
            justifyContent: "flex-start",
            paddingHorizontal: 10,
            paddingVertical: Util.getWidth(5),
          }}
        >
          <Text
            style={[
              Imp.GlobalStyle.fontSemiBold,
              {
                color: "white",
                fontSize: 15,

                justifyContent: "center",
                textAlign: "left",
              },
            ]}
          >
            {Util.capitalizeFirstLetter(item.post_title)}
          </Text>
          {item?.categories && (
            <Text
              style={[
                Imp.GlobalStyle.fontSemiBold,
                {
                  backgroundColor: "transparent",
                  color: "#C8C8C8",
                  fontSize: 10,

                  justifyContent: "center",
                  textAlign: "left",
                },
              ]}
            >
              {Util.capitalizeFirstLetter(item?.categories).replace(
                "&amp;",
                "&"
              )}{" "}
            </Text>
          )}
        </View>
        <TouchableOpacity
          onPress={() => {
            dispatch(removeListItems(item.ID));
          }}
          style={{
            position: "absolute",
            right: Util.getWidth(4),
            top: Util.getHeight(3),
            backgroundColor: "white",
            borderRadius: Util.getWidth(7.5),
            width: Util.getWidth(7.5),
            height: Util.getWidth(7.5),
          }}
        >
          <Image
            resizeMode="contain"
            source={Imp.Image.trashIcon}
            style={{
              width: Util.getWidth(7),
              tintColor: "red",
              height: Util.getWidth(7),
              flexDirection: "row",
              alignContent: "center",
              alignItems: "center",
              alignSelf: "center",
            }}
          ></Image>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <CustomStatusBarBlack />
      {loader && <LoaderIndicator />}
      <View
        style={{
          flex: 1,
          width: "100%",
          height: "100%",
          justifyContent: "center",
          backgroundColor: "black",
          alignSelf: "center",
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            paddingTop: Util.getHeight(2),
            paddingBottom: 10,
            width: "100%",
            paddingLeft: 12,
            flexDirection: "row",
            backgroundColor: "black",
            alignItems: "center",
          }}
        >
          <Image
            source={Imp.Image.left}
            style={{
              width: 25,
              height: 25,
              backgroundColor: "transparent",
            }}
          />
          <Text
            style={{
              color: "white",
              fontSize: 18,
              marginLeft: 5,
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            {Util.capitalizeFirstLetter(props?.route?.params?.name)}
          </Text>
        </TouchableOpacity>

        <ImageBackground
          style={{
            flex: 1,
            justifyContent: "center",
            marginTop: Util.getHeight(3),
            width: Util.getWidth(90),
            justifyContent: "center",
            alignSelf: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              height: Util.getHeight(5.5),
              alignItems: "center",
            }}
          >
            <Image
              source={Imp.Image.search}
              style={{ width: 35, height: 35 }}
            />

            <TextInput
              value={pagination.search}
              onChangeText={(val) => {
                setChildList([]);
                setPagination({ ...pagination, search: val, page: 1 });
                activeStatus ? searchInList(val) : searchText(val);
              }}
              placeholder="Search"
              placeholderTextColor="white"
              style={{
                borderBottomColor: "#707070",
                borderBottomWidth: 1,
                width: "80%",
                height: "100%",
                marginLeft: 15,
                fontSize: 18,
                color: "white",
              }}
            />
            {pagination.search && (
              <TouchableOpacity
                onPress={() => {
                  setPagination({
                    ...pagination,
                    search: "",
                    page: 1,
                  });
                }}
              >
                <Text
                  style={[
                    Imp.GlobalStyle.fontS14,
                    Imp.GlobalStyle.fontSemiBold,
                    { color: "#fff" },
                  ]}
                >
                  ✕ {/* &#x2715; This is Hex code for this icon */}
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <View
            style={{
              width: "100%",
              height: 30,
              flexDirection: "row",
              backgroundColor: "transparent",
              marginTop: Util.getHeight(3),
            }}
          >
            <TouchableOpacity
              onPress={() => {
                setActiveStatus(true);
              }}
              style={{
                width: 60,
                height: "100%",
                borderBottomColor: "red",
                marginLeft: 10,
                marginRight: 25,
                borderBottomWidth: activeStatus ? 2 : 0,
              }}
            >
              <Text style={{ color: "white", textAlign: "center" }}>
                Articles
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setActiveStatus(false);
              }}
              style={{
                width: 60,
                height: "100%",
                borderBottomColor: "red",
                borderBottomWidth: !activeStatus ? 2 : 0,
              }}
            >
              <Text style={{ color: "white", textAlign: "center" }}>Saved</Text>
            </TouchableOpacity>
          </View>

          {activeStatus ? (
            <View style={{ flex: 1 }}>
              {childList.length > 0 ? (
                <FlatList
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  scrollEnabled={true}
                  nestedScrollEnabled={true}
                  contentContainerStyle={{
                    marginTop: 10,
                    marginBottom: 20,
                    alignSelf: "center",
                  }}
                  style={{ flex: 1 }}
                  data={childList}
                  extraData={childList}
                  onEndReachedThreshold={0.4}
                  onEndReached={handleEndReached}
                  removeClippedSubviews={true} // Unmount components when outside of window
                  updateCellsBatchingPeriod={30} // Increase time between renders
                  keyExtractor={(item, index) => index.toString()}
                  ListFooterComponent={() => (
                    <View style={{ padding: 30 }}>
                      {isLoading && (
                        <View
                          style={{
                            paddingVertical: 20,
                            backgroundColor: "transparent",
                            alignItems: "center",
                          }}
                        >
                          <Image
                            source={Imp.Image.spinner}
                            style={{
                              height: 30,
                              width: 30,
                              resizeMode: "contain",
                            }}
                          />
                        </View>
                      )}
                    </View>
                  )}
                  renderItem={({ item, index }) => <>{itemTitles(item)}</>}
                />
              ) : (
                <NoData></NoData>
              )}
            </View>
          ) : (
            <View style={{ flex: 1 }}>
              {childSavedList?.length > 0 ? (
                <FlatList
                  scrollEnabled={true}
                  extraData={childSavedList}
                  nestedScrollEnabled={true}
                  showsHorizontalScrollIndicator={false}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{
                    marginTop: 10,
                    marginBottom: 20,
                    alignSelf: "center",
                  }}
                  data={childSavedList}
                  removeClippedSubviews={true} // Unmount components when outside of window
                  updateCellsBatchingPeriod={30} // Increase time between renders
                  onEndReachedThreshold={4}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item, index }) => (
                    <>{itemTitlesDelete(item)}</>
                  )}
                  scrollToEnd={{ Animatable: true }}
                />
              ) : (
                <NoData></NoData>
              )}
            </View>
          )}
        </ImageBackground>
      </View>

      <View
        style={{
          height:
            Platform.OS === "android" ? Util.getHeight(8) : Util.getHeight(9),
          backgroundColor: "#142569",
          flexDirection: "row",
        }}
      >
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          scrollEnabled={true}
          nestedScrollEnabled={true}
          contentContainerStyle={{
            flexDirection: "row",
            justifyContent: "space-between",
            flexGrow: 1,
            backgroundColor: "#142569",
          }}
          data={navigationList?.navBottom}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => <>{itemNav(item, index)}</>}
        />
      </View>
    </>
  );
};

export default DetailChildList;

const styles = StyleSheet.create({
  contacttxt: {
    fontSize: 18,
    color: "black",
    fontFamily: "OpenSans-Bold",
    marginHorizontal: 20,
  },
  line: {
    borderBottomColor: "blue",
    borderBottomWidth: 4,
    width: 40,
    marginTop: 4,
    marginLeft: 23,
  },
  picker: { backgroundColor: "#fff", width: "50%" },
  logoStyle: {
    height: Imp.Util.getHeight(5),
    width: Imp.Util.getWidth(10),
  },
});
