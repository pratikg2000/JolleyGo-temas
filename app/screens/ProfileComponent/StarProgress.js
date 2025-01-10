import {
    View,
    Text,
    StyleSheet,
    Image,
    SafeAreaView,
    Animated,
    TouchableOpacity,
    Platform
} from 'react-native'
import React, { useEffect, useRef } from 'react'
import { Imp } from '../../BasicImport';
import { useState } from 'react';
import { Dimensions } from 'react-native';
import Label from './Label';

const WIDTH = Dimensions.get('window').width;

const StarProgress = ({ parentValue = 0, setParent, startAnimation }) => {
    const animatedValue = useRef(new Animated.Value(0)).current;
    const tags = ['Very Brown', 'Bad', 'Exactly', 'Good', 'Best',];

    useEffect(() => {
        Animated.timing(animatedValue, {
            useNativeDriver: false,
            toValue: parentValue >= 5 ? 4 : (parentValue - 1 >= 0 ? parentValue - 1 : 0),
            duration: 500,
        }).start()
    }, [parentValue])

    return (
      <SafeAreaView style={styles.container}>
        <View style={{width: '98%'}}>
          <Animated.View
            style={[
              {
                backgroundColor: '#7b411e',
                height: 7,
                zIndex: 1,
                elevation: 1,
                borderRadius: 20,
                alignItems: 'flex-end',
                overflow: 'visible',
                paddingLeft: parentValue == 0 ? 20 : 0,
              },
              {
                width: animatedValue.interpolate({
                  inputRange: [0, 4],
                  outputRange: [0, WIDTH - 50],
                }),
              },
            ]}>
            <View
              style={{
                width: 18,
                height: 18,
                backgroundColor: '#fff',
                borderWidth: 5,
                borderRadius: 18,
                overflow: 'hidden',
                borderColor: '#89c14b',
                top: -7,
                left: parentValue == 0 ? 0 : 5,
                fontFamily: 'Poppins-Regular',
              }}></View>
          </Animated.View>
          <View
            style={{
              width: '100%',
              height: 7,
              top: -7,
              backgroundColor: '#ccc',
              borderRadius: 20,
            }}></View>
        </View>
        <View style={{width: '100%', elevation: 5, zIndex: 5}}>
          <View style={styles.tagContainerr}>
            {tags.map((tag, key) => {
              return (
                <TouchableOpacity
                  key={key}
                  style={styles.tag}
                  onPress={() => setParent(key + 1)}
                  onPressIn={() => setParent(key + 1)}
                  activeOpacity={0.7}>
                  <View activeOpacity={0.5}>
                    <Label
                      tag={tag}
                      setParent={() => setParent(key + 1)}
                      parentValue={parentValue}
                      id={key + 1}
                      startAnimation={startAnimation}
                    />
                    {/* <Text style={styles.tagText}>{tag}</Text> */}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </SafeAreaView>
    );
}

export default StarProgress;

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 30,
    },
    tagContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        paddingHorizontal: 1,
    },
    tagContainerr: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        paddingHorizontal: Platform.OS==='android'?3:8,
    },
    tag: {
        width: '25%',
        zIndex: 5,
        elevation: 5,
        backgroundColor: '#000',
    },
    star: {
        position: 'absolute',
        zIndex: 11,
        width: 20,
        height: 20,
        resizeMode: 'contain',
        top: -40,
        left: -11,
    },
    tagText: {
        fontWeight: '200',
        fontSize: 11,
        position: 'absolute',
        width: Imp.Util.getWidth(16),
        paddingTop: 35,
        marginTop: -35,
        left: -8,
        fontFamily: 'Poppins-Bold',
    },
})

