
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Util from '../../utilities/util';
const width = Dimensions.get('window').width * 0.92;
const height = Dimensions.get('window').height * 0.26;



export const BannerSlider = ({Images,Language}) => {
  const [imgActive, setimgActive] = useState(0);
  const scrollRef = useRef();
  const [newInd, setnewInd] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      if (newInd < Images.length) {
        scrollRef?.current?.scrollTo({
          animated: true,
          y: 0,
          x: width * 1.04 * newInd,
        });
        setnewInd(newInd + 1);
        setimgActive(newInd);
      } else {
        scrollRef?.current?.scrollTo({
          animated: true,
          y: 0,
          x: 0,
        });
        setnewInd(0);
      }
    }, 3000);
  }, [newInd]);

  const changeHandler = ({nativeEvent}) => {
    if (nativeEvent) {
      const slide = Math.ceil(
        nativeEvent.contentOffset.x / nativeEvent.layoutMeasurement.width,
      );
      if (slide != imgActive) {
        setimgActive(slide);
      }
    }
  };

  function clickDot(i) {
    console.log('This is c1');
    if (i) {
      setimgActive(i);
      console.log('This is a', i);
    }
    scrollRef?.current?.scrollTo({
      animated: true,
      y: 0,
      x: width * 1.04 * i,
    });
  }

  return (
    <View
      style={{
        width: Util.getWidth(90),
        borderRadius: 20,
        justifyContent: 'center',
        alignSelf: 'center',
        alignContent: 'center',
        alignItems: 'center',
      }}>
      <ScrollView
        horizontal
        pagingEnabled
        ref={scrollRef}
        onScroll={changeHandler}
        showsHorizontalScrollIndicator={false}>
        {Images &&
          Images.map((img, index) => {
            return (
              <View key={index} style={styles.bannerContainer}>
                <Image
                  source={{uri: img.banner_image_url}}
                  style={{
                    width: '100%',
                    left: Util.getWidth(20),
                    justifyContent: 'flex-end',
                    resizeMode: 'contain',
                    position: 'absolute',
                    height: Util.getHeight(22),
                    zIndex:1
                  }}
                />
                <View style={styles.mainBanner}>
                  <View
                    style={{
                      justifyContent: 'center',
                      paddingLeft: 30,
                      paddingRight: 30,

                      width: '50%',
                    }}>
                    <Text
                      style={{
                        fontFamily: 'Poppins-Bold',
                        fontSize: 22,
                        color: '#fff',
                      }}>
                      {Language === 'hi'
                        ? img.action_title_hi
                        : img.action_title_en}
                    </Text>
                    <TouchableOpacity>
                      <LinearGradient
                        start={{x: 0, y: 0}}
                        end={{x: 5, y: 1}}
                        colors={['#B26006', '#F2C380', '#F0D49E']}
                        style={{
                          width: Util.getWidth(25),
                          height: Util.getHeight(5),
                          justifyContent: 'center',
                          paddingLeft: 10,
                          paddingRight: 10,
                          borderRadius: 20,
                          marginTop: Util.getHeight(2),
                        }}>
                        <View
                          style={{
                            justifyContent: 'center',
                          }}>
                          <Text
                            style={{
                              fontFamily:'Poppins-Bold',
                              textAlign: 'center',
                              color: 'white',
                              fontSize: 13,
                            }}>
                         s
                          </Text>
                        </View>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })}
      </ScrollView>
      <View style={styles.dotWrap}>
        <View style={styles.dotBox}>
          {Images.map((e, i) => {
            return (
              <Text
                key={i}
                style={imgActive == i ? styles.dotActive : styles.dot}
                onPress={() => clickDot(i)}>
                ⬤
              </Text>
            );
          })}
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  bannerContainer: {
    width: Util.getWidth(90),
    backgroundColor: '#A1CD6F',
    borderRadius: 20,
    height: Util.getHeight(22),
  },
  mainBanner: {
    position: 'relative',
    flexDirection: 'row',
    height: Util.getHeight(22),
  },
  dotWrap: {
    position: 'absolute',
    bottom: Util.getHeight(-3.5),
    alignSelf: 'center',
  },
  dotBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    margin: 3,
    color: '#f4b43b',
    fontSize: 8,
    paddingHorizontal: 3,
    paddingTop: 1.6,
    borderWidth: 2,
    borderColor: '#f4b43b',
    textAlign: 'center',
    borderRadius: 50,
  },
  dot: {
    margin: 3,
    color: '#c57d4c',
  },
});