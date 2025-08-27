import React from 'react';
import FStyle from '../Components.js/Colors';
import S2 from '../Assests.js/S2.png';



import {
    SafeAreaView,
    Text,
    View,
    Image
} from 'react-native';
import Circle_Button from '../Components.js/Circle_Button';


export default function Screen2({ navigation }) {
    return (
        <SafeAreaView >
            <View style={{ padding: 35 }}>
                <Image source={S2} />
            </View>
            <View>
                <Text style={FStyle.text}>Reach the</Text>
                <Text style={FStyle.text}>Unknown spot</Text>
                <Text style={FStyle.text2}>To your destination</Text>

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
                    navigation={navigation} screenName="Screen3"
                />

            </View>
        </SafeAreaView >
    )
}
