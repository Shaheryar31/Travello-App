import React from 'react';

import {
    StyleSheet,
    View,
    TouchableOpacity,

} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';

export default function Circle_Button({ onPress, iconName, iconSize, iconColor, screenName, navigation }) {
    const size = Number(iconSize) || 24;
    const handlePress = () => {
        if (onPress) {
            onPress();
        }
        if (navigation && screenName) {
            navigation.navigate(screenName); // Navigate to the specified screen
        }
    };
    return (
        <TouchableOpacity onPress={handlePress} style={styles.button}>
            <Icon name={iconName} size={size} color={iconColor} />
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    button: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'black',
        flexDirection: 'center',
        alignItems: 'center',
        justifyContent: 'center'

    }

}
)