import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Util from '../../utilities/util';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import {Item} from 'react-native-paper/lib/typescript/components/List/List';
import {Imp} from '../../BasicImport';
const width = Util.getWidth(95);

export const BannerSlider = ({Images, Language}) => {
  const [imgActive, setimgActive] = useState(0);
  const scrollRef = useRef();
  const [newInd, setnewInd] = useState(0); // (It means new Index)
  const {navigate} = useNavigation();

  // Runs when the component load for the first time
  useEffect(() => {
    const fn = setInterval(() => {
      setnewInd(oldCount => {
        return oldCount === Images.length - 1 ? 0 : oldCount + 1;
      });
    }, 6000);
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

  const changeHandler = ({nativeEvent}) => {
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
    <>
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
                  <TouchableOpacity
                    key={index}
                    style={styles.bannerContainer}
                    onPress={() => {
                      navigate('Details', {
                        id: img.id,
                      });
                    }}>
                    <View style={styles.mainBanner}>
                      <FastImage
                        resizeMode="cover"
                        source={{
                          uri: img.image,
                        }}
                        style={{
                          width: Util.getWidth(90),
                          height: '100%',
                          alignSelf: 'center',
                          position: 'absolute',
                          borderRadius: 22,
                        }}
                      />

                      <Text
                        style={[
                          Imp.GlobalStyle.fontBold,
                          {
                            width: Util.getWidth(80),
                            position: 'absolute',
                            justifyContent: 'center',
                            textAlign: 'center',
                            fontSize: 20,
                            color: 'white',
                            alignSelf: 'center',
                          },
                        ]}>
                        {img.title}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
          </ScrollView>
        </View>
        {/* <View style={styles.dotWrap}>
          <View style={styles.dotBox}>
            {Images.map((e, i) => {
              return (
                <View
                  key={i}
                  style={imgActive == i ? styles.dotActive : styles.dot}
                  onPress={() => clickDot(i)}>
                  <View
                    key={i}
                    style={imgActive == i ? styles.dotActives : null}
                  />
                </View>
              );
            })}
          </View>
        </View> */}
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  bannerContainer: {
    width: width,
    marginRight: width * 0.046,
    borderRadius: 22,
  },
  mainBanner: {
    position: 'relative',
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    height: width * 0.5,
    borderRadius: 22,
  },
  dotWrap: {
    position: 'absolute',
    bottom: Util.getHeight(-3),
    alignSelf: 'center',
  },
  dotBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: {
    height: 18,
    width: 18,
    borderRadius: 18,
    backgroundColor: 'white',
    paddingHorizontal: 3,
    borderWidth: 2,
    margin: 3,

    borderColor: '#f4b43b',
    overflow: 'visible',
    alignItems: 'center',
  },
  dot: {
    height: 10,
    width: 10,
    borderRadius: 10,
    margin: 3,
    backgroundColor: '#c57d4c',
    fontFamily: 'Poppins-Regular',
  },
  dotActives: {
    height: 6,
    width: 6,
    borderRadius: 6,
    margin: 3,
    alignSelf: 'center',
    marginTop: 4,
    justifyContent: 'center',
    backgroundColor: '#f4b43b',
    fontFamily: 'Poppins-Regular',
  },
});
