import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
    history: any;
}

export default function HistoryRow({
    history,
}: Props) {

    const activity =
        history.question || "Research Activity";

    const paper =
        history.paper || "Unknown Paper";

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            style={styles.container}
        >

            <View style={styles.iconContainer}>
                <Ionicons
                    name="sparkles-outline"
                    size={18}
                    color="#C9A227"
                />
            </View>

            <View style={styles.content}>

                <Text
                    numberOfLines={1}
                    style={styles.question}
                >
                    {activity}
                </Text>

                <Text
                    numberOfLines={1}
                    style={styles.paper}
                >
                    {paper}
                </Text>

            </View>

            <Ionicons
                name="chevron-forward-outline"
                size={18}
                color="#71717A"
            />

        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({

    container: {

        flexDirection: "row",

        alignItems: "center",

        paddingVertical: 16,

        paddingHorizontal: 18,

    },

    iconContainer: {

        width: 42,

        height: 42,

        borderRadius: 12,

        backgroundColor: "rgba(201,162,39,0.12)",

        justifyContent: "center",

        alignItems: "center",

    },

    content: {

        flex: 1,

        marginLeft: 14,

    },

    question: {

        color: "#FFFFFF",

        fontSize: 16,

        fontWeight: "600",

    },

    paper: {

        color: "#A1A1AA",

        marginTop: 4,

        fontSize: 13,

    },

});