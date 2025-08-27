import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import home from '../Assests.js/home.png'
import { SafeAreaFrameContext, SafeAreaView } from 'react-native-safe-area-context'


export default function HomePage() {
    return (
        <SafeAreaView>
            <View style={styles.main}>
                <Text style={styles.text}>Wellcome To HomePage</Text>
            </View>
            <View style={{ alignItems: 'center', paddingTop: 100 }}>
                <Image source={home} />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    text: {
        fontSize: 26,
        fontWeight: '900',
        color: '#FF3951'
    },
    main: {
        paddingTop: 50,
        alignItems: 'center',
        justifyContent: 'center'
    }

})