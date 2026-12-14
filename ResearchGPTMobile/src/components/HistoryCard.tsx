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

    history: any;

}

export default function HistoryCard({

    history,

}: Props) {

    return (

        <GlassCard
            style={styles.card}
        >

            <View style={styles.row}>

                <View style={styles.iconContainer}>

                    <Ionicons
                        name="chatbubble-ellipses-outline"
                        size={24}
                        color={Colors.primary}
                    />

                </View>

                <View style={styles.content}>

                    <Text
                        numberOfLines={2}
                        style={styles.question}
                    >

                        {history.question}

                    </Text>

                    <Text
                        numberOfLines={1}
                        style={styles.paper}
                    >

                        {history.paper}

                    </Text>

                    <View style={styles.badge}>

                        <Text style={styles.badgeText}>

                            AI Conversation

                        </Text>

                    </View>

                </View>

            </View>

        </GlassCard>

    );

}

const styles = StyleSheet.create({

    card: {

        marginBottom: 18,

    },

    row: {

        flexDirection: "row",

        alignItems: "flex-start",

    },

    iconContainer: {

        width: 52,

        height: 52,

        borderRadius: 26,

        justifyContent: "center",

        alignItems: "center",

        backgroundColor: "rgba(212,175,55,0.08)",

        borderWidth: 1,

        borderColor: Colors.glassBorder,

    },

    content: {

        flex: 1,

        marginLeft: 16,

    },

    question: {

        color: Colors.white,

        fontSize: 16,

        fontWeight: "700",

        lineHeight: 24,

    },

    paper: {

        color: Colors.textSecondary,

        fontSize: 14,

        marginTop: 8,

    },

    badge: {

        alignSelf: "flex-start",

        marginTop: 14,

        backgroundColor: "rgba(212,175,55,0.10)",

        borderRadius: 30,

        borderWidth: 1,

        borderColor: Colors.glassBorder,

        paddingHorizontal: 12,

        paddingVertical: 6,

    },

    badgeText: {

        color: Colors.primary,

        fontSize: 12,

        fontWeight: "700",

    },

});