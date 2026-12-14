import React, {
    useEffect,
    useState,
} from "react";

import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
    TouchableOpacity,
    Modal,
    Pressable,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    Ionicons,
} from "@expo/vector-icons";

import api from "../services/api";

import {
    getInsights,
} from "../services/insightServices";

import Colors from "../theme/colors";

import InsightCard from "../components/InsightCard";


export default function InsightsScreen() {

    /* =================================
       STATE
    ================================= */

    const [papers, setPapers] =
        useState<any[]>([]);

    const [paper, setPaper] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [insights, setInsights] =
        useState<any>(null);

    const [paperModal, setPaperModal] =
        useState(false);


    /* =================================
       INITIALIZE
    ================================= */

    useEffect(() => {

        loadPapers();

    }, []);


    /* =================================
       LOAD PAPERS
    ================================= */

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

            const paperList =
                response.data.papers || [];

            setPapers(
                paperList
            );

            /* -------------------------
               SELECT FIRST PAPER
            ------------------------- */

            if (
                paperList.length > 0
            ) {

                const firstPaper =
                    paperList[0].paper_name;

                setPaper(
                    firstPaper
                );

                loadInsights(
                    firstPaper
                );

            }

        }

        catch (error) {

            console.log(
                "PAPERS ERROR:",
                error
            );

        }

    };


    /* =================================
       LOAD INSIGHTS
    ================================= */

    const loadInsights = async (
        selectedPaper: string
    ) => {

        try {

            setLoading(true);

            setInsights(null);

            const response =
                await getInsights(
                    selectedPaper
                );

            setInsights(
                response.data.insights
            );

        }

        catch (error) {

            console.log(
                "INSIGHTS ERROR:",
                error
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* =================================
       REFRESH
    ================================= */

    const refreshInsights = () => {

        if (!paper) {
            return;
        }

        loadInsights(
            paper
        );

    };


    /* =================================
       SELECT PAPER
    ================================= */

    const selectPaper = (
        selectedPaper: string
    ) => {

        setPaper(
            selectedPaper
        );

        setPaperModal(
            false
        );

        loadInsights(
            selectedPaper
        );

    };


    /* =================================
       DISPLAY NAME
    ================================= */

    const getPaperName = (
        name: string
    ) => {

        try {

            return decodeURIComponent(
                name || ""
            );

        }

        catch {

            return name || "";

        }

    };


    /* =================================
       UI
    ================================= */

    return (

        <View style={styles.container}>


            {/* =================================
                PAPER SELECTION MODAL
            ================================= */}

            <Modal

                visible={paperModal}

                transparent

                animationType="fade"

                onRequestClose={() =>
                    setPaperModal(false)
                }

            >

                <Pressable

                    style={
                        styles.modalOverlay
                    }

                    onPress={() =>
                        setPaperModal(false)
                    }

                >

                    <Pressable

                        style={
                            styles.paperModal
                        }

                        onPress={(event) =>
                            event.stopPropagation()
                        }

                    >

                        {/* MODAL HEADER */}

                        <View
                            style={
                                styles.modalHeader
                            }
                        >

                            <View>

                                <Text
                                    style={
                                        styles.modalTitle
                                    }
                                >
                                    Select Paper
                                </Text>

                                <Text
                                    style={
                                        styles.modalSubtitle
                                    }
                                >
                                    Choose a paper to analyze
                                </Text>

                            </View>


                            <TouchableOpacity

                                style={
                                    styles.closeButton
                                }

                                onPress={() =>
                                    setPaperModal(false)
                                }

                            >

                                <Ionicons

                                    name="close"

                                    size={21}

                                    color={
                                        Colors.textSecondary
                                    }

                                />

                            </TouchableOpacity>

                        </View>


                        {/* PAPER LIST */}

                        <ScrollView

                            showsVerticalScrollIndicator={
                                false
                            }

                            contentContainerStyle={{
                                paddingBottom: 10,
                            }}

                        >

                            {

                                papers.map(
                                    (item) => {

                                        const displayName =
                                            getPaperName(
                                                item.paper_name
                                            );

                                        const selected =
                                            item.paper_name ===
                                            paper;

                                        return (

                                            <TouchableOpacity

                                                key={
                                                    item.paper_name
                                                }

                                                style={[

                                                    styles.paperOption,

                                                    selected &&
                                                    styles.selectedPaperOption,

                                                ]}

                                                activeOpacity={
                                                    0.8
                                                }

                                                onPress={() =>
                                                    selectPaper(
                                                        item.paper_name
                                                    )
                                                }

                                            >

                                                {/* ICON */}

                                                <View

                                                    style={[

                                                        styles.optionIcon,

                                                        selected &&
                                                        styles.selectedOptionIcon,

                                                    ]}

                                                >

                                                    <Ionicons

                                                        name="document-text"

                                                        size={19}

                                                        color={
                                                            Colors.primary
                                                        }

                                                    />

                                                </View>


                                                {/* NAME */}

                                                <Text

                                                    style={
                                                        styles.optionText
                                                    }

                                                    numberOfLines={
                                                        2
                                                    }

                                                >

                                                    {
                                                        displayName
                                                    }

                                                </Text>


                                                {/* CHECK */}

                                                {
                                                    selected && (

                                                        <Ionicons

                                                            name="checkmark-circle"

                                                            size={22}

                                                            color={
                                                                Colors.primary
                                                            }

                                                        />

                                                    )
                                                }

                                            </TouchableOpacity>

                                        );

                                    }
                                )

                            }

                        </ScrollView>

                    </Pressable>

                </Pressable>

            </Modal>


            {/* =================================
                HEADER
            ================================= */}

            <View style={styles.header}>

                <View
                    style={
                        styles.headerContent
                    }
                >

                    <Text
                        style={
                            styles.eyebrow
                        }
                    >
                        RESEARCHGPT
                    </Text>


                    <Text
                        style={
                            styles.headerTitle
                        }
                    >
                        Research Insights
                    </Text>


                    <Text
                        style={
                            styles.headerSubtitle
                        }
                    >
                        AI-powered analysis of your research paper
                    </Text>

                </View>


                {/* REFRESH */}

                <TouchableOpacity

                    style={
                        styles.refreshButton
                    }

                    activeOpacity={0.8}

                    onPress={
                        refreshInsights
                    }

                >

                    <Ionicons

                        name="refresh-outline"

                        size={22}

                        color={
                            Colors.primary
                        }

                    />

                </TouchableOpacity>

            </View>


            {/* =================================
                PAPER SELECTOR
            ================================= */}

            <TouchableOpacity

                style={
                    styles.paperSelector
                }

                activeOpacity={0.8}

                onPress={() =>
                    setPaperModal(true)
                }

            >

                {/* ICON */}

                <View
                    style={
                        styles.selectorIcon
                    }
                >

                    <Ionicons

                        name="document-text-outline"

                        size={21}

                        color={
                            Colors.primary
                        }

                    />

                </View>


                {/* CONTENT */}

                <View
                    style={
                        styles.selectorContent
                    }
                >

                    <Text
                        style={
                            styles.selectorLabel
                        }
                    >
                        SELECTED PAPER
                    </Text>


                    <Text

                        style={
                            styles.selectedPaper
                        }

                        numberOfLines={1}

                    >

                        {
                            paper
                                ? getPaperName(
                                    paper
                                )
                                : "Select a research paper"
                        }

                    </Text>

                </View>


                {/* ARROW */}

                <Ionicons

                    name="chevron-down"

                    size={20}

                    color={
                        Colors.primary
                    }

                />

            </TouchableOpacity>


            {/* =================================
                LOADING
            ================================= */}

            {
                loading ? (

                    <View
                        style={
                            styles.loadingContainer
                        }
                    >

                        <View
                            style={
                                styles.loadingIcon
                            }
                        >

                            <ActivityIndicator

                                size="large"

                                color={
                                    Colors.primary
                                }

                            />

                        </View>


                        <Text
                            style={
                                styles.loadingTitle
                            }
                        >
                            Analyzing Research Paper
                        </Text>


                        <Text
                            style={
                                styles.loadingText
                            }
                        >
                            Generating structured insights...
                        </Text>

                    </View>

                ) : (


                    /* =================================
                       CONTENT
                    ================================= */

                    <ScrollView

                        showsVerticalScrollIndicator={
                            false
                        }

                        contentContainerStyle={
                            styles.content
                        }

                    >

                        {/* =================================
                            OVERVIEW CARD
                        ================================= */}

                        <View
                            style={
                                styles.overviewCard
                            }
                        >

                            <View
                                style={
                                    styles.overviewIcon
                                }
                            >

                                <Ionicons

                                    name="sparkles"

                                    size={25}

                                    color={
                                        Colors.primary
                                    }

                                />

                            </View>


                            <View
                                style={
                                    styles.overviewContent
                                }
                            >

                                <Text
                                    style={
                                        styles.overviewTitle
                                    }
                                >
                                    AI Research Analysis
                                </Text>


                                <Text
                                    style={
                                        styles.overviewText
                                    }
                                >
                                    Key information from the selected
                                    research paper is organized below
                                    for quick analysis.
                                </Text>

                            </View>

                        </View>


                        {/* =================================
                            QUICK INSIGHT CARDS
                        ================================= */}

                        {
                            insights && (

                                <View
                                    style={
                                        styles.quickRow
                                    }
                                >

                                    {/* OBJECTIVE */}

                                    <View
                                        style={
                                            styles.quickCard
                                        }
                                    >

                                        <View
                                            style={
                                                styles.quickIcon
                                            }
                                        >

                                            <Ionicons

                                                name="flag-outline"

                                                size={20}

                                                color={
                                                    Colors.primary
                                                }

                                            />

                                        </View>


                                        <Text
                                            style={
                                                styles.quickTitle
                                            }
                                        >
                                            Objective
                                        </Text>


                                        <Text
                                            style={
                                                styles.quickText
                                            }
                                        >
                                            Available
                                        </Text>

                                    </View>


                                    {/* RESULTS */}

                                    <View
                                        style={
                                            styles.quickCard
                                        }
                                    >

                                        <View
                                            style={
                                                styles.quickIcon
                                            }
                                        >

                                            <Ionicons

                                                name="analytics-outline"

                                                size={20}

                                                color={
                                                    Colors.primary
                                                }

                                            />

                                        </View>


                                        <Text
                                            style={
                                                styles.quickTitle
                                            }
                                        >
                                            Results
                                        </Text>


                                        <Text
                                            style={
                                                styles.quickText
                                            }
                                        >
                                            Available
                                        </Text>

                                    </View>


                                    {/* LIMITATIONS */}

                                    <View
                                        style={
                                            styles.quickCard
                                        }
                                    >

                                        <View
                                            style={
                                                styles.quickIcon
                                            }
                                        >

                                            <Ionicons

                                                name="warning-outline"

                                                size={20}

                                                color={
                                                    Colors.primary
                                                }

                                            />

                                        </View>


                                        <Text
                                            style={
                                                styles.quickTitle
                                            }
                                        >
                                            Limitations
                                        </Text>


                                        <Text
                                            style={
                                                styles.quickText
                                            }
                                        >
                                            Available
                                        </Text>

                                    </View>

                                </View>

                            )
                        }


                        {/* =================================
                            SECTION TITLE
                        ================================= */}

                        {
                            insights && (

                                <Text
                                    style={
                                        styles.sectionHeading
                                    }
                                >
                                    PAPER ANALYSIS
                                </Text>

                            )
                        }


                        {/* =================================
                            OBJECTIVE
                        ================================= */}

                        {
                            insights && (

                                <InsightCard

                                    title="🎯 Objective"

                                    content={
                                        insights.objective
                                    }

                                />

                            )
                        }


                        {/* =================================
                            DATASET
                        ================================= */}

                        {
                            insights && (

                                <InsightCard

                                    title="📊 Dataset"

                                    content={
                                        insights.dataset
                                    }

                                />

                            )
                        }


                        {/* =================================
                            METHODOLOGY
                        ================================= */}

                        {
                            insights && (

                                <InsightCard

                                    title="⚙️ Methodology"

                                    content={
                                        insights.methodology
                                    }

                                />

                            )
                        }


                        {/* =================================
                            RESULTS
                        ================================= */}

                        {
                            insights && (

                                <InsightCard

                                    title="📈 Results"

                                    content={
                                        insights.results
                                    }

                                />

                            )
                        }


                        {/* =================================
                            LIMITATIONS
                        ================================= */}

                        {
                            insights && (

                                <InsightCard

                                    title="⚠️ Limitations"

                                    content={
                                        insights.limitations
                                    }

                                />

                            )
                        }


                        {/* =================================
                            FUTURE WORK
                        ================================= */}

                        {
                            insights && (

                                <InsightCard

                                    title="🚀 Future Work"

                                    content={
                                        insights.future_work
                                    }

                                />

                            )
                        }


                        {/* =================================
                            FOOTER NOTE
                        ================================= */}

                        {
                            insights && (

                                <View
                                    style={
                                        styles.bottomNote
                                    }
                                >

                                    <Ionicons

                                        name="information-circle-outline"

                                        size={18}

                                        color={
                                            Colors.primary
                                        }

                                    />


                                    <Text
                                        style={
                                            styles.bottomText
                                        }
                                    >
                                        Insights are generated from the
                                        selected research paper and are
                                        intended to support research analysis.
                                    </Text>

                                </View>

                            )
                        }

                    </ScrollView>

                )
            }

        </View>

    );

}


/* =====================================================
   STYLES
===================================================== */

const styles = StyleSheet.create({

    /* =================================
       MAIN
    ================================= */

    container: {

        flex: 1,

        backgroundColor:
            Colors.background,

        paddingHorizontal: 20,

    },


    /* =================================
       HEADER
    ================================= */

    header: {

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between",

        paddingTop: 55,

        paddingBottom: 20,

    },

    headerContent: {

        flex: 1,

    },

    eyebrow: {

        color:
            Colors.primary,

        fontSize: 11,

        fontWeight: "800",

        letterSpacing: 3,

        marginBottom: 6,

    },

    headerTitle: {

        color:
            Colors.text,

        fontSize: 29,

        fontWeight: "800",

    },

    headerSubtitle: {

        color:
            Colors.textSecondary,

        fontSize: 13,

        marginTop: 7,

    },

    refreshButton: {

        width: 46,

        height: 46,

        borderRadius: 15,

        backgroundColor:
            Colors.surface,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        justifyContent: "center",

        alignItems: "center",

        marginLeft: 10,

    },


    /* =================================
       PAPER SELECTOR
    ================================= */

    paperSelector: {

        flexDirection: "row",

        alignItems: "center",

        backgroundColor:
            Colors.surface,

        borderRadius: 19,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        paddingHorizontal: 13,

        paddingVertical: 10,

        marginBottom: 18,

    },

    selectorIcon: {

        width: 46,

        height: 46,

        borderRadius: 15,

        backgroundColor:
            "rgba(212,175,55,0.10)",

        justifyContent: "center",

        alignItems: "center",

    },

    selectorContent: {

        flex: 1,

        marginLeft: 12,

        marginRight: 10,

    },

    selectorLabel: {

        color:
            Colors.textSecondary,

        fontSize: 10,

        fontWeight: "800",

        letterSpacing: 1.5,

        marginBottom: 4,

    },

    selectedPaper: {

        color:
            Colors.text,

        fontSize: 15,

        fontWeight: "600",

    },


    /* =================================
       CONTENT
    ================================= */

    content: {

        paddingBottom: 45,

    },


    /* =================================
       OVERVIEW
    ================================= */

    overviewCard: {

        flexDirection: "row",

        backgroundColor:
            Colors.surface,

        borderRadius: 20,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        padding: 18,

        marginBottom: 16,

    },

    overviewIcon: {

        width: 48,

        height: 48,

        borderRadius: 15,

        backgroundColor:
            "rgba(212,175,55,0.10)",

        justifyContent: "center",

        alignItems: "center",

    },

    overviewContent: {

        flex: 1,

        marginLeft: 14,

    },

    overviewTitle: {

        color:
            Colors.text,

        fontSize: 17,

        fontWeight: "700",

    },

    overviewText: {

        color:
            Colors.textSecondary,

        fontSize: 13,

        lineHeight: 20,

        marginTop: 5,

    },


    /* =================================
       QUICK CARDS
    ================================= */

    quickRow: {

        flexDirection: "row",

        justifyContent: "space-between",

        marginBottom: 25,

    },

    quickCard: {

        width: "31.5%",

        backgroundColor:
            Colors.surface,

        borderRadius: 17,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        paddingVertical: 13,

        paddingHorizontal: 7,

        alignItems: "center",

    },

    quickIcon: {

        width: 38,

        height: 38,

        borderRadius: 12,

        backgroundColor:
            "rgba(212,175,55,0.09)",

        justifyContent: "center",

        alignItems: "center",

    },

    quickTitle: {

        color:
            Colors.text,

        fontSize: 11,

        fontWeight: "700",

        marginTop: 7,

        textAlign: "center",

    },

    quickText: {

        color:
            Colors.primary,

        fontSize: 9,

        marginTop: 3,

    },


    /* =================================
       SECTION
    ================================= */

    sectionHeading: {

        color:
            Colors.textSecondary,

        fontSize: 11,

        fontWeight: "800",

        letterSpacing: 1.5,

        marginBottom: 12,

    },


    /* =================================
       LOADING
    ================================= */

    loadingContainer: {

        flex: 1,

        justifyContent: "center",

        alignItems: "center",

        paddingBottom: 80,

    },

    loadingIcon: {

        width: 78,

        height: 78,

        borderRadius: 25,

        backgroundColor:
            "rgba(212,175,55,0.08)",

        justifyContent: "center",

        alignItems: "center",

        marginBottom: 20,

    },

    loadingTitle: {

        color:
            Colors.text,

        fontSize: 19,

        fontWeight: "700",

    },

    loadingText: {

        color:
            Colors.textSecondary,

        fontSize: 13,

        marginTop: 7,

    },


    /* =================================
       MODAL
    ================================= */

    modalOverlay: {

        flex: 1,

        backgroundColor:
            "rgba(0,0,0,0.75)",

        justifyContent: "center",

        paddingHorizontal: 24,

    },

    paperModal: {

        backgroundColor:
            Colors.surface,

        borderRadius: 24,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        padding: 20,

        maxHeight: "70%",

    },

    modalHeader: {

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between",

        marginBottom: 20,

    },

    modalTitle: {

        color:
            Colors.text,

        fontSize: 20,

        fontWeight: "800",

    },

    modalSubtitle: {

        color:
            Colors.textSecondary,

        fontSize: 12,

        marginTop: 4,

    },

    closeButton: {

        width: 38,

        height: 38,

        borderRadius: 12,

        backgroundColor:
            Colors.card,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        justifyContent: "center",

        alignItems: "center",

    },


    /* =================================
       PAPER OPTIONS
    ================================= */

    paperOption: {

        flexDirection: "row",

        alignItems: "center",

        padding: 14,

        borderRadius: 16,

        marginBottom: 9,

        backgroundColor:
            Colors.card,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

    },

    selectedPaperOption: {

        backgroundColor:
            "rgba(212,175,55,0.09)",

        borderColor:
            "rgba(212,175,55,0.30)",

    },

    optionIcon: {

        width: 42,

        height: 42,

        borderRadius: 13,

        backgroundColor:
            "rgba(212,175,55,0.08)",

        justifyContent: "center",

        alignItems: "center",

    },

    selectedOptionIcon: {

        backgroundColor:
            "rgba(212,175,55,0.15)",

    },

    optionText: {

        flex: 1,

        color:
            Colors.text,

        fontSize: 14,

        fontWeight: "600",

        marginLeft: 13,

        marginRight: 8,

    },


    /* =================================
       BOTTOM NOTE
    ================================= */

    bottomNote: {

        flexDirection: "row",

        backgroundColor:
            "rgba(212,175,55,0.06)",

        borderRadius: 15,

        borderWidth: 1,

        borderColor:
            "rgba(212,175,55,0.15)",

        padding: 14,

        marginTop: 5,

    },

    bottomText: {

        flex: 1,

        color:
            Colors.textSecondary,

        fontSize: 11,

        lineHeight: 17,

        marginLeft: 9,

    },

});