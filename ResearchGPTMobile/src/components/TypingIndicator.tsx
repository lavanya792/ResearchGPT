import React from "react";

import {
    View,
    Text,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import Colors from "../theme/colors";

export default function TypingIndicator() {

    return (

        <View style={styles.container}>

            <View style={styles.avatar}>

                <Ionicons
                    name="sparkles"
                    size={18}
                    color={Colors.primary}
                />

            </View>

            <View style={styles.bubble}>

                <Text style={styles.title}>
                    ResearchGPT
                </Text>

                <Text style={styles.subtitle}>
                    Thinking...
                </Text>

                <View style={styles.dots}>

                    <View style={styles.dot} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />

                </View>

            </View>

        </View>

    );

}

const styles = StyleSheet.create({

    container: {
        flexDirection: "row",
        alignItems: "flex-end",
        marginHorizontal: 20,
        marginBottom: 15,
    },

    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.surface,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        marginRight: 10,
    },

    bubble: {
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        borderRadius: 20,
        borderBottomLeftRadius: 6,
        paddingHorizontal: 18,
        paddingVertical: 14,
    },

    title: {
        color: Colors.primary,
        fontSize: 12,
        fontWeight: "700",
    },

    subtitle: {
        color: Colors.text,
        marginTop: 6,
        fontSize: 15,
    },

    dots: {
        flexDirection: "row",
        marginTop: 10,
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.primary,
        marginRight: 6,
        opacity: 0.8,
    },

});