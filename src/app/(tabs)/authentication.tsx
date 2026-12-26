import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";

type Stage = {
  title: string;
  entity: string;
  description: string;
  message: string;
};

const stages: Stage[] = [
  {
    title: "Device Request",
    entity: "IoT Device (D)",
    description:
      "The device initiates an authentication request to the gateway.",
    message: "M1 = { IDd, Nonce1, Timestamp }",
  },
  {
    title: "Gateway Processing",
    entity: "IoT Gateway (G)",
    description: "The gateway receives M1, generates Nonce2 and a session key.",
    message: "Nonce2 + Session Key generated",
  },
  {
    title: "Gateway Verification Message",
    entity: "IoT Gateway (G)",
    description:
      "The gateway calculates the authentication hash and sends M2 to the device.",
    message: "M2 = Hash(IDd + Nonce1 + Nonce2)",
  },
  {
    title: "Device Verification",
    entity: "IoT Device (D)",
    description:
      "The device checks M2. If valid, it generates its confirmation token.",
    message: "M2 verification successful",
  },
  {
    title: "Server Verification",
    entity: "Cloud Server (S)",
    description:
      "The device sends M3 through the gateway. The server receives and verifies it.",
    message: "M3 = Device confirmation token",
  },
  {
    title: "Authentication Complete",
    entity: "SLAP-BMS",
    description: "The server accepts the device authentication request.",
    message: "Authentication successful",
  },
];

export default function AuthenticationScreen() {
  const router = useRouter();
  const [currentStage, setCurrentStage] = useState(-1);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const startAuthentication = () => {
    setCurrentStage(0);
    setCompleted(false);
    setRunning(true);
  };

  const nextStage = () => {
    if (currentStage < stages.length - 1) {
      const next = currentStage + 1;
      setCurrentStage(next);

      if (next === stages.length - 1) {
        setCompleted(true);
        setRunning(false);

        router.replace("/results");
      }
    }
  };

  const resetDemo = () => {
    setCurrentStage(-1);
    setCompleted(false);
    setRunning(false);
  };

  const stage = currentStage >= 0 ? stages[currentStage] : null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerLabel}>SLAP-BMS / SECURITY</Text>
        <Text style={styles.headerTitle}>Authentication</Text>
        <Text style={styles.headerSubtitle}>
          Secure device authentication demonstration
        </Text>

        <View style={styles.protocolBanner}>
          <Ionicons name="shield-checkmark" size={25} color="#7FA9FF" />
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>SLAP-BMS Protocol</Text>
            <Text style={styles.bannerSubtitle}>
              Lightweight Authentication Simulation
            </Text>
          </View>
          <View style={styles.activeBadge}>
            <View style={styles.activeDot} />
            <Text style={styles.activeText}>READY</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Authentication Flow</Text>
          <Text style={styles.sectionSubtitle}>
            Device → Gateway → Cloud Server
          </Text>
        </View>

        <View style={styles.entityContainer}>
          <View style={styles.entityCard}>
            <View style={styles.entityIcon}>
              <Ionicons
                name="hardware-chip-outline"
                size={22}
                color="#3268D8"
              />
            </View>
            <Text style={styles.entityName}>Device</Text>
            <Text style={styles.entityCode}>D</Text>
          </View>

          <Ionicons name="arrow-forward" size={19} color="#8A9AB2" />

          <View style={styles.entityCard}>
            <View style={styles.entityIcon}>
              <Ionicons name="git-network-outline" size={22} color="#3268D8" />
            </View>
            <Text style={styles.entityName}>Gateway</Text>
            <Text style={styles.entityCode}>G</Text>
          </View>

          <Ionicons name="arrow-forward" size={19} color="#8A9AB2" />

          <View style={styles.entityCard}>
            <View style={styles.entityIcon}>
              <Ionicons name="cloud-outline" size={22} color="#3268D8" />
            </View>
            <Text style={styles.entityName}>Server</Text>
            <Text style={styles.entityCode}>S</Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Protocol Progress</Text>
            <Text style={styles.progressCount}>
              {currentStage < 0 ? "0" : currentStage + 1}/6
            </Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${currentStage < 0 ? 0 : ((currentStage + 1) / 6) * 100}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.progressHint}>
            {completed
              ? "All authentication stages completed."
              : currentStage < 0
                ? "Waiting to start authentication."
                : "Authentication process in progress."}
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Protocol Stages</Text>
          <Text style={styles.sectionSubtitle}>
            Six steps of the authentication process
          </Text>
        </View>

        {stages.map((item, index) => {
          const isComplete = index < currentStage || completed;
          const isCurrent = index === currentStage && !completed;

          return (
            <View key={item.title} style={styles.stageRow}>
              <View style={styles.timeline}>
                <View
                  style={[
                    styles.stageCircle,
                    isComplete && styles.stageCircleComplete,
                    isCurrent && styles.stageCircleCurrent,
                  ]}
                >
                  {isComplete ? (
                    <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                  ) : (
                    <Text
                      style={[
                        styles.stageNumber,
                        isCurrent && styles.stageNumberCurrent,
                      ]}
                    >
                      {index + 1}
                    </Text>
                  )}
                </View>

                {index !== stages.length - 1 && (
                  <View
                    style={[
                      styles.timelineLine,
                      isComplete && styles.timelineLineComplete,
                    ]}
                  />
                )}
              </View>

              <View
                style={[styles.stageCard, isCurrent && styles.stageCardCurrent]}
              >
                <View style={styles.stageCardHeader}>
                  <Text style={styles.stageTitle}>{item.title}</Text>
                  {isComplete ? (
                    <Text style={styles.doneLabel}>COMPLETED</Text>
                  ) : isCurrent ? (
                    <Text style={styles.currentLabel}>ACTIVE</Text>
                  ) : (
                    <Text style={styles.waitingLabel}>WAITING</Text>
                  )}
                </View>
                <Text style={styles.stageEntity}>{item.entity}</Text>
                <Text style={styles.stageDescription}>{item.description}</Text>
              </View>
            </View>
          );
        })}

        {stage && (
          <View style={styles.messageCard}>
            <Text style={styles.messageLabel}>CURRENT PROTOCOL MESSAGE</Text>
            <Text style={styles.messageTitle}>{stage.title}</Text>
            <Text style={styles.messageEntity}>{stage.entity}</Text>
            <View style={styles.messageBox}>
              <Text style={styles.messageText}>{stage.message}</Text>
            </View>
          </View>
        )}

        {completed && (
          <View style={styles.successCard}>
            <Ionicons name="shield-checkmark" size={34} color="#16845B" />
            <Text style={styles.successTitle}>Authentication Successful</Text>
            <Text style={styles.successDescription}>
              The simulated cloud server has accepted the device authentication.
            </Text>
          </View>
        )}

        <View style={styles.buttonContainer}>
          {!running && !completed && (
            <Pressable
              style={styles.primaryButton}
              onPress={startAuthentication}
            >
              <Ionicons name="play" size={18} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>Start Authentication</Text>
            </Pressable>
          )}

          {running && (
            <Pressable style={styles.primaryButton} onPress={nextStage}>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>
                Continue to Next Stage
              </Text>
            </Pressable>
          )}

          {completed && (
            <Pressable style={styles.primaryButton} onPress={resetDemo}>
              <Ionicons name="refresh" size={18} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>Run Again</Text>
            </Pressable>
          )}

          {(running || completed) && (
            <Pressable style={styles.resetButton} onPress={resetDemo}>
              <Text style={styles.resetButtonText}>Reset Demonstration</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.disclaimer}>
          <Ionicons
            name="information-circle-outline"
            size={17}
            color="#3268D8"
          />
          <Text style={styles.disclaimerText}>
            This screen simulates the SLAP-BMS protocol sequence. It does not
            perform live hardware communication or actual cryptographic
            verification.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FB",
  },
  header: {
    backgroundColor: "#101D35",
    paddingHorizontal: 22,
    paddingTop: 58,
    paddingBottom: 24,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerLabel: {
    color: "#8FA9D3",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "800",
    marginTop: 9,
  },
  headerSubtitle: {
    color: "#B6C4DA",
    fontSize: 13,
    marginTop: 7,
  },
  protocolBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1B2B49",
    borderRadius: 14,
    padding: 14,
    marginTop: 22,
  },
  bannerText: {
    flex: 1,
    marginLeft: 11,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  bannerSubtitle: {
    color: "#AFC0DB",
    fontSize: 10,
    marginTop: 4,
  },
  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#244C48",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4ED69B",
    marginRight: 5,
  },
  activeText: {
    color: "#76E0B0",
    fontSize: 9,
    fontWeight: "800",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 35,
  },
  sectionHeader: {
    marginBottom: 14,
    marginTop: 5,
  },
  sectionTitle: {
    color: "#17263F",
    fontSize: 18,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: "#7A879A",
    fontSize: 11,
    marginTop: 5,
  },
  entityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  entityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    width: "27%",
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8EDF5",
  },
  entityIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#EAF0FF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  entityName: {
    color: "#34445E",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 7,
  },
  entityCode: {
    color: "#3268D8",
    fontSize: 10,
    fontWeight: "800",
    marginTop: 3,
  },
  progressCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 15,
    marginBottom: 23,
    borderWidth: 1,
    borderColor: "#E8EDF5",
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressTitle: {
    color: "#17263F",
    fontSize: 13,
    fontWeight: "800",
  },
  progressCount: {
    color: "#3268D8",
    fontSize: 12,
    fontWeight: "800",
  },
  progressTrack: {
    height: 7,
    backgroundColor: "#E9EEF7",
    borderRadius: 10,
    marginTop: 14,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#3268D8",
    borderRadius: 10,
  },
  progressHint: {
    color: "#8995A7",
    fontSize: 10,
    marginTop: 9,
  },
  stageRow: {
    flexDirection: "row",
    minHeight: 112,
  },
  timeline: {
    width: 35,
    alignItems: "center",
  },
  stageCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E5EAF2",
    alignItems: "center",
    justifyContent: "center",
  },
  stageCircleComplete: {
    backgroundColor: "#16845B",
  },
  stageCircleCurrent: {
    backgroundColor: "#3268D8",
  },
  stageNumber: {
    color: "#8290A5",
    fontSize: 11,
    fontWeight: "800",
  },
  stageNumberCurrent: {
    color: "#FFFFFF",
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#DCE3EE",
    marginVertical: 3,
  },
  timelineLineComplete: {
    backgroundColor: "#16845B",
  },
  stageCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 13,
    borderRadius: 13,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E8EDF5",
  },
  stageCardCurrent: {
    borderColor: "#3268D8",
    backgroundColor: "#F8FAFF",
  },
  stageCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stageTitle: {
    color: "#17263F",
    fontSize: 12,
    fontWeight: "800",
    flex: 1,
  },
  doneLabel: {
    color: "#16845B",
    fontSize: 8,
    fontWeight: "800",
  },
  currentLabel: {
    color: "#3268D8",
    fontSize: 8,
    fontWeight: "800",
  },
  waitingLabel: {
    color: "#9AA5B5",
    fontSize: 8,
    fontWeight: "800",
  },
  stageEntity: {
    color: "#3268D8",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 7,
  },
  stageDescription: {
    color: "#748198",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 6,
  },
  messageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#DCE6F8",
  },
  messageLabel: {
    color: "#8A98AC",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  messageTitle: {
    color: "#17263F",
    fontSize: 15,
    fontWeight: "800",
    marginTop: 9,
  },
  messageEntity: {
    color: "#3268D8",
    fontSize: 11,
    marginTop: 4,
  },
  messageBox: {
    backgroundColor: "#F0F4FC",
    borderRadius: 9,
    padding: 12,
    marginTop: 13,
  },
  messageText: {
    color: "#29436D",
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 18,
  },
  successCard: {
    backgroundColor: "#E8F7EF",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    marginTop: 15,
  },
  successTitle: {
    color: "#16845B",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 10,
  },
  successDescription: {
    color: "#527B68",
    fontSize: 11,
    textAlign: "center",
    lineHeight: 17,
    marginTop: 7,
  },
  buttonContainer: {
    marginTop: 22,
  },
  primaryButton: {
    backgroundColor: "#3268D8",
    height: 52,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
    marginLeft: 9,
  },
  resetButton: {
    alignItems: "center",
    padding: 14,
  },
  resetButtonText: {
    color: "#64748B",
    fontSize: 11,
    fontWeight: "700",
  },
  disclaimer: {
    flexDirection: "row",
    backgroundColor: "#EAF1FF",
    borderRadius: 11,
    padding: 12,
    marginTop: 17,
    alignItems: "flex-start",
  },
  disclaimerText: {
    color: "#526A91",
    fontSize: 10,
    lineHeight: 16,
    flex: 1,
    marginLeft: 8,
  },
});
