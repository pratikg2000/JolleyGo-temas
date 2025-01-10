import {
  StyleSheet,
  Text,
  View,
  I18nManager,
  Image,
  Switch,
  Alert,
  ImageBackground,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import CustomStatusBar from '../component/CustomStatusBar';
import {Imp} from '../BasicImport';
import {Icon, CheckBox} from '@rneui/base';
import {useNavigation} from '@react-navigation/native';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';
import LangComponent from '../component/ListItems/LangComponent';
import {ButtonCustom, SubmitButton} from '../component/Button';
import Util from '../utilities/util';
import {useDispatch, useSelector} from 'react-redux';
import {setLanguage} from '../redux/slices/LangSlice';
import LinearGradient from 'react-native-linear-gradient';
import {LoaderIndicator} from '../component/loader';
import Nav from '../component/Nav/Nav';
import VideoPlayer from 'react-native-video-controls';

const FourthAmmendment = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selector = useSelector(state => state.lang);

  return (
    <>
      <Nav Dashboard title={'Add Your Animal'} under={'Animal Infromation'} />

      <View
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          backgroundColor: '#142569',
          alignSelf: 'center',
        }}>
        <Image
          source={Imp.Image.leo}
          style={{
            height: 70,
            width: 70,
            bottom: 0,
            alignSelf: 'center',
            marginTop: -35,
            backgroundColor: 'transparent',
          }}
        />

        <ScrollView
          scrollEnabled={true}
          style={{
            flex: 1,
            width: '100%',
            backgroundColor: '#232323',
          }}
          nestedScrollEnabled={false}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              flx: 1,
              paddingTop: 30,
              paddingBottom: 10,
              width: '100%',
              paddingLeft: 18,
              flexDirection: 'row',
              backgroundColor: '#142569',
              alignItems: 'center',
            }}>
            <Image
              source={Imp.Image.right_arr}
              style={{
                width: 25,
                height: 25,
                backgroundColor: 'transparent',
              }}
            />
            <Text
              style={{
                color: 'white',
                fontSize: 14,
                marginLeft: 10,
                fontWeight: 'bold',
                textAlign: 'center',
              }}>
              THE FOURTH AMENDMENT
            </Text>
          </TouchableOpacity>
          <ImageBackground
            style={{
              flex: 1,
              justifyContent: 'center',

              width: Util.getWidth(90),
              justifyContent: 'center',
              alignSelf: 'center',
            }}>
            <View
              style={{
                flex: 1,
                width: Util.getWidth(90),
                marginTop: 20,
                justifyContent: 'center',
                backgroundColor: '#121212',
                borderRadius: 10,
                paddingHorizontal: 12,
                paddingVertical: 10,
              }}>
              <VideoPlayer
                navigator={navigator}
                style={{
                  height: Util.getHeight(20),
                  width: Util.getWidth(90),
                  marginTop: Util.getHeight(-2),
                  alignSelf: 'center',
                  borderRadius: 22,
                }}
                // onBack={() => setVideoView(false)}
                source={{
                  uri: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
                }}
                disableFullscreen={true}
                disableBack
                disableVolume
                disableSeekbar
              />
              <View
                style={{
                  marginTop: 20,
                  flexDirection: 'row',
                  backgroundColor: '#121212',
                }}>
                <Image
                  style={{
                    tintColor: '#8D8D8D',
                    width: 15,
                    height: 15,
                    alignSelf: 'center',
                  }}
                  source={Imp.Image.clock}
                />
                <Text
                  style={{
                    marginLeft: 10,
                    color: '#8D8D8D',
                    textAlign: 'center',
                    fontSize: 12,
                  }}>
                  May 22, 2020
                </Text>
              </View>
              <Text
                style={{
                  marginTop: Util.getHeight(2),
                  color: 'white',
                  fontSize: 14,
                }}>
                THE FOURTH AMENDMENT
              </Text>
              <Text
                style={{
                  marginTop: Util.getHeight(1),
                  color: 'white',
                  fontSize: 14,
                }}>
                We now have rolling admissions for our HYBRID ONLINE - Legal
                Aspects of Traffic Stops course. Officers can enroll and start
                at an time! For more information. contact us at
                com-ms@lea.agency We now have rolling admissions for our HYBRID
                ONLINE - Legal Aspects of Traffic Stops course.
              </Text>

              <TouchableOpacity
                style={{
                  alignSelf: 'flex-end',
                  marginTop: Util.getHeight(4),
                  marginBottom: 10,

                  width: Util.getWidth(25),
                  backgroundColor: 'red',
                  borderRadius: 10,
                  paddingHorizontal: 8,
                  paddingVertical: 8,
                }}>
                <Text
                  style={{
                    color: 'white',
                    borderRadius: 10,

                    fontSize: 13,
                    textAlign: 'center',
                  }}>
                  Read More
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flex: 1,
                width: Util.getWidth(90),
                marginTop: 10,
                flexDirection: 'row',
                borderRadius: 10,

                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                style={{
                  width: Util.getWidth(43),
                  height: Util.getWidth(30),
                  flexDirection: 'row',
                  backgroundColor: '#121212',
                  borderRadius: 10,
                  justifyContent: 'center',
                }}>
                <Image
                  style={{
                    tintColor: '#8D8D8D',
                    width: Util.getWidth(15),
                    height: Util.getWidth(15),
                    alignSelf: 'center',
                  }}
                  source={Imp.Image.clockb}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: Util.getWidth(43),
                  height: Util.getWidth(30),
                  flexDirection: 'row',
                  backgroundColor: '#121212',
                  borderRadius: 10,
                  justifyContent: 'center',
                }}>
                <Image
                  style={{
                    tintColor: '#8D8D8D',
                    width: Util.getWidth(14),
                    height: Util.getWidth(14),
                    alignSelf: 'center',
                  }}
                  source={Imp.Image.calendarb}
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={{
                alignSelf: 'flex-start',
                marginTop: Util.getHeight(2),
                height: Util.getHeight(7),

                width: Util.getWidth(90),
                backgroundColor: 'red',
                borderRadius: 10,
                paddingHorizontal: 8,
                paddingVertical: 8,
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  color: 'white',
                  borderRadius: 10,
                  fontWeight: 'bold',
                  paddingHorizontal: 15,
                  fontSize: 15,
                  textAlign: 'left',
                }}>
                SEARCH & SIEZURE
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                alignSelf: 'flex-start',
                marginTop: Util.getHeight(2),
                height: Util.getHeight(7),
                width: Util.getWidth(90),
                backgroundColor: 'red',
                borderRadius: 10,
                paddingHorizontal: 8,
                paddingVertical: 8,
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  color: 'white',
                  borderRadius: 10,
                  fontWeight: 'bold',
                  paddingHorizontal: 15,
                  fontSize: 15,
                  textAlign: 'left',
                }}>
                TRAINING EVENTS CALENDAR
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                alignSelf: 'flex-start',
                marginTop: Util.getHeight(2),
                marginBottom: 10,
                height: Util.getHeight(7),
                width: Util.getWidth(90),
                backgroundColor: 'red',
                borderRadius: 10,
                paddingHorizontal: 8,
                paddingVertical: 8,
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  color: 'white',
                  borderRadius: 10,
                  fontWeight: 'bold',
                  paddingHorizontal: 15,
                  fontSize: 15,
                  textAlign: 'left',
                }}>
                LEGAL UPDATES
              </Text>
            </TouchableOpacity>
          </ImageBackground>
        </ScrollView>
      </View>
    </>
  );
};

export default FourthAmmendment;

const styles = StyleSheet.create({
  contacttxt: {
    fontSize: 18,
    color: 'black',
    fontFamily: 'OpenSans-Bold',
    marginHorizontal: 20,
  },
  line: {
    borderBottomColor: 'blue',
    borderBottomWidth: 4,
    width: 40,
    marginTop: 4,
    marginLeft: 23,
  },
  picker: {backgroundColor: '#fff', width: '50%'},
  logoStyle: {
    height: Imp.Util.getHeight(5),
    width: Imp.Util.getWidth(10),
  },
});
