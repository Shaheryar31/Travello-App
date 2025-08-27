import React, { useEffect, useState } from 'react';
import FStyle from '../Components.js/Colors.js';
import Frame from '../Assests.js/Frame.png';
import { useNavigation } from '@react-navigation/native';


import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    useColorScheme,
    View,
    Image
} from 'react-native';
export default function SplashScreen() {
    const navigation = useNavigation();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.navigate('Screen1');
        }, 3000);

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <SafeAreaView style={FStyle.BGcolor}>
            <View style={FStyle.container} >
                <Image source={Frame} />
            </View>

        </SafeAreaView>
    )
}
