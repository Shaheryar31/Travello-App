import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign';


export default function Button({ onPress, iconName, iconSize, iconColor, screenName, navigation, text }) {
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
            {text && <Text style={styles.text}>{text}</Text>}
            <Icon name={iconName} size={size} color={iconColor} />

        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        margin: 10,
        height: 50,
        borderRadius: 10,
        backgroundColor: '#FF3951',
        alignItems: 'center',
        justifyContent: 'center'

    },
    text: {
        fontSize: 20,
        color: 'white',

    }
})