import React from "react";

import {

    TouchableOpacity,

    StyleSheet,

    View,

} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../theme/colors";

interface Props {

    onPress: () => void;

}

export default function FloatingButton({

    onPress,

}: Props) {

    return (

        <TouchableOpacity

            activeOpacity={0.85}

            style={styles.container}

            onPress={onPress}

        >

            <View style={styles.button}>

                <Ionicons

                    name="cloud-upload-outline"

                    size={30}

                    color={Colors.primary}

                />

            </View>

        </TouchableOpacity>

    );

}

const styles = StyleSheet.create({

    container: {

        position: "absolute",

        bottom: 28,

        right: 24,

    },

    button: {

        width: 68,

        height: 68,

        borderRadius: 34,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor: "rgba(18,18,18,0.92)",

        borderWidth: 1,

        borderColor: "rgba(212,175,55,0.30)",

        shadowColor: "#D4AF37",

        shadowOpacity: 0.30,

        shadowRadius: 18,

        shadowOffset: {

            width: 0,

            height: 8,

        },

        elevation: 12,

    },

});