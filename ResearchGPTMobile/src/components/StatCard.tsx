import React from "react";

import {
    View,
    Text,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import GlassCard from "./GlassCard";

import Colors from "../theme/colors";

interface Props {

    title: string;

    value: number;

    icon: keyof typeof Ionicons.glyphMap;

    color?: string;

}

export default function StatCard({

    title,

    value,

    icon,

}: Props) {

    return (

        <GlassCard
            style={styles.card}
        >

            <View style={styles.iconContainer}>

                <Ionicons
                    name={icon}
                    size={24}
                    color={Colors.primary}
                />

            </View>

            <Text style={styles.value}>

                {value}

            </Text>

            <Text style={styles.title}>

                {title}

            </Text>

        </GlassCard>

    );

}

const styles = StyleSheet.create({

    card: {

        flex: 1,

        marginHorizontal: 6,

        alignItems: "center",

        justifyContent: "center",

        paddingVertical: 24,

        minHeight: 150,

    },

    iconContainer: {

        width: 54,

        height: 54,

        borderRadius: 27,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor: "rgba(212,175,55,0.08)",

        borderWidth: 1,

        borderColor: Colors.glassBorder,

        marginBottom: 18,

    },

    value: {

        color: Colors.white,

        fontSize: 34,

        fontWeight: "800",

    },

    title: {

        color: Colors.textSecondary,

        marginTop: 10,

        fontSize: 15,

        fontWeight: "600",

    },

});