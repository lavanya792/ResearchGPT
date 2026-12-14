import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    FlatList,
    StyleSheet,
    Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import Colors from "../../theme/colors";

interface Paper {
    paper_name: string;
    displayName?: string;
}

interface Props {
    papers: Paper[];
    selectedPaper: string;
    onSelect: (paper: string) => void;
}

export default function PaperSelector({
    papers,
    selectedPaper,
    onSelect,
}: Props) {

    const [visible, setVisible] = useState(false);

    const selected =
        papers.find(
            (item) => item.paper_name === selectedPaper
        );

    const selectedName =
        selected?.displayName ||
        selected?.paper_name ||
        "Select a research paper";

    return (
        <>
            {/* Paper Selector */}

            <TouchableOpacity
                activeOpacity={0.8}
                style={styles.container}
                onPress={() => setVisible(true)}
            >

                <View style={styles.iconContainer}>

                    <Ionicons
                        name="document-text-outline"
                        size={21}
                        color={Colors.primary}
                    />

                </View>

                <View style={styles.content}>

                    <Text style={styles.label}>
                        Research Paper
                    </Text>

                    <Text
                        style={styles.paperName}
                        numberOfLines={1}
                    >
                        {selectedName}
                    </Text>

                </View>

                <Ionicons
                    name="chevron-down"
                    size={20}
                    color={Colors.textSecondary}
                />

            </TouchableOpacity>

            {/* Paper Selection Modal */}

            <Modal
                visible={visible}
                transparent
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >

                <Pressable
                    style={styles.overlay}
                    onPress={() => setVisible(false)}
                >

                    <Pressable
                        style={styles.modal}
                        onPress={(event) =>
                            event.stopPropagation()
                        }
                    >

                        <View style={styles.modalHeader}>

                            <View>

                                <Text style={styles.modalTitle}>
                                    Select Research Paper
                                </Text>

                                <Text style={styles.modalSubtitle}>
                                    Choose the paper you want to chat with
                                </Text>

                            </View>

                            <TouchableOpacity
                                onPress={() => setVisible(false)}
                            >

                                <Ionicons
                                    name="close"
                                    size={24}
                                    color={Colors.textSecondary}
                                />

                            </TouchableOpacity>

                        </View>

                        {papers.length === 0 ? (

                            <View style={styles.empty}>

                                <Ionicons
                                    name="document-outline"
                                    size={40}
                                    color={Colors.muted}
                                />

                                <Text style={styles.emptyText}>
                                    No research papers available
                                </Text>

                            </View>

                        ) : (

                            <FlatList
                                data={papers}
                                keyExtractor={(item) =>
                                    item.paper_name
                                }
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item }) => {

                                    const isSelected =
                                        item.paper_name === selectedPaper;

                                    return (

                                        <TouchableOpacity
                                            style={[
                                                styles.paperItem,
                                                isSelected &&
                                                styles.selectedItem,
                                            ]}
                                            onPress={() => {

                                                onSelect(
                                                    item.paper_name
                                                );

                                                setVisible(false);

                                            }}
                                        >

                                            <View
                                                style={[
                                                    styles.itemIcon,
                                                    isSelected &&
                                                    styles.selectedIcon,
                                                ]}
                                            >

                                                <Ionicons
                                                    name="document-text-outline"
                                                    size={20}
                                                    color={
                                                        isSelected
                                                            ? Colors.primary
                                                            : Colors.textSecondary
                                                    }
                                                />

                                            </View>

                                            <Text
                                                numberOfLines={2}
                                                style={[
                                                    styles.itemText,
                                                    isSelected &&
                                                    styles.selectedText,
                                                ]}
                                            >
                                                {
                                                    item.displayName ||
                                                    item.paper_name
                                                }
                                            </Text>

                                            {isSelected && (

                                                <Ionicons
                                                    name="checkmark-circle"
                                                    size={22}
                                                    color={Colors.primary}
                                                />

                                            )}

                                        </TouchableOpacity>

                                    );

                                }}
                            />

                        )}

                    </Pressable>

                </Pressable>

            </Modal>
        </>
    );
}

const styles = StyleSheet.create({

    container: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 20,
        marginTop: 18,
        padding: 12,
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
    },

    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: Colors.card,
        justifyContent: "center",
        alignItems: "center",
    },

    content: {
        flex: 1,
        marginLeft: 12,
        marginRight: 10,
    },

    label: {
        color: Colors.textSecondary,
        fontSize: 11,
        fontWeight: "600",
        marginBottom: 3,
    },

    paperName: {
        color: Colors.text,
        fontSize: 14,
        fontWeight: "600",
    },

    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.65)",
        justifyContent: "flex-end",
    },

    modal: {
        backgroundColor: Colors.surface,
        borderTopLeftRadius: 26,
        borderTopRightRadius: 26,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        paddingHorizontal: 20,
        paddingTop: 22,
        paddingBottom: 30,
        maxHeight: "75%",
    },

    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 20,
    },

    modalTitle: {
        color: Colors.text,
        fontSize: 20,
        fontWeight: "700",
    },

    modalSubtitle: {
        color: Colors.textSecondary,
        fontSize: 13,
        marginTop: 5,
    },

    paperItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: 13,
        marginBottom: 8,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        backgroundColor: Colors.card,
    },

    selectedItem: {
        borderColor: Colors.primary,
        backgroundColor: "rgba(201,162,39,0.08)",
    },

    itemIcon: {
        width: 40,
        height: 40,
        borderRadius: 11,
        backgroundColor: Colors.surface,
        justifyContent: "center",
        alignItems: "center",
    },

    selectedIcon: {
        backgroundColor: "rgba(201,162,39,0.12)",
    },

    itemText: {
        flex: 1,
        color: Colors.text,
        fontSize: 14,
        fontWeight: "500",
        marginLeft: 12,
        marginRight: 10,
    },

    selectedText: {
        color: Colors.primary,
        fontWeight: "700",
    },

    empty: {
        alignItems: "center",
        paddingVertical: 40,
    },

    emptyText: {
        color: Colors.textSecondary,
        marginTop: 12,
        fontSize: 14,
    },

});