import React from "react";

import {
    View,
    StyleSheet,
    StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import Colors from "../theme/colors";

type Props = {

    children: React.ReactNode;

};

export default function ScreenBackground({

    children,

}: Props) {

    return (

        <View style={styles.container}>

            <StatusBar

                barStyle="light-content"

                backgroundColor={Colors.background}

            />

            <LinearGradient

                colors={[

                    "#050505",

                    "#090909",

                    "#101010",

                ]}

                start={{

                    x: 0,

                    y: 0,

                }}

                end={{

                    x: 1,

                    y: 1,

                }}

                style={styles.gradient}

            >

                {/* Top Gold Glow */}

                <View style={styles.glowTop} />

                {/* Bottom Gold Glow */}

                <View style={styles.glowBottom} />

                {/* Center Glow */}

                <View style={styles.glowCenter} />

                {children}

            </LinearGradient>

        </View>

    );

}

const styles = StyleSheet.create({

    container: {

        flex: 1,

        backgroundColor: Colors.background,

    },

    gradient: {

        flex: 1,

    },

    glowTop: {

        position: "absolute",

        width: 300,

        height: 300,

        borderRadius: 150,

        backgroundColor: "rgba(212,175,55,0.10)",

        top: -120,

        left: -80,

    },

    glowBottom: {

        position: "absolute",

        width: 340,

        height: 340,

        borderRadius: 170,

        backgroundColor: "rgba(245,215,110,0.08)",

        bottom: -140,

        right: -100,

    },

    glowCenter: {

        position: "absolute",

        width: 180,

        height: 180,

        borderRadius: 90,

        backgroundColor: "rgba(212,175,55,0.05)",

        top: "40%",

        right: -50,

    },

});