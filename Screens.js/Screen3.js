import React from 'react';
import FStyle from '../Components.js/Colors';
import S3 from '../Assests.js/S3.png';
import {
    SafeAreaView,
    Text,
    View,
    Image
} from 'react-native';
import Circle_Button from '../Components.js/Circle_Button';


export default function Screen3({ navigation }) {
    return (
        <SafeAreaView >
            <View style={{ padding: 35 }}>
                <Image source={S3} />
            </View>
            <View>
                <Text style={FStyle.text}>Make connects</Text>
                <Text style={FStyle.text}>with Travello</Text>
                <Text style={FStyle.text2}>To your dream trip</Text>

            </View>
            <View style={{
                flex: 1,
                top: 500,
                position: 'absolute',
                right: 40,
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <Circle_Button iconColor='white' iconName="right"
                    iconSize="35" navigation={navigation} screenName="LoginPage"
                />

            </View>
        </SafeAreaView >
    )
}
