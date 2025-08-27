import { StyleSheet, Text, View, TextInput } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons';


export default function InputText({
    iconName,
    placeholder,
    value,
    onChangeText,
    secureTextEntry,
    iconSize = 24,
    iconColor = '#000',
    ...props }) {


    return (
        <View style={styles.border}>
            <TextInput
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                style={styles.text}
                {...props}
            />
            <Icon name={iconName} size={iconSize} color={iconColor} style={styles.icon} />

        </View>

    )
}
const styles = StyleSheet.create({

    border: {
        alignItems: 'center',
        margin: 10,
        borderWidth: 1,
        borderColor: '#C4C4C4',
        borderRadius: 10,
        backgroundColor: '#C4C4C4',
        opacity: 0.5,
        flexDirection: 'row',
        paddingHorizontal: 10,
        marginVertical: 5,
        position: 'relative',

    },
    text: {
        fontSize: 18,
        flex: 1,

    },
    icon: {
        marginRight: '10',

    },
})