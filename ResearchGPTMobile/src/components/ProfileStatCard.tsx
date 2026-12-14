import React from "react";

import {
    View,
    Text,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../theme/colors";

type Props = {
    title: string;
    value: number;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
};

export default function ProfileStatCard({
    title,
    value,
    icon,
}: Props) {

    return (

        <View style={styles.card}>

            {/* Icon */}

            <View style={styles.iconContainer}>

                <Ionicons
                    name={icon}
                    size={22}
                    color={Colors.primary}
                />

            </View>


            {/* Number */}

            <Text style={styles.value}>
                {value}
            </Text>


            {/* Label */}

            <Text style={styles.title}>
                {title}
            </Text>

        </View>

    );
}

const styles = StyleSheet.create({

    card: {
        width: "31%",
        backgroundColor: Colors.surface,
        borderRadius: 18,
        paddingVertical: 18,
        alignItems: "center",
        borderWidth: 1,
        borderColor: Colors.glassBorder,
    },

    iconContainer: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor:
            "rgba(201,162,39,0.10)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
        borderWidth: 1,
        borderColor:
            "rgba(201,162,39,0.15)",
    },

    value: {
        color: Colors.text,
        fontSize: 23,
        fontWeight: "700",
    },

    title: {
        color: Colors.textSecondary,
        fontSize: 13,
        marginTop: 5,
        textAlign: "center",
    },

});