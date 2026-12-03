
import { StyleSheet, Text, View } from "react-native";

export default function Dashboard() {
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>My Dashboard</Text>

            <View style={styles.header}>
                <Text style={styles.welcome}>Welcome back!</Text>
                <Text style={styles.name}>Maurice</Text>

                <View style={styles.badge}>
                    <Text style={styles.badgeText}>NEW</Text>
                </View>
            </View>

            <View style={styles.cardContainer}>
                <View style={styles.card1}>
                    <Text style={styles.cardTitle}>Projects</Text>
                    <Text style={styles.cardNumber}>12</Text>
                </View>

                <View style={styles.card2}>
                    <Text style={styles.cardTitle}>Completed</Text>
                    <Text style={styles.cardNumber}>8</Text>
                </View>

                <View style={styles.card3}>
                    <Text style={styles.cardTitle}>Tasks</Text>
                    <Text style={styles.cardNumber}>5</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#101827",
        padding: 20,
    },
    heading: {
        color: "#FFFFFF",
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 25,
    },
    header: {
        backgroundColor: "#1E293B",
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
        position: "relative",
    },
    welcome: {
        color: "#94A3B8",
        fontSize: 16,
    },
    name: {
        color: "#FFFFFF",
        fontSize: 24,
        fontWeight: "bold",
        marginTop: 8,
    },
    cardContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 15,
    },
    card1: {
        // flex: 1,
        width: "47%",
        backgroundColor: "#16A34A",
        padding: 20,
        borderRadius: 12,
    },
    card2: {
        // flex: 1,
        width: "47%",
        backgroundColor: "#D97706",
        padding: 20,
        borderRadius: 12,
    },
    card3: {
        // flex: 1,
        width: "47%",
        backgroundColor: "#2563EB",
        padding: 20,
        borderRadius: 12,
    },
    cardTitle: {
        color: "#FFFFFF",
        fontSize: 14,
    },
    cardNumber: {
        color: "#FFFFFF",
        fontSize: 28,
        fontWeight: "bold",
        marginTop: 10,
    },
    badge: {
        position: "absolute",
        top: 12,
        right: 12,
        backgroundColor: "#EF4444",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
      },
      badgeText: {
        color: "#FFFFFF",
        fontSize: 10,
        fontWeight: "bold",
      },
});