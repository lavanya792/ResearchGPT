import React from "react";

import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import GlassCard from "./GlassCard";

import Colors from "../theme/colors";

export default function AboutCard() {

    return (

        <GlassCard style={styles.card}>

            <View style={styles.header}>

                <View style={styles.logoContainer}>

                    <Ionicons
                        name="hardware-chip-outline"
                        size={32}
                        color={Colors.primary}
                    />

                </View>

                <View style={{ flex: 1 }}>

                    <Text style={styles.title}>

                        ResearchGPT

                    </Text>

                    <Text style={styles.version}>

                        Version 1.0.0

                    </Text>

                </View>

            </View>

            <View style={styles.divider} />

            <Text style={styles.heading}>

                AI Research Intelligence Platform

            </Text>

            <Text style={styles.description}>

                ResearchGPT is an intelligent research workspace that
                enables researchers and students to upload papers,
                interact with them using Artificial Intelligence,
                generate insights, build structured reports,
                and create presentation-ready summaries.

            </Text>

            <View style={styles.features}>

                <View style={styles.feature}>

                    <Ionicons
                        name="document-text-outline"
                        size={18}
                        color={Colors.primary}
                    />

                    <Text style={styles.featureText}>
                        Research Management
                    </Text>

                </View>

                <View style={styles.feature}>

                    <Ionicons
                        name="chatbubble-ellipses-outline"
                        size={18}
                        color={Colors.primary}
                    />

                    <Text style={styles.featureText}>
                        AI Assistant
                    </Text>

                </View>

                <View style={styles.feature}>

                    <Ionicons
                        name="analytics-outline"
                        size={18}
                        color={Colors.primary}
                    />

                    <Text style={styles.featureText}>
                        AI Insights
                    </Text>

                </View>

                <View style={styles.feature}>

                    <Ionicons
                        name="albums-outline"
                        size={18}
                        color={Colors.primary}
                    />

                    <Text style={styles.featureText}>
                        Smart Reports
                    </Text>

                </View>

            </View>

            <View style={styles.footer}>

                <Text style={styles.footerTitle}>

                    Developed by

                </Text>

                <Text style={styles.name}>

                    Lavanya Chhabra

                </Text>

                <Text style={styles.role}>

                    React Native Developer • AI Research Engineer

                </Text>

            </View>

        </GlassCard>

    );

}

const styles = StyleSheet.create({

    card: {

        padding: 22,

        marginBottom: 40,

    },

    header: {

        flexDirection: "row",

        alignItems: "center",

    },

    logoContainer: {

        width: 62,

        height: 62,

        borderRadius: 31,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor: "rgba(212,175,55,0.08)",

        borderWidth: 1,

        borderColor: Colors.glassBorder,

        marginRight: 18,

    },

    title: {

        color: Colors.white,

        fontSize: 24,

        fontWeight: "800",

    },

    version: {

        color: Colors.textSecondary,

        marginTop: 4,

    },

    divider: {

        height: 1,

        backgroundColor: Colors.glassBorder,

        marginVertical: 22,

    },

    heading: {

        color: Colors.primary,

        fontSize: 18,

        fontWeight: "700",

        marginBottom: 12,

    },

    description: {

        color: Colors.textSecondary,

        lineHeight: 24,

        fontSize: 15,

    },

    features: {

        marginTop: 25,

    },

    feature: {

        flexDirection: "row",

        alignItems: "center",

        marginBottom: 14,

    },

    featureText: {

        color: Colors.white,

        marginLeft: 12,

        fontSize: 15,

    },

    footer: {

        marginTop: 30,

        borderTopWidth: 1,

        borderColor: Colors.glassBorder,

        paddingTop: 22,

        alignItems: "center",

    },

    footerTitle: {

        color: Colors.textSecondary,

        fontSize: 14,

    },

    name: {

        color: Colors.primary,

        fontSize: 20,

        fontWeight: "800",

        marginTop: 8,

    },

    role: {

        color: Colors.white,

        marginTop: 6,

        textAlign: "center",

    },

});