import React from "react";

import {
    TouchableOpacity,
    Text,
    StyleSheet,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import Colors from "../theme/colors";
import Radius from "../theme/radius";

type Props = {

    title: string;

    onPress: () => void;

};

export default function GradientButton({

    title,

    onPress,

}: Props) {

    return (

        <TouchableOpacity

            activeOpacity={0.85}

            onPress={onPress}

        >

            <LinearGradient

                colors={[
                    Colors.primary,
                    Colors.secondary,
                ]}

                start={{
                    x: 0,
                    y: 0,
                }}

                end={{
                    x: 1,
                    y: 1,
                }}

                style={styles.button}

            >

                <Text style={styles.text}>

                    {title}

                </Text>

            </LinearGradient>

        </TouchableOpacity>

    );

}

const styles = StyleSheet.create({

    button: {

        height: 58,

        borderRadius: Radius.lg,

        justifyContent: "center",

        alignItems: "center",

    },

    text: {

        color: "white",

        fontWeight: "700",

        fontSize: 18,

    },

});