import React from "react";

import {
    TouchableOpacity,
    Text,
    StyleSheet,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import GlassCard from "./GlassCard";

import Colors from "../theme/colors";

interface Props {

    title: string;

    icon: keyof typeof Ionicons.glyphMap;

    onPress: () => void;

    color?: string;

}

export default function QuickActionCard({

    title,

    icon,

    onPress,

}: Props) {

    return (

        <TouchableOpacity

            activeOpacity={0.85}

            style={styles.touchable}

            onPress={onPress}

        >

            <GlassCard style={styles.card}>

                <View style={styles.iconContainer}>

                    <Ionicons

                        name={icon}

                        size={28}

                        color={Colors.primary}

                    />

                </View>

                <Text style={styles.title}>

                    {title}

                </Text>

            </GlassCard>

        </TouchableOpacity>

    );

}

const styles = StyleSheet.create({

    touchable: {

        width: "48%",

        marginBottom: 18,

    },

    card: {

        alignItems: "center",

        justifyContent: "center",

        minHeight: 150,

    },

    iconContainer: {

        width: 60,

        height: 60,

        borderRadius: 30,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor: "rgba(212,175,55,0.08)",

        borderWidth: 1,

        borderColor: Colors.glassBorder,

        marginBottom: 18,

    },

    title: {

        color: Colors.white,

        fontSize: 16,

        fontWeight: "700",

        textAlign: "center",

    },

});