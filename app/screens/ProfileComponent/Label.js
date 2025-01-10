import { View, Text, StyleSheet, TouchableOpacity, Image, Animated } from 'react-native'
import React, { useState } from 'react'
import { useEffect } from 'react';
import { Imp } from '../../BasicImport';

const Label = ({ tag, parentValue, id, setParent, startAnimation }) => {
    const opacity = new Animated.Value(1);
    const [anime, setanime] = useState(false)
    // useEffect(() => {
    //     if (startAnimation) {
    //         Animated.spring(opacity, {
    //             toValue: 2,
    //             friction: 1,
    //             duration: 1000,
    //         }).start();
    //         setTimeout(() => {
    //             Animated.spring(opacity, {
    //                 toValue: 1,
    //                 friction: 2,
    //                 duration: 1000,
    //             }).start();
    //         }, 200);
    //     }
    // }, [startAnimation])

    // const AnimatedIcon = Animated.createAnimatedComponent(Image);

    useEffect(() => {
        if (id == parentValue) {
            setanime(true)
            setTimeout(() => {
                setanime(false)
            }, 2000);
        }
    }, [parentValue])


    const clickHandler = () => {
        setParent()
        setanime(true)
        setTimeout(() => {
            setanime(false)
        }, 2000);
    }

    return (
        <TouchableOpacity
            activeOpacity={1}
            style={styles.tag}
            onPress={clickHandler}
            onPressIn={clickHandler}
        >
            {anime ? (
                <Image source={Imp.Image.starGif} style={styles.star} />
            ) : (
                <>
                    {parentValue >= id ? (
                        <Image source={Imp.Image.starFilled} style={styles.star} />
                    ) : (
                        <Image source={Imp.Image.starLined} style={styles.star} />
                    )}
                </>
            )}
        </TouchableOpacity>
    )
}

export default Label;


const styles = StyleSheet.create({
    star: {
        position: 'absolute',
        zIndex: 11,
        width: 50,
        height: 50,
        resizeMode: 'contain',
        top: -60,
        left: -25,
    },
})

