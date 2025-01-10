import { View, Text, TouchableOpacity, Modal } from 'react-native'
import React, { useEffect } from 'react'
import { StyleSheet } from 'react-native';
import { Image } from 'react-native';
import { Imp } from '../../BasicImport';
import { useState } from 'react';

const StarPopup = (props) => {
    const [modalVisibleStatus, setModalVisibleStatus] = useState(true);
    const [animationNumber, setAnimationNumber] = useState(0)
    const [Up, setUp] = useState(true)
    const elements = [1, 2, 3, 4, 5]

    useEffect(() => {
        const go = setTimeout(() => {
            if (Up) {
                setAnimationNumber((p) => p + 1)
            }
        }, 400)
        if (animationNumber == 6) {
            setUp(false)
            return () => {
                clearTimeout(go)
            }
        }
    }, [animationNumber])


    return (
        <Modal
            transparent={true}
            animationType={'fade'}
            visible={modalVisibleStatus}
            onRequestClose={() => {
            }}>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setModalVisibleStatus(false)}
                style={{
                    flex: 1,
                    width: '100%',
                    height: '20%',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'rgba(0,0,0,0.7)',
                }}>
                <TouchableOpacity activeOpacity={1} style={styles.popup} onPress={() => { }}>
                    <View>
                        <Text style={styles.heading}>Rate Us</Text>
                    </View>
                    <View style={styles.canContainer}>
                        <View style={styles.can}>
                            {Up ? <>
                                {elements.map((element, key) => {
                                    if (element == animationNumber) {
                                        return <View key={key} style={{ width: 70, height: 70, position: 'relative', overflow: 'visible' }}>
                                            <Image style={[styles.image, { width: 75, height: 75, position: 'absolute', top: -5 }]} key={key} source={Imp.Image.starGif} />
                                        </View>
                                    } else if (element >= animationNumber) {
                                        return <Image style={styles.image} key={key} source={Imp.Image.starLined} />
                                    } else {
                                        return <Image style={styles.image} key={key} source={Imp.Image.starFilled} />
                                    }
                                })
                                }
                            </> : (
                                <>
                                    {elements.map((element, key) => {
                                        if (element > props.parentValue) {
                                            {/* console.log('1', element) */ }
                                            return <TouchableOpacity
                                                key={key}
                                                onPress={() => {
                                                    // console.log(element)
                                                    props.setParent(element)
                                                }}>
                                                <Image
                                                    style={styles.image}
                                                    source={Imp.Image.starLined}
                                                />
                                            </TouchableOpacity>
                                        } else {
                                            {/* console.log('2', element) */ }
                                            return <TouchableOpacity
                                                key={key}
                                                onPress={() => {
                                                    props.setParent(element)
                                                }}>
                                                <Image style={styles.image} key={key} source={Imp.Image.starFilled} />
                                            </TouchableOpacity>

                                        }
                                    })}

                                </>
                            )}
                        </View>
                    </View>
                    <View>
                        <TouchableOpacity onPress={() => setModalVisibleStatus(false)}>
                            <Text style={styles.cancel}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    )
}

export default StarPopup;

const styles = StyleSheet.create({
    heading: {
        fontSize: 22,
        textAlign: 'center',
        color: '#000',
        fontWeight: '700',
        fontFamily: 'Poppins-Bold',
    },
    popup: {
        width: '95%',
        height: 200,
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingVertical: 15,
        justifyContent: 'space-between',
    },
    can: {
        flexDirection: 'row',
        borderRadius: 50,
        justifyContent: 'space-between'
    },
    image: {
        width: 70,
        height: 70,
        resizeMode: 'contain',
        // backgroundColor: 'rgba(0,0,0,0.9)',
    },
    cancel: {
        textAlign: 'center',
        fontSize: 23,
        paddingBottom: 15,
        fontFamily: 'Poppins-Regular',
    },
})

