import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
    paper: any;
    onPress: () => void;
}

export default function PaperRow({
    paper,
    onPress,
}: Props) {

    const title = decodeURIComponent(
        paper.paper_name || paper.filename || "Untitled Paper"
    );

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={styles.iconContainer}>
                <Ionicons
                    name="document-text-outline"
                    size={22}
                    color="#C9A227"
                />
            </View>

            <View style={styles.content}>
                <Text
                    numberOfLines={1}
                    style={styles.title}
                >
                    {title}
                </Text>

                <Text style={styles.subtitle}>
                    Research Paper
                </Text>
            </View>

            <Ionicons
                name="chevron-forward"
                size={20}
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

    },

    iconContainer: {

        width: 42,

        height: 42,

        borderRadius: 12,

        backgroundColor: "#222225",

        justifyContent: "center",

        alignItems: "center",

    },

    content: {

        flex: 1,

        marginLeft: 14,

    },

    title: {

        color: "#FFFFFF",

        fontSize: 16,

        fontWeight: "600",

    },

    subtitle: {

        color: "#8B8B8B",

        marginTop: 3,

        fontSize: 13,

    },

});