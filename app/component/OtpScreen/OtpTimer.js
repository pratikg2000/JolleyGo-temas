import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Imp } from '../../BasicImport';

const OtpTimer = ({ onSubmit, isTiming, setIsTiming }) => {
    const [time, setTime] = useState(30);
    useEffect(() => {
        if (!isTiming) { return; } else {
            const timer = setInterval(() => {
                setTime(t => t - 1)
            }, 1000);
            setTimeout(() => {
                setTime(30)
                setIsTiming(false)
                clearInterval(timer)
            }, 30000);
        }
    }, [isTiming])


    return (
        <TouchableOpacity>
            <Text
                style={[
                    Imp.GlobalStyle.fontSemiBold,
                    Imp.GlobalStyle.fontS13,
                    { color: Imp.COLOR.EXTRA_COLORS.ORANGE },
                ]}
                onPress={() => {
                    if (isTiming) return;
                    onSubmit('resend');
                    // getHash();
                }}>
               Resend
            </Text>
        </TouchableOpacity>
    )
}

export default OtpTimer;
