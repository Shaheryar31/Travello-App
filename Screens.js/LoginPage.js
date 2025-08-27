import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import wellcome from '../Assests.js/wellcome.png'
import InputText from '../Components.js/InputText.js'
import Button from '../Components.js/Button.js'


export default function LoginPage({ navigation }) {

    const [email, setemail] = useState('');
    const [password, setPassword] = useState('');

    const navigateToRegister = () => {
        navigation.navigate('Register'); // 'Register' should match the name of the screen in your navigator
    };
    const navigateToForget = () => {
        navigation.navigate('Forget'); // 'Register' should match the name of the screen in your navigator
    };

    return (
        <SafeAreaView>
            <View style={{ paddingLeft: 75, paddingTop: 50 }}>
                <Image source={wellcome} />
            </View>
            <View style={loginstyles.textContainer}>
                <Text style={loginstyles.text}>Welcome back</Text>
                <Text style={loginstyles.text2}>sign in to access your account</Text>
            </View>
            <InputText
                iconName="mail-outline"
                placeholder="Enter your email"
                value={email}
                onChangeText={setemail}
                keyboardType="email-address" mail-outline
            />
            <InputText
                iconName="eye-off-outline"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <View style={loginstyles.main}>
                <View style={loginstyles.radioWrapper}>
                    <View style={loginstyles.radio}></View>
                    <Text style={loginstyles.radioText}>Remember me</Text>
                </View>
                <TouchableOpacity onPress={navigateToForget}>
                    <View>
                        <Text style={loginstyles.FgPass}>
                            Forget password ?
                        </Text>
                    </View>
                </TouchableOpacity>
            </View>
            <View style={loginstyles.bottomButton}>
                <Button iconColor='white' iconName="right"
                    iconSize="20" navigation={navigation} screenName="Home" text={'Next'} />
            </View>
            <View style={loginstyles.newMember}>
                <Text>New member ?</Text>
                <TouchableOpacity onPress={navigateToRegister}>
                    <Text style={loginstyles.registerName}
                    > Register now
                    </Text>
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
        paddingTop: 185,
    },
    text: {
        alignItems: "center",
        fontSize: 24,
        fontWeight: 'bold',
        color: 'black'
    },
    text2: {
        alignItems: "center",
        fontSize: 12,

    },
    radioText: {
        fontSize: 12,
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
        paddingLeft: 15,
    },
    FgPass: {
        flexDirection: 'row',
        color: '#FF3951',
        paddingEnd: 10,

    },
    main: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        justifyContent: 'space-between', // This will push the button to the bottom
    },
    bottomButton: {
        paddingTop: 100,
    },
    newMember: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    registerName: {
        color: '#FF3951'
    },
}
)