import React from 'react';
import FStyle from '../Components.js/Colors';
import Frame2 from '../Assests.js/Frame2.png';
import Circle_Button from '../Components.js/Circle_Button';

import {
    SafeAreaView,
    Text,
    View,
    Image
} from 'react-native';

export default function Screen1({ navigation }) {
    return (
        <SafeAreaView >
            <View style={FStyle.logo}>
                <Image source={Frame2} />
            </View>
            <View>
                <Text style={FStyle.text}>Explore the</Text>
                <Text style={FStyle.text}>world easily</Text>
                <Text style={FStyle.text2}>To your desire</Text>

            </View>
            <View style={{
                flex: 1,
                top: 500,
                position: 'absolute',
                right: 40,
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <Circle_Button iconColor='white' iconName="right" iconSize="35"
                    navigation={navigation} screenName="Screen2"
                />
            </View>
        </SafeAreaView >
    )
}

