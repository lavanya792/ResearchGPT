import React, { useEffect, useState } from "react";

import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
    TextInput,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

import api from "../services/api";
import Colors from "../theme/colors";

export default function PapersScreen({
    navigation,
}: any) {

    const [papers, setPapers] =
        useState<any[]>([]);

    const [loading, setLoading] =
        useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadPapers();

    }, []);

    const loadPapers = async () => {

        try {

            const token =
                await AsyncStorage.getItem(
                    "token"
                );

            const response =
                await api.get(
                    "/papers",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

            setPapers(
                (response.data.papers || []).map((paper: any) => ({
                    ...paper,
                    paper_name: decodeURIComponent(
                        paper.paper_name || ""
                    ).trim(),
                }))
            );

        } catch (e) {

            console.log(e);

        }

        finally {

            setLoading(false);

        }

    };
    if (loading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator
                    size="large"
                    color={Colors.primary}
                />
            </View>
        );
    }
    return (
        <View style={styles.container}>

            {/* Header */}

            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons
                    name="arrow-back"
                    size={22}
                    color={Colors.primary}
                />

                <Text style={styles.backText}>
                    Back
                </Text>
            </TouchableOpacity>

            <Text style={styles.title}>
                Research Library
            </Text>
            <Text style={styles.paperCount}>
                {papers.length} {papers.length === 1 ? "Paper" : "Papers"}
            </Text>

            <Text style={styles.subtitle}>
                Browse and manage your uploaded research papers
            </Text>

            {/* Search */}

            <View style={styles.searchContainer}>

                <Ionicons
                    name="search-outline"
                    size={20}
                    color={Colors.textSecondary}
                />

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search papers..."
                    placeholderTextColor={Colors.muted}
                    value={search}
                    onChangeText={setSearch}
                />

            </View>





            <FlatList
                data={papers.filter((paper) =>
                    paper.paper_name
                        .toLowerCase()
                        .includes(search.toLowerCase())
                )}

                keyExtractor={(item) => item.paper_name}

                refreshing={loading}

                onRefresh={loadPapers}

                showsVerticalScrollIndicator={false}

                contentContainerStyle={{
                    paddingBottom: 40,
                }}

                ListEmptyComponent={

                    <View style={styles.emptyContainer}>

                        <Ionicons
                            name="document-outline"
                            size={70}
                            color={Colors.muted}
                        />

                        <Text style={styles.emptyTitle}>
                            No Research Papers
                        </Text>

                        <Text style={styles.emptySubtitle}>
                            Upload your first paper to start using ResearchGPT.
                        </Text>

                    </View>

                }

                renderItem={({ item }) => (

                    <TouchableOpacity
                        style={styles.card}
                        activeOpacity={0.85}
                        onPress={() =>
                            navigation.navigate("PDFViewer", {
                                paperName: item.paper_name,
                            })
                        }
                    >

                        <View style={styles.iconContainer}>

                            <Ionicons
                                name="document-text"
                                size={28}
                                color={Colors.primary}
                            />

                        </View>

                        <View style={styles.paperContent}>

                            <Text
                                style={styles.paperName}
                                numberOfLines={1}
                            >
                                {item.paper_name}
                            </Text>

                            <Text style={styles.paperInfo}>
                                {item.chunks} Chunks
                            </Text>

                            <Text style={styles.paperInfo}>
                                Uploaded by {item.uploaded_by}
                            </Text>

                        </View>

                        <Ionicons
                            name="chevron-forward"
                            size={22}
                            color={Colors.textSecondary}
                        />

                    </TouchableOpacity>

                )}

            />

        </View>
    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: 22,
        paddingTop: 60,
    },

    loading: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: "center",
        alignItems: "center",
    },

    backButton: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },

    backText: {
        color: Colors.primary,
        fontSize: 16,
        fontWeight: "600",
        marginLeft: 8,
    },

    title: {
        color: Colors.text,
        fontSize: 30,
        fontWeight: "700",
    },

    subtitle: {
        color: Colors.textSecondary,
        fontSize: 15,
        marginTop: 8,
        marginBottom: 24,
    },

    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        paddingHorizontal: 16,
        height: 54,
        marginBottom: 20,
    },

    searchInput: {
        flex: 1,
        marginLeft: 10,
        color: Colors.text,
        fontSize: 15,
    },

    statsCard: {
        backgroundColor: Colors.surface,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        paddingVertical: 22,
        alignItems: "center",
        marginBottom: 22,
    },

    statsNumber: {
        color: Colors.primary,
        fontSize: 34,
        fontWeight: "700",
    },

    statsLabel: {
        color: Colors.textSecondary,
        marginTop: 5,
        fontSize: 14,
    },

    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.glassBorder,
        padding: 18,
        marginBottom: 16,
    },

    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: Colors.card,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16,
    },

    paperContent: {
        flex: 1,
    },

    paperName: {
        color: Colors.text,
        fontSize: 17,
        fontWeight: "700",
    },

    paperInfo: {
        color: Colors.textSecondary,
        fontSize: 13,
        marginTop: 5,
    },

    emptyContainer: {
        alignItems: "center",
        marginTop: 80,
        paddingHorizontal: 20,
    },

    emptyTitle: {
        color: Colors.text,
        fontSize: 22,
        fontWeight: "700",
        marginTop: 20,
    },

    emptySubtitle: {
        color: Colors.textSecondary,
        textAlign: "center",
        marginTop: 10,
        fontSize: 15,
        lineHeight: 22,
    },
    paperCount: {
        color: Colors.primary,
        fontSize: 16,
        fontWeight: "600",
        marginTop: 6,
        marginBottom: 6,
    },

});
