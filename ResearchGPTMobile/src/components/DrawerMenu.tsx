import React from "react";

import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import HistoryItem from "./HistoryItem";

import Colors from "../theme/colors";

type Props = {

    paper: string;

    history: any[];

    onNewChat: () => void;

    onSelectHistory: (item: any) => void;

    onClose: () => void;

};

export default function DrawerMenu({

    paper,

    history,

    onNewChat,

    onSelectHistory,

    onClose,

}: Props) {

    return (

        <View style={styles.container}>

            {/* =========================
                HEADER
            ========================= */}

            <View style={styles.header}>

                <View style={styles.logoContainer}>

                    <Ionicons
                        name="sparkles"
                        size={22}
                        color={Colors.primary}
                    />

                </View>

                <View style={styles.headerText}>

                    <Text style={styles.title}>
                        ResearchGPT
                    </Text>

                    <Text style={styles.subtitle}>
                        AI Research Assistant
                    </Text>

                </View>

                <TouchableOpacity
                    style={styles.closeButton}
                    onPress={onClose}
                    activeOpacity={0.7}
                >

                    <Ionicons
                        name="close"
                        size={22}
                        color={Colors.textSecondary}
                    />

                </TouchableOpacity>

            </View>


            {/* =========================
                NEW CHAT
            ========================= */}

            <TouchableOpacity
                style={styles.newChatButton}
                onPress={onNewChat}
                activeOpacity={0.8}
            >

                <View style={styles.newChatIcon}>

                    <Ionicons
                        name="add"
                        size={22}
                        color={Colors.background}
                    />

                </View>

                <View style={styles.newChatTextContainer}>

                    <Text style={styles.newChatTitle}>
                        New Chat
                    </Text>

                    <Text style={styles.newChatSubtitle}>
                        Start a new conversation
                    </Text>

                </View>

                <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={Colors.textSecondary}
                />

            </TouchableOpacity>


            {/* =========================
                CURRENT PAPER
            ========================= */}

            <View style={styles.section}>

                <View style={styles.sectionHeader}>

                    <Ionicons
                        name="document-text-outline"
                        size={17}
                        color={Colors.primary}
                    />

                    <Text style={styles.sectionTitle}>
                        CURRENT PAPER
                    </Text>

                </View>

                <View style={styles.paperCard}>

                    <View style={styles.paperIcon}>

                        <Ionicons
                            name="document"
                            size={20}
                            color={Colors.primary}
                        />

                    </View>

                    <Text
                        style={styles.paperName}
                        numberOfLines={2}
                    >
                        {paper
                            ? decodeURIComponent(paper)
                            : "No paper selected"}
                    </Text>

                </View>

            </View>


            {/* =========================
                HISTORY
            ========================= */}

            <View style={styles.historySection}>

                <View style={styles.sectionHeader}>

                    <Ionicons
                        name="time-outline"
                        size={17}
                        color={Colors.primary}
                    />

                    <Text style={styles.sectionTitle}>
                        RECENT CHATS
                    </Text>

                    {history.length > 0 && (

                        <View style={styles.historyCount}>

                            <Text style={styles.historyCountText}>
                                {history.length}
                            </Text>

                        </View>

                    )}

                </View>


                {history.length === 0 ? (

                    <View style={styles.emptyHistory}>

                        <Ionicons
                            name="chatbubble-ellipses-outline"
                            size={30}
                            color={Colors.muted}
                        />

                        <Text style={styles.emptyHistoryTitle}>
                            No conversations yet
                        </Text>

                        <Text style={styles.emptyHistoryText}>
                            Ask a question about your paper
                            to start chatting.
                        </Text>

                    </View>

                ) : (

                    <FlatList

                        data={history}

                        showsVerticalScrollIndicator={false}

                        keyExtractor={(_, index) =>
                            index.toString()
                        }

                        renderItem={({ item }) => (

                            <HistoryItem

                                title={item.question}

                                onPress={() => {

                                    onSelectHistory(item);

                                    onClose();

                                }}

                            />

                        )}

                        contentContainerStyle={{
                            paddingBottom: 20,
                        }}

                    />

                )}

            </View>


            {/* =========================
                FOOTER
            ========================= */}

            <View style={styles.footer}>

                <View style={styles.footerIcon}>

                    <Ionicons
                        name="shield-checkmark-outline"
                        size={18}
                        color={Colors.primary}
                    />

                </View>

                <View style={styles.footerText}>

                    <Text style={styles.footerTitle}>
                        Your research, private
                    </Text>

                    <Text style={styles.footerSubtitle}>
                        ResearchGPT v1.0.0
                    </Text>

                </View>

            </View>

        </View>

    );

}


const styles = StyleSheet.create({

    container: {

        flex: 1,

        backgroundColor: Colors.surface,

        paddingTop: 58,

        paddingHorizontal: 18,

    },


    /* =========================
       HEADER
    ========================= */

    header: {

        flexDirection: "row",

        alignItems: "center",

        paddingBottom: 22,

        borderBottomWidth: 1,

        borderBottomColor: Colors.glassBorder,

    },

    logoContainer: {

        width: 44,

        height: 44,

        borderRadius: 14,

        backgroundColor:
            "rgba(201,162,39,0.12)",

        borderWidth: 1,

        borderColor:
            "rgba(201,162,39,0.25)",

        justifyContent: "center",

        alignItems: "center",

    },

    headerText: {

        flex: 1,

        marginLeft: 12,

    },

    title: {

        color: Colors.text,

        fontSize: 20,

        fontWeight: "700",

    },

    subtitle: {

        color: Colors.textSecondary,

        fontSize: 12,

        marginTop: 3,

    },

    closeButton: {

        width: 38,

        height: 38,

        borderRadius: 12,

        backgroundColor: Colors.card,

        justifyContent: "center",

        alignItems: "center",

    },


    /* =========================
       NEW CHAT
    ========================= */

    newChatButton: {

        flexDirection: "row",

        alignItems: "center",

        backgroundColor: Colors.card,

        borderRadius: 16,

        borderWidth: 1,

        borderColor: Colors.glassBorder,

        padding: 13,

        marginTop: 20,

    },

    newChatIcon: {

        width: 42,

        height: 42,

        borderRadius: 13,

        backgroundColor: Colors.primary,

        justifyContent: "center",

        alignItems: "center",

    },

    newChatTextContainer: {

        flex: 1,

        marginLeft: 12,

    },

    newChatTitle: {

        color: Colors.text,

        fontSize: 15,

        fontWeight: "700",

    },

    newChatSubtitle: {

        color: Colors.textSecondary,

        fontSize: 11,

        marginTop: 3,

    },


    /* =========================
       SECTIONS
    ========================= */

    section: {

        marginTop: 28,

    },

    sectionHeader: {

        flexDirection: "row",

        alignItems: "center",

        marginBottom: 12,

    },

    sectionTitle: {

        color: Colors.textSecondary,

        fontSize: 11,

        fontWeight: "700",

        letterSpacing: 1,

        marginLeft: 7,

        flex: 1,

    },


    /* =========================
       PAPER
    ========================= */

    paperCard: {

        flexDirection: "row",

        alignItems: "center",

        backgroundColor: Colors.card,

        borderRadius: 15,

        borderWidth: 1,

        borderColor: Colors.glassBorder,

        padding: 12,

    },

    paperIcon: {

        width: 38,

        height: 38,

        borderRadius: 11,

        backgroundColor:
            "rgba(201,162,39,0.10)",

        justifyContent: "center",

        alignItems: "center",

    },

    paperName: {

        flex: 1,

        color: Colors.text,

        fontSize: 13,

        fontWeight: "600",

        marginLeft: 11,

        lineHeight: 19,

    },


    /* =========================
       HISTORY
    ========================= */

    historySection: {

        flex: 1,

        marginTop: 28,

    },

    historyCount: {

        minWidth: 23,

        height: 23,

        borderRadius: 12,

        backgroundColor:
            "rgba(201,162,39,0.12)",

        justifyContent: "center",

        alignItems: "center",

        paddingHorizontal: 6,

    },

    historyCountText: {

        color: Colors.primary,

        fontSize: 11,

        fontWeight: "700",

    },

    emptyHistory: {

        alignItems: "center",

        paddingHorizontal: 20,

        marginTop: 45,

    },

    emptyHistoryTitle: {

        color: Colors.text,

        fontSize: 14,

        fontWeight: "600",

        marginTop: 12,

    },

    emptyHistoryText: {

        color: Colors.textSecondary,

        fontSize: 12,

        textAlign: "center",

        lineHeight: 18,

        marginTop: 6,

    },


    /* =========================
       FOOTER
    ========================= */

    footer: {

        flexDirection: "row",

        alignItems: "center",

        borderTopWidth: 1,

        borderTopColor: Colors.glassBorder,

        paddingVertical: 18,

    },

    footerIcon: {

        width: 36,

        height: 36,

        borderRadius: 11,

        backgroundColor:
            "rgba(201,162,39,0.10)",

        justifyContent: "center",

        alignItems: "center",

    },

    footerText: {

        marginLeft: 10,

    },

    footerTitle: {

        color: Colors.text,

        fontSize: 12,

        fontWeight: "600",

    },

    footerSubtitle: {

        color: Colors.muted,

        fontSize: 10,

        marginTop: 3,

    },

});