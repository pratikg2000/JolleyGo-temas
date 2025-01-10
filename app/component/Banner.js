import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import FastImage from 'react-native-fast-image';
const width = Dimensions.get('window').width * 0.92;
const height = Dimensions.get('window').height * 0.26;

export const BannerSlider = ({ Images, Language }) => {
  const [imgActive, setimgActive] = useState(0);
  const scrollRef = useRef();
  const [newInd, setnewInd] = useState(0);

  // Runs when the component load for the first time
  useEffect(() => {
    const fn = setInterval(() => {
      setnewInd(oldCount => {
        return oldCount === Images.length - 1 ? 0 : oldCount + 1;
      });
    }, 3000);
    return () => {
      clearInterval(fn);
    };
  }, [Images.length]);

  // Script will executed every time newInd updates
  useEffect(() => {
    if (newInd != imgActive) {
      setimgActive(newInd);
    }
    scrollRef.current.scrollTo({
      animated: true,
      x: width * 1.04 * newInd,
      y: 0,
    });
  }, [newInd]);

  const changeHandler = ({ nativeEvent }) => {
    if (nativeEvent) {
      const contentOffset = nativeEvent.contentOffset;
      const viewSize = nativeEvent.layoutMeasurement;
      const slide = Math.floor(contentOffset.x / viewSize.width);
      setnewInd(slide);
      setimgActive(slide);
    }
  };

  function clickDot(i) {
    setnewInd(+i);
  }

  return (
    <View>
      <View>
        <ScrollView
          horizontal
          pagingEnabled
          ref={scrollRef}
          onMomentumScrollEnd={changeHandler}
          showsHorizontalScrollIndicator={false}>
          {Images &&
            Images.map((img, index) => {
              return (
                <View key={index} style={styles.bannerContainer}>
                  <View style={styles.mainBanner}>
                    <View
                      style={{
                        justifyContent: 'center',
                        paddingLeft: 30,
                        maxWidth: '50%',
                        left: 0,
                        zIndex: 1,
                        marginLeft: 2,
                      }}>
                      <Text
                        style={{
                          fontSize: 21,
                          color: '#fff',
                          fontWeight: '800',
                        }}>
                        {Language === 'hi' ? img.title_hi : img.title_en}
                      </Text>
                      <TouchableOpacity>
                        <LinearGradient
                          start={{ x: 0, y: 0 }}
                          end={{ x: 5, y: 1 }}
                          colors={['#B26006', '#F2C380', '#F0D49E']}
                          style={{
                            height: width * 0.08,
                            justifyContent: 'center',
                            paddingLeft: 10,
                            paddingRight: 10,
                            borderRadius: 20,
                            marginTop: 5,
                          }}>
                          <View
                            style={{
                              justifyContent: 'center',
                            }}>
                            <Text
                              style={{
                                textAlign: 'center',
                                color: 'white',
                                fontSize: 13,
                                fontWeight: '700',
                              }}>
                              {Language === 'hi'
                                ? img.action_title_hi
                                : img.action_title_en}
                            </Text>
                          </View>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                    <FastImage
                      source={{ uri: img.banner_image_url }}
                      style={{
                        width: width,
                        height: '100%',
                        resizeMode: 'contain',
                        position: 'absolute',
                      }}
                    />
                  </View>
                </View>
              );
            })}
        </ScrollView>
      </View>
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
    width: width,
    marginRight: width * 0.04,
  },
  mainBanner: {
    position: 'relative',
    flexDirection: 'row',
    height: width * 0.6,
  },
  dotWrap: {
    position: 'absolute',
    bottom: -5,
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
