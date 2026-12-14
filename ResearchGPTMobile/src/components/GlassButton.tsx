import React from "react";

import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import Colors from "../theme/colors";
import Radius from "../theme/radius";

type Props = {

    title: string;

    onPress: () => void;

    loading?: boolean;

    disabled?: boolean;

    icon?: React.ReactNode;

};

export default function GlassButton({

    title,

    onPress,

    loading = false,

    disabled = false,

    icon,

}: Props) {

    return (

        <TouchableOpacity

            activeOpacity={0.9}

            disabled={loading || disabled}

            onPress={onPress}

            style={styles.shadow}

        >

            <LinearGradient

                colors={[

                    "#8A6A18",

                    "#D4AF37",

                    "#F5D76E",

                ]}

                start={{

                    x: 0,

                    y: 0,

                }}

                end={{

                    x: 1,

                    y: 1,

                }}

                style={[
                    styles.button,
                    disabled && styles.disabled,
                ]}

            >

                {/* Metallic Shine */}

                <View style={styles.shine} />

                {

                    loading ?

                        (

                            <ActivityIndicator

                                color="#050505"

                            />

                        )

                        :

                        <>

                            {icon}

                            <Text style={styles.text}>

                                {title}

                            </Text>

                        </>

                }

            </LinearGradient>

        </TouchableOpacity>

    );

}

const styles = StyleSheet.create({

    shadow: {

        shadowColor: "#D4AF37",

        shadowOpacity: 0.30,

        shadowRadius: 18,

        shadowOffset: {

            width: 0,

            height: 8,

        },

        elevation: 12,

    },

    button: {

        height: 60,

        borderRadius: Radius.lg,

        justifyContent: "center",

        alignItems: "center",

        flexDirection: "row",

        overflow: "hidden",

    },

    shine: {

        position: "absolute",

        top: 0,

        left: -40,

        width: 80,

        height: "100%",

        backgroundColor: "rgba(255,255,255,0.15)",

        transform: [

            {

                rotate: "20deg",

            },

        ],

    },

    disabled: {

        opacity: 0.6,

    },

    text: {

        color: "#050505",

        fontSize: 18,

        fontWeight: "800",

        marginLeft: 8,

        letterSpacing: 0.5,

    },

});