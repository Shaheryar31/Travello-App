import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import OTPTextView from 'react-native-otp-textinput'
import Button from '../Components.js/Button'
import Circle_Button from '../Components.js/Circle_Button'

export default function ForgetPassword({ navigation }) {
    return (
        <SafeAreaView>
            <View>
                <Text style={styles.text1}>
                    Almost there
                </Text>
            </View>
            <View style={{ flexDirection: 'row', paddingTop: 30 }}>
                <Text style={styles.text2}>
                    Please enter the 6-digit code sent to your email
                    <Text style={styles.redColor}> contact.uiuxexperts@gmail.com
                    </Text>
                    <Text style={styles.text2}> for verification.
                    </Text>
                </Text>
            </View>

            <View style={{ width: "100%", paddingHorizontal: 32, paddingTop: 50 }}>
                <OTPTextView style={styles.otp} inputCount={6} />
            </View>
            <View style={{ paddingTop: 50 }}>
                <Button text={'Verify'} navigation={navigation} screenName={'Home'} />
            </View>
            <View style={{ alignItems: 'center', paddingTop: 46 }}>
                <Text style={{ color: 'black', fontWeight: 'semibold', fontSize: 13 }}>
                    Didn’t receive any code? Resend Again
                </Text>
                <Text style={{ fontWeight: 'regular', fontSize: 13, paddingTop: 5 }}>
                    Request a new code in 00:30s
                </Text>
            </View>
            <View style={{ padding: 40 }}>
                <Circle_Button iconColor='white' iconName="left" iconSize="35"
                    navigation={navigation} screenName="LoginPage" />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    text1: {
        fontSize: 36,
        color: 'black',
        fontWeight: 'bold',
        paddingLeft: 15,
        paddingTop: 60,
    },
    text2: {
        fontSize: 18,
        paddingLeft: 15.

    },
    redColor: {
        color: '#FF3951',

    },
    otp: {
        width: 36,
        height: 36,
        backgroundColor: '#C4C4C4',
        color: 'black',
        borderRadius: 8,
        textAlign: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0.5,



    },


})