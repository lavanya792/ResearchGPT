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
    Alert,
} from "react-native";

import * as Sharing from "expo-sharing";

import * as FileSystem from "expo-file-system/legacy";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    Ionicons,
} from "@expo/vector-icons";

import api from "../services/api";

import {
    getReport,
} from "../services/reportServices";

import ReportCard from "../components/ReportCard";

import Colors from "../theme/colors";


/* =====================================================
   BACKEND URL
===================================================== */

const BACKEND_URL =
    "http://192.168.1.35:8000";


export default function ReportScreen({
    navigation,
}: any) {


    /* =====================================================
       STATE
    ===================================================== */

    const [papers, setPapers] =
        useState<any[]>([]);

    const [paper, setPaper] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [report, setReport] =
        useState<any>(null);

    const [paperModal, setPaperModal] =
        useState(false);

    const [exporting, setExporting] =
        useState(false);


    /* =====================================================
       INITIALIZE
    ===================================================== */

    useEffect(() => {

        loadPapers();

    }, []);


    /* =====================================================
       LOAD PAPERS
    ===================================================== */

    const loadPapers = async () => {

        try {

            const token =
                await AsyncStorage.getItem(
                    "token"
                );


            if (!token) {

                Alert.alert(
                    "Session Expired",
                    "Please login again."
                );

                return;

            }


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
                response.data?.papers || [];


            setPapers(
                paperList
            );


            if (
                paperList.length > 0
            ) {

                const firstPaper =
                    paperList[0].paper_name;


                setPaper(
                    firstPaper
                );


                loadReport(
                    firstPaper
                );

            }

        }

        catch (error) {

            console.log(
                "PAPERS ERROR:",
                error
            );


            Alert.alert(
                "Error",
                "Unable to load research papers."
            );

        }

    };


    /* =====================================================
       LOAD REPORT
    ===================================================== */

    const loadReport = async (
        selectedPaper: string
    ) => {

        if (!selectedPaper) {
            return;
        }


        try {

            setLoading(
                true
            );

            setReport(
                null
            );


            console.log(
                "LOADING REPORT:",
                selectedPaper
            );


            const response =
                await getReport(
                    selectedPaper
                );


            console.log(
                "REPORT RESPONSE:",
                response.data
            );


            setReport(
                response.data?.report || null
            );

        }

        catch (error) {

            console.log(
                "REPORT ERROR:",
                error
            );


            Alert.alert(
                "Report Error",
                "Unable to load the research report."
            );

        }

        finally {

            setLoading(
                false
            );

        }

    };


    /* =====================================================
       DECODE PAPER NAME
    ===================================================== */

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


    /* =====================================================
       SELECT PAPER
    ===================================================== */

    const selectPaper = (
        selectedPaper: string
    ) => {

        setPaper(
            selectedPaper
        );

        setPaperModal(
            false
        );

        loadReport(
            selectedPaper
        );

    };


    /* =====================================================
       EXPORT PDF
    ===================================================== */

    const downloadPDF = async () => {

        if (!paper) {

            Alert.alert(
                "Select Paper",
                "Please select a research paper first."
            );

            return;

        }


        if (exporting) {
            return;
        }


        try {

            setExporting(
                true
            );


            console.log(
                "================================"
            );

            console.log(
                "STARTING PDF EXPORT"
            );

            console.log(
                "PAPER:",
                paper
            );


            /* ---------------------------------------------
               TOKEN
            --------------------------------------------- */

            const token =
                await AsyncStorage.getItem(
                    "token"
                );


            if (!token) {

                Alert.alert(
                    "Session Expired",
                    "Please login again."
                );

                return;

            }


            /* ---------------------------------------------
               IMPORTANT

               paper is already URL encoded.

               Example:

               From%20ensembles%20to%20knowledge...

               DO NOT use encodeURIComponent(paper).

               Otherwise:

               %20 → %2520

               --------------------------------------------- */

            const exportURL =
                `${BACKEND_URL}/export-report?paper=${paper}`;


            console.log(
                "EXPORT URL:",
                exportURL
            );


            /* ---------------------------------------------
               SAFE LOCAL FILE NAME
            --------------------------------------------- */

            const decodedPaper =
                getPaperName(
                    paper
                );


            const safeName =
                decodedPaper
                    .replace(
                        /[^a-zA-Z0-9_-]/g,
                        "_"
                    )
                    .substring(
                        0,
                        80
                    );


            const fileUri =
                FileSystem.documentDirectory +
                `${safeName}_report.pdf`;


            console.log(
                "FILE URI:",
                fileUri
            );


            /* ---------------------------------------------
               DOWNLOAD PDF
            --------------------------------------------- */

            const result =
                await FileSystem.downloadAsync(

                    exportURL,

                    fileUri,

                    {
                        headers: {

                            Authorization:
                                `Bearer ${token}`,

                        },

                    }

                );


            console.log(
                "DOWNLOAD STATUS:",
                result.status
            );


            console.log(
                "DOWNLOAD URI:",
                result.uri
            );


            /* ---------------------------------------------
               CHECK RESPONSE
            --------------------------------------------- */

            if (
                result.status !== 200
            ) {

                throw new Error(
                    `Server returned HTTP ${result.status}`
                );

            }


            /* ---------------------------------------------
               SHARE PDF
            --------------------------------------------- */

            const sharingAvailable =
                await Sharing.isAvailableAsync();


            if (
                sharingAvailable
            ) {

                await Sharing.shareAsync(
                    result.uri,
                    {

                        mimeType:
                            "application/pdf",

                        dialogTitle:
                            "Export Research Report",

                    }
                );

            }

            else {

                Alert.alert(
                    "PDF Created",
                    "The research report PDF was created successfully."
                );

            }


            console.log(
                "PDF EXPORT SUCCESS"
            );

            console.log(
                "================================"
            );

        }

        catch (error: any) {

            console.log(
                "================================"
            );

            console.log(
                "PDF EXPORT ERROR:",
                error
            );

            console.log(
                "ERROR MESSAGE:",
                error?.message
            );

            console.log(
                "================================"
            );


            Alert.alert(
                "Export Failed",
                error?.message ||
                "Failed to export research report."
            );

        }

        finally {

            setExporting(
                false
            );

        }

    };


    /* =====================================================
       UI
    ===================================================== */

    return (

        <View
            style={
                styles.container
            }
        >


            {/* =================================================
                PAPER SELECTION MODAL
            ================================================= */}

            <Modal

                visible={
                    paperModal
                }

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
                                    Choose a paper to generate a report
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


                        <ScrollView

                            showsVerticalScrollIndicator={
                                false
                            }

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


            {/* =================================================
                HEADER
            ================================================= */}

            <View
                style={
                    styles.header
                }
            >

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
                        Research Reports
                    </Text>


                    <Text
                        style={
                            styles.headerSubtitle
                        }
                    >
                        Generate and export structured research reports
                    </Text>

                </View>


                <View
                    style={
                        styles.headerIcon
                    }
                >

                    <Ionicons

                        name="document-text-outline"

                        size={22}

                        color={
                            Colors.primary
                        }

                    />

                </View>

            </View>


            {/* =================================================
                PAPER SELECTOR
            ================================================= */}

            <TouchableOpacity

                style={
                    styles.paperSelector
                }

                activeOpacity={
                    0.8
                }

                onPress={() =>
                    setPaperModal(true)
                }

            >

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

                        numberOfLines={
                            1
                        }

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


                <Ionicons

                    name="chevron-down"

                    size={20}

                    color={
                        Colors.primary
                    }

                />

            </TouchableOpacity>


            {/* =================================================
                LOADING
            ================================================= */}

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
                            Generating Research Report
                        </Text>


                        <Text
                            style={
                                styles.loadingText
                            }
                        >
                            Preparing structured research information...
                        </Text>

                    </View>

                ) : (

                    <ScrollView

                        showsVerticalScrollIndicator={
                            false
                        }

                        contentContainerStyle={
                            styles.content
                        }

                    >

                        {
                            report && (

                                <>

                                    {/* =================================
                                        REPORT OVERVIEW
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

                                                name="document-text"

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
                                                Research Report
                                            </Text>


                                            <Text
                                                style={
                                                    styles.overviewText
                                                }
                                            >
                                                A structured analysis of the
                                                selected research paper,
                                                prepared for review and export.
                                            </Text>

                                        </View>

                                    </View>


                                    {/* =================================
                                        STATUS
                                    ================================= */}

                                    <View
                                        style={
                                            styles.statusCard
                                        }
                                    >

                                        <View
                                            style={
                                                styles.statusIcon
                                            }
                                        >

                                            <Ionicons

                                                name="checkmark-circle-outline"

                                                size={22}

                                                color={
                                                    Colors.primary
                                                }

                                            />

                                        </View>


                                        <View
                                            style={
                                                styles.statusContent
                                            }
                                        >

                                            <Text
                                                style={
                                                    styles.statusTitle
                                                }
                                            >
                                                Report Ready
                                            </Text>


                                            <Text
                                                style={
                                                    styles.statusText
                                                }
                                            >
                                                Your structured research
                                                report is ready to review
                                                or export.
                                            </Text>

                                        </View>

                                    </View>


                                    {/* =================================
                                        REPORT CONTENT
                                    ================================= */}

                                    <Text
                                        style={
                                            styles.sectionHeading
                                        }
                                    >
                                        REPORT CONTENT
                                    </Text>


                                    <ReportCard
                                        title="Title"
                                        content={
                                            report.title
                                        }
                                    />


                                    <ReportCard
                                        title="Authors"
                                        content={
                                            report.authors
                                        }
                                    />


                                    <ReportCard
                                        title="Publication Year"
                                        content={
                                            report.year
                                        }
                                    />


                                    <ReportCard
                                        title="DOI"
                                        content={
                                            report.doi
                                        }
                                    />


                                    <ReportCard
                                        title="Research Objective"
                                        content={
                                            report.objective
                                        }
                                    />


                                    <ReportCard
                                        title="Dataset"
                                        content={
                                            report.dataset
                                        }
                                    />


                                    <ReportCard
                                        title="Methodology"
                                        content={
                                            report.methodology
                                        }
                                    />


                                    <ReportCard
                                        title="Results"
                                        content={
                                            report.results
                                        }
                                    />


                                    <ReportCard
                                        title="Limitations"
                                        content={
                                            report.limitations
                                        }
                                    />


                                    <ReportCard
                                        title="Future Work"
                                        content={
                                            report.future_work
                                        }
                                    />


                                    <ReportCard
                                        title="Keywords"
                                        content={
                                            report.keywords
                                        }
                                    />


                                    <ReportCard
                                        title="References"
                                        content={
                                            report.references
                                        }
                                    />


                                    {/* =================================
                                        EXPORT PDF
                                    ================================= */}

                                    <View
                                        style={
                                            styles.exportCard
                                        }
                                    >

                                        <View
                                            style={
                                                styles.exportIcon
                                            }
                                        >

                                            <Ionicons

                                                name="download-outline"

                                                size={24}

                                                color={
                                                    Colors.primary
                                                }

                                            />

                                        </View>


                                        <Text
                                            style={
                                                styles.exportTitle
                                            }
                                        >
                                            Export Research Report
                                        </Text>


                                        <Text
                                            style={
                                                styles.exportDescription
                                            }
                                        >
                                            Save the generated report as a
                                            PDF and share it from your device.
                                        </Text>


                                        <TouchableOpacity

                                            style={[

                                                styles.pdfButton,

                                                exporting &&
                                                styles.pdfButtonDisabled,

                                            ]}

                                            activeOpacity={
                                                0.85
                                            }

                                            onPress={
                                                downloadPDF
                                            }

                                            disabled={
                                                exporting
                                            }

                                        >

                                            {

                                                exporting ? (

                                                    <>

                                                        <ActivityIndicator

                                                            size="small"

                                                            color="#000000"

                                                        />

                                                        <Text
                                                            style={
                                                                styles.pdfButtonText
                                                            }
                                                        >
                                                            Creating PDF...
                                                        </Text>

                                                    </>

                                                ) : (

                                                    <>

                                                        <Ionicons

                                                            name="document-text-outline"

                                                            size={21}

                                                            color="#000000"

                                                        />

                                                        <Text
                                                            style={
                                                                styles.pdfButtonText
                                                            }
                                                        >
                                                            Export PDF
                                                        </Text>

                                                    </>

                                                )

                                            }

                                        </TouchableOpacity>

                                    </View>

                                </>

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

    headerIcon: {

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

        paddingBottom: 50,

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

        marginBottom: 12,

    },

    overviewIcon: {

        width: 50,

        height: 50,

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

        fontSize: 18,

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
       STATUS
    ================================= */

    statusCard: {

        flexDirection: "row",

        alignItems: "center",

        backgroundColor:
            "rgba(212,175,55,0.05)",

        borderRadius: 17,

        borderWidth: 1,

        borderColor:
            "rgba(212,175,55,0.15)",

        padding: 15,

        marginBottom: 24,

    },

    statusIcon: {

        width: 42,

        height: 42,

        borderRadius: 13,

        backgroundColor:
            "rgba(212,175,55,0.10)",

        justifyContent: "center",

        alignItems: "center",

    },

    statusContent: {

        flex: 1,

        marginLeft: 12,

    },

    statusTitle: {

        color:
            Colors.text,

        fontSize: 15,

        fontWeight: "700",

    },

    statusText: {

        color:
            Colors.textSecondary,

        fontSize: 12,

        marginTop: 3,

        lineHeight: 17,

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
       EXPORT
    ================================= */

    exportCard: {

        backgroundColor:
            Colors.surface,

        borderRadius: 22,

        borderWidth: 1,

        borderColor:
            Colors.glassBorder,

        padding: 20,

        marginTop: 10,

        marginBottom: 35,

    },

    exportIcon: {

        width: 48,

        height: 48,

        borderRadius: 15,

        backgroundColor:
            "rgba(212,175,55,0.10)",

        justifyContent: "center",

        alignItems: "center",

        marginBottom: 13,

    },

    exportTitle: {

        color:
            Colors.text,

        fontSize: 19,

        fontWeight: "700",

    },

    exportDescription: {

        color:
            Colors.textSecondary,

        fontSize: 13,

        lineHeight: 19,

        marginTop: 5,

        marginBottom: 17,

    },

    pdfButton: {

        height: 54,

        borderRadius: 17,

        backgroundColor:
            Colors.primary,

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "center",

        gap: 9,

    },

    pdfButtonDisabled: {

        opacity: 0.65,

    },

    pdfButtonText: {

        color: "#000000",

        fontSize: 16,

        fontWeight: "800",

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

        textAlign: "center",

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

});