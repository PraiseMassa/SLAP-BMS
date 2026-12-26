import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function ResultsScreen() {
  const router = useRouter();

  const verificationSteps = [
    {
      title: "Device Request",
      message: "M1 received by the gateway",
      status: "Completed",
    },
    {
      title: "Gateway Processing",
      message: "Nonce2 and session key generated",
      status: "Completed",
    },
    {
      title: "Gateway Message",
      message: "M2 generated and sent to device",
      status: "Completed",
    },
    {
      title: "Device Verification",
      message: "M2 verified and M3 generated",
      status: "Completed",
    },
    {
      title: "Server Verification",
      message: "M3 received and verified by server",
      status: "Completed",
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerLabel}>SLAP-BMS</Text>
            <Text style={styles.headerTitle}>Authentication Results</Text>
            <Text style={styles.headerSubtitle}>
              Protocol demonstration summary
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="document-text-outline" size={25} color="#2457D6" />
          </View>
        </View>

        {/* Success Card */}
        <View style={styles.successCard}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={48} color="#16A36A" />
          </View>

          <Text style={styles.successTitle}>Authentication Successful</Text>

          <Text style={styles.successDescription}>
            All simulated authentication stages have been completed.
          </Text>

          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>DEMONSTRATION PASSED</Text>
          </View>
        </View>

        {/* Summary */}
        <Text style={styles.sectionTitle}>Session Summary</Text>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Device ID</Text>
            <Text style={styles.summaryValue}>DEV-001</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Gateway</Text>
            <Text style={styles.summaryValue}>G-01</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Server</Text>
            <Text style={styles.summaryValue}>Cloud Server (S)</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Protocol</Text>
            <Text style={styles.summaryValue}>SLAP-BMS</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Result</Text>
            <Text style={styles.resultValue}>Successful</Text>
          </View>
        </View>

        {/* Protocol Messages */}
        <Text style={styles.sectionTitle}>Protocol Messages</Text>

        <View style={styles.messageCard}>
          <View style={styles.messageHeader}>
            <Text style={styles.messageTitle}>M1 — Device Request</Text>
            <Ionicons name="checkmark-circle" size={20} color="#16A36A" />
          </View>
          <Text style={styles.messageFormula}>
            {`{ IDd, Nonce1, Timestamp }`}
          </Text>
          <Text style={styles.messageDescription}>
            Initial authentication request sent from the device to the gateway.
          </Text>
        </View>

        <View style={styles.messageCard}>
          <View style={styles.messageHeader}>
            <Text style={styles.messageTitle}>M2 — Gateway Message</Text>
            <Ionicons name="checkmark-circle" size={20} color="#16A36A" />
          </View>
          <Text style={styles.messageFormula}>Hash(IDd + Nonce1 + Nonce2)</Text>
          <Text style={styles.messageDescription}>
            Gateway-generated verification message sent to the device.
          </Text>
        </View>

        <View style={styles.messageCard}>
          <View style={styles.messageHeader}>
            <Text style={styles.messageTitle}>M3 — Device Confirmation</Text>
            <Ionicons name="checkmark-circle" size={20} color="#16A36A" />
          </View>
          <Text style={styles.messageFormula}>Device confirmation token</Text>
          <Text style={styles.messageDescription}>
            Confirmation forwarded through the gateway to the server for
            verification.
          </Text>
        </View>

        {/* Verification Timeline */}
        <Text style={styles.sectionTitle}>Verification Timeline</Text>

        <View style={styles.timelineCard}>
          {verificationSteps.map((step, index) => (
            <View style={styles.timelineRow} key={index}>
              <View style={styles.timelineLeft}>
                <View style={styles.timelineIcon}>
                  <Ionicons name="checkmark" size={14} color="#16A36A" />
                </View>

                {index !== verificationSteps.length - 1 && (
                  <View style={styles.timelineLine} />
                )}
              </View>

              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>{step.title}</Text>
                <Text style={styles.timelineDescription}>{step.message}</Text>
                <Text style={styles.timelineStatus}>{step.status}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Important Note */}
        <View style={styles.noticeCard}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#2457D6"
          />
          <Text style={styles.noticeText}>
            This is a simulated demonstration result. No live IoT hardware,
            cloud server, or actual cryptographic verification is involved.
          </Text>
        </View>

        {/* Actions */}
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.replace("/(tabs)/authentication")}
        >
          <Ionicons name="refresh-outline" size={20} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Run Authentication Again</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.secondaryButtonText}>Return to Dashboard</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  scrollContent: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2457D6",
    letterSpacing: 1.5,
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: "#17233D",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#7C879B",
    marginTop: 5,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#E8EEFF",
    alignItems: "center",
    justifyContent: "center",
  },
  successCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#D9F0E4",
  },
  successIcon: {
    marginBottom: 12,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#17233D",
    textAlign: "center",
  },
  successDescription: {
    fontSize: 13,
    color: "#7C879B",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F8EF",
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 17,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#16A36A",
    marginRight: 7,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#168653",
    letterSpacing: 0.6,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#17233D",
    marginBottom: 13,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 17,
    marginBottom: 27,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 11,
  },
  summaryLabel: {
    fontSize: 13,
    color: "#7C879B",
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: "700",
    color: "#17233D",
  },
  resultValue: {
    fontSize: 13,
    fontWeight: "800",
    color: "#16A36A",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#EEF1F6",
  },
  messageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
  },
  messageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  messageTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#17233D",
    flex: 1,
  },
  messageFormula: {
    backgroundColor: "#F1F4FA",
    color: "#2457D6",
    padding: 12,
    borderRadius: 9,
    fontSize: 12,
    fontWeight: "700",
    overflow: "hidden",
  },
  messageDescription: {
    fontSize: 12,
    color: "#7C879B",
    lineHeight: 19,
    marginTop: 10,
  },
  timelineCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 25,
  },
  timelineRow: {
    flexDirection: "row",
    minHeight: 75,
  },
  timelineLeft: {
    alignItems: "center",
    width: 30,
    marginRight: 12,
  },
  timelineIcon: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: "#E8F8EF",
    alignItems: "center",
    justifyContent: "center",
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#DCEFE4",
    marginVertical: 4,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 17,
  },
  timelineTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#17233D",
  },
  timelineDescription: {
    fontSize: 12,
    color: "#7C879B",
    marginTop: 4,
    lineHeight: 18,
  },
  timelineStatus: {
    fontSize: 11,
    fontWeight: "700",
    color: "#16A36A",
    marginTop: 5,
  },
  noticeCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#EAF0FF",
    borderRadius: 13,
    padding: 15,
    marginBottom: 25,
    gap: 10,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    color: "#53688F",
    lineHeight: 19,
  },
  primaryButton: {
    height: 54,
    backgroundColor: "#2457D6",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginBottom: 12,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  secondaryButton: {
    height: 52,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#DCE2ED",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#526078",
  },
});
