import React from 'react';
import {
  Pressable,
  Image,
  StyleSheet,
  ImageBackground,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Util from '../../utilities/util';

export default ChildItem = ({
  item,
  style,
  onPress,
  index,
  imageKey,
  local,
  height,
}) => {
  return (
      <ImageBackground
        resizeMode="contain"
        source={{uri: item.banner_image_url}}
        key={index}
        style={styles.bannerContainer}>
        <View style={styles.mainBanner}>
          <View
            style={{
              justifyContent: 'center',
              paddingLeft: 30,
              paddingRight: 30,
              width: '48%',
            }}>
            <Text
              style={{
                fontFamily: 'Poppins-Bold',
                fontSize: 18,
                color: '#fff',
              }}>
              {'Language' === 'hi' ? item.title_hi : item.title_en}
            </Text>
            <TouchableOpacity>
              <LinearGradient
                start={{x: 0, y: 0}}
                end={{x: 5, y: 1}}
                colors={['#B26006', '#F2C380', '#F0D49E']}
                style={{
                  width: Util.getWidth(25),
                  height: Util.getHeight(4),
                  justifyContent: 'center',
                  paddingLeft: 10,
                  paddingRight: 10,
                  paddingTop: 4,
                  borderRadius: 20,
                  marginTop: 5,
                }}>
                <Text
                  style={{
                    fontFamily: 'Poppins-Bold',
                    textAlign: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: 12,
                  }}>
                  {'en' === 'hi'
                    ? item.action_title_hi
                    : item.action_title_en}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>

     
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height:'100%'
  },
  bannerContainer: {
    width: '100%',
  },
  mainBanner: {
    position: 'relative',
    flexDirection: 'row',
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

