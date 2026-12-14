import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function PaperDetailsScreen({
    navigation,
    route,
}: any) {

    const { paper } = route.params;

    return (

        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <Text style={styles.title}>
                {paper}
            </Text>

            <Text style={styles.subtitle}>
                AI Research Workspace
            </Text>
            <TouchableOpacity
                style={styles.card}
                onPress={() =>
                    navigation.navigate(
                        "AIChat",
                        { paper }
                    )
                }
            >

                <Ionicons
                    name="chatbubbles"
                    size={28}
                    color="#3B82F6"
                />

                <Text style={styles.text}>
                    AI Chat
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="reader"
                    size={28}
                    color="#22C55E"
                />

                <Text style={styles.text}>
                    Summary
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="analytics"
                    size={28}
                    color="#F59E0B"
                />

                <Text style={styles.text}>
                    Insights
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="document-text"
                    size={28}
                    color="#EF4444"
                />

                <Text style={styles.text}>
                    Report
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="book"
                    size={28}
                    color="#A855F7"
                />

                <Text style={styles.text}>
                    Citations
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="git-network"
                    size={28}
                    color="#06B6D4"
                />

                <Text style={styles.text}>
                    Knowledge Graph
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="school"
                    size={28}
                    color="#8B5CF6"
                />

                <Text style={styles.text}>
                    Quiz
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="easel"
                    size={28}
                    color="#EC4899"
                />

                <Text style={styles.text}>
                    Presentation
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="search"
                    size={28}
                    color="#14B8A6"
                />

                <Text style={styles.text}>
                    Similarity
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.card}
            >

                <Ionicons
                    name="star"
                    size={28}
                    color="#F97316"
                />

                <Text style={styles.text}>
                    Review
                </Text>

            </TouchableOpacity>

        </ScrollView>

    );

}
const styles = StyleSheet.create({

    container: {

        flex: 1,

        backgroundColor: "#020617",

        padding: 20,

    },

    title: {

        color: "white",

        fontSize: 30,

        fontWeight: "700",

        marginTop: 60,

    },

    subtitle: {

        color: "#94A3B8",

        marginBottom: 35,

        marginTop: 8,

    },

    card: {

        backgroundColor: "#111827",

        borderRadius: 20,

        padding: 20,

        flexDirection: "row",

        alignItems: "center",

        marginBottom: 18,

    },

    text: {

        color: "white",

        fontSize: 18,

        marginLeft: 18,

        fontWeight: "600",

    },

});