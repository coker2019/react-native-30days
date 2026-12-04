
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from "react-native";
  
  // STEP 1: Reusable theme
  const theme = {
    colors: {
      background: "#101827",
      surface: "#1E293B",
      primary: "#7C3AED",
      success: "#0D9488",
      warning: "#D97706",
      danger: "#EF4444",
      text: "#FFFFFF",
      muted: "#94A3B8",
      border: "#334155",
    },
  
    spacing: {
      small: 8,
      medium: 16,
      large: 30,
    },
  };
  
  export default function Dashboard() {
  
    // STEP 2: Get the available screen width
    const { width } = useWindowDimensions();
  
    // STEP 3: Check whether the screen is small
    const isSmallScreen = width < 500;
  
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
  
          <Text style={styles.heading}>My Dashboard</Text>
  
          {/* Welcome section */}
          <View style={styles.header}>
            <Text style={styles.welcome}>Welcome back!</Text>
  
            <Text style={styles.name}>Maurice</Text>
  
            <Text style={styles.description}>
              Here is your development progress.
            </Text>
  
            <View style={styles.badge}>
              <Text style={styles.badgeText}>NEW</Text>
            </View>
          </View>
  
          {/* Statistics section */}
          <Text style={styles.sectionTitle}>Overview</Text>
  
          <View
            style={[
              styles.cardContainer,
              isSmallScreen && styles.smallScreenCards,
            ]}
          >
            <View style={[styles.card, styles.card1]}>
              <Text style={styles.cardTitle}>Projects</Text>
              <Text style={styles.cardNumber}>12</Text>
            </View>
  
            <View style={[styles.card, styles.card2]}>
              <Text style={styles.cardTitle}>Completed</Text>
              <Text style={styles.cardNumber}>8</Text>
            </View>
  
            <View style={[styles.card, styles.card3]}>
              <Text style={styles.cardTitle}>Tasks</Text>
              <Text style={styles.cardNumber}>5</Text>
            </View>
          </View>
  
          {/* Recent activity section */}
          <View style={styles.activity}>
            <Text style={styles.sectionTitle}>
              Recent Activity
            </Text>
  
            <Text style={styles.activityText}>
              I completed your Flexbox dashboard.
            </Text>
  
            <Text style={styles.activityText}>
              I am now learning React Native styling.
            </Text>
  
            <Text style={styles.activityText}>
              I am  making progress with React Native.
            </Text>

            <Text style={styles.activityText}>
             React Native looks intresting.
            </Text>
          </View>
  
        </View>
      </ScrollView>
    );
  }
  
  // STEP 4: Stylesheet
  const styles = StyleSheet.create({
  
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
  
    content: {
      padding: theme.spacing.medium,
    },
  
    heading: {
      color: theme.colors.text,
      fontSize: 26,
      fontWeight: "bold",
      marginBottom: theme.spacing.large,
    },
  
    header: {
      backgroundColor: theme.colors.surface,
      padding: theme.spacing.large,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.colors.border,
      marginBottom: theme.spacing.large,
      position: "relative",
    },
  
    welcome: {
      color: theme.colors.muted,
      fontSize: 15,
      
    },
  
    name: {
      color: theme.colors.text,
      fontSize: 25,
      fontWeight: "bold",
      marginTop: theme.spacing.small,
    },
  
    description: {
      color: theme.colors.muted,
      fontSize: 14,
      marginTop: theme.spacing.small,
    },
  
    badge: {
      position: "absolute",
      top: 12,
      right: 12,
      backgroundColor: theme.colors.danger,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 20,
    },
  
    badgeText: {
      color: theme.colors.text,
      fontSize: 10,
      fontWeight: "bold",
    },
  
    sectionTitle: {
      color: theme.colors.text,
      fontSize: 19,
      fontWeight: "bold",
      marginBottom: theme.spacing.medium,
    },
  
    cardContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacing.small,
    },
  
    smallScreenCards: {
      flexDirection: "column",
    },
  
    card: {
      flex: 1,
      minWidth: 140,
      padding: theme.spacing.medium,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
  
    card1: {
      backgroundColor: theme.colors.primary,
    },
  
    card2: {
      backgroundColor: theme.colors.success,
    },
  
    card3: {
      backgroundColor: theme.colors.warning,
    },
  
    cardTitle: {
      color: theme.colors.text,
      fontSize: 14,
    },
  
    cardNumber: {
      color: theme.colors.text,
      fontSize: 28,
      fontWeight: "bold",
      marginTop: theme.spacing.small,
    },
  
    activity: {
      backgroundColor: theme.colors.surface,
      padding: theme.spacing.medium,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.colors.border,
      marginTop: theme.spacing.large,
    },
  
    activityText: {
      color: theme.colors.muted,
      fontSize: 14,
      marginBottom: theme.spacing.small,
    },
  
  });
  