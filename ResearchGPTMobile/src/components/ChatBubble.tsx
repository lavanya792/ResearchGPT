import React from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";

import Markdown from "react-native-markdown-display";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../theme/colors";

type Props = {
    sender: "user" | "ai";
    message: string;
};

export default function ChatBubble({
    sender,
    message,
}: Props) {

    const isUser = sender === "user";

    return (

        <View
            style={[
                styles.container,
                isUser
                    ? styles.userContainer
                    : styles.aiContainer,
            ]}
        >

            {!isUser && (

                <View style={styles.avatar}>

                    <Ionicons
                        name="sparkles"
                        size={18}
                        color={Colors.primary}
                    />

                </View>

            )}

            <View
                style={[
                    styles.bubble,
                    isUser
                        ? styles.userBubble
                        : styles.aiBubble,
                ]}
            >

                <Text
                    style={[
                        styles.sender,
                        isUser
                            ? styles.userSender
                            : styles.aiSender,
                    ]}
                >
                    {isUser ? "You" : "ResearchGPT"}
                </Text>

                {isUser ? (

                    <Text style={styles.userMessage}>
                        {message}
                    </Text>

                ) : (

                    <Markdown
                        style={markdownStyles}
                    >
                        {message}
                    </Markdown>

                )}

            </View>

        </View>

    );

}

const markdownStyles: any = {

    body: {
        color: Colors.text,
        fontSize: 15,
        lineHeight: 24,
    },

    heading1: {
        color: Colors.text,
        fontSize: 22,
        fontWeight: "700",
    },

    heading2: {
        color: Colors.text,
        fontSize: 20,
        fontWeight: "700",
    },

    heading3: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: "700",
    },

    strong: {
        color: Colors.primary,
    },

    bullet_list: {
        color: Colors.text,
    },

    ordered_list: {
        color: Colors.text,
    },

    code_inline: {
        backgroundColor: Colors.card,
        color: Colors.primary,
        paddingHorizontal: 4,
        borderRadius: 4,
    },

    code_block: {
        backgroundColor: Colors.background,
        color: Colors.text,
        padding: 12,
        borderRadius: 12,
    },

    fence: {
        backgroundColor: Colors.background,
        borderRadius: 12,
        padding: 12,
    },

    blockquote: {
        borderLeftWidth: 4,
        borderLeftColor: Colors.primary,
        paddingLeft: 12,
    },

};

const styles = StyleSheet.create({

    container: {
        flexDirection: "row",
        marginBottom: 18,
        alignItems: "flex-end",
    },

    userContainer: {
        justifyContent: "flex-end",
    },

    aiContainer: {
        justifyContent: "flex-start",
    },

    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.surface,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
    },

    bubble: {
        maxWidth: "82%",
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 22,
    },

    userBubble: {
        backgroundColor: Colors.primary,
        marginLeft: "auto",
        borderBottomRightRadius: 6,
    },

    aiBubble: {
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        borderBottomLeftRadius: 6,
    },

    sender: {
        fontSize: 12,
        fontWeight: "700",
        marginBottom: 8,
    },

    userSender: {
        color: Colors.background,
    },

    aiSender: {
        color: Colors.primary,
    },

    userMessage: {
        color: Colors.background,
        fontSize: 15,
        lineHeight: 24,
    },

});