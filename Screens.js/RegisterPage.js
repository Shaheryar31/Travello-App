import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import wellcome from '../Assests.js/wellcome.png'
import InputText from '../Components.js/InputText.js'
import Button from '../Components.js/Button.js'

export default function RegisterPage({ navigation }) {
    const [username, setUserName] = useState('');
    const [email, setemail] = useState('');
    const [usernumber, setUserNumber] = useState('');
    const [password, setPassword] = useState('');

    const navigatetologinPage = () => {
        navigation.navigate('LoginPage');
    }
    return (
        <SafeAreaView>
            <View style={{ paddingLeft: 75, paddingTop: 10 }}>
                <Image source={wellcome} />
            </View>
            <View style={loginstyles.textContainer}>
                <Text style={loginstyles.text}>Get Started</Text>
                <Text style={loginstyles.text2}>   by creating a free account.</Text>
            </View>
            <View>
                <InputText
                    iconName="person-outline"
                    placeholder="Full Name"
                    value={username}
                    onChangeText={setUserName}
                    keyboardType="defult"
                />
                <InputText
                    iconName="mail-outline"
                    placeholder="Valid Email"
                    value={email}
                    onChangeText={setemail}
                    keyboardType="email-address"
                />
                <InputText
                    iconName="phone-portrait-outline"
                    placeholder="Phone Number"
                    value={usernumber}
                    onChangeText={setUserNumber}
                    keyboardType="phone-pad"
                />
                <InputText
                    iconName="eye-off-outline"
                    placeholder="Strong Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
            </View>
            <View style={loginstyles.main}>
                <View style={loginstyles.radioWrapper}>
                    <View style={loginstyles.radio}></View>
                    <Text style={loginstyles.radioText}>By checking the box you agree to our</Text>
                    <Text style={loginstyles.redColor}> Terms</Text>
                    <Text style={loginstyles.radioText}>and</Text>
                    <Text style={loginstyles.redColor}> Conditions</Text>
                </View>
            </View>
            <View style={loginstyles.bottomButton}>
                <Button iconColor='white' iconName="right"
                    iconSize="20" navigation={navigation} screenName="Home" text={'Next'} />
            </View>
            <View style={loginstyles.member}>
                <Text>Already a member ?</Text>
                <TouchableOpacity onPress={navigatetologinPage}>
                    <Text style={loginstyles.loginIn}> Login in</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}

const loginstyles = StyleSheet.create({
    textContainer: {
        position: 'absolute',
        zIndex: 1,
        paddingLeft: 105,
        paddingTop: 138,
    },
    text: {
        alignItems: "center",
        fontSize: 30,
        fontWeight: 'bold',
        color: 'black'
    },
    text2: {
        alignItems: "center",
        fontSize: 12,

    },
    radioText: {
        fontSize: 9,
        color: 'black',
        paddingLeft: 5,
    },
    radio: {
        height: 15,
        width: 15,
        borderRadius: 5,
        borderColor: '#C4C4C4',
        opacity: 0.5,
        borderWidth: 2,
    },
    radioWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    main: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        justifyContent: 'space-between',
    },
    bottomButton: {
        paddingTop: 30,
    },
    member: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    redColor: {
        color: '#FF3951',
        fontSize: 9,
    },
    loginIn: {
        color: '#FF3951',
    },
}
)
