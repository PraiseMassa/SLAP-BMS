import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Alert,
    Modal,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

type Device = {
  id: string;
  name: string;
  type: string;
  gateway: string;
  status: "Online" | "Offline";
  auth: "Authenticated" | "Pending";
};

const initialDevices: Device[] = [
  {
    id: "DEV-001",
    name: "Temperature Sensor 01",
    type: "Temperature",
    gateway: "Gateway G-01",
    status: "Online",
    auth: "Authenticated",
  },
  {
    id: "DEV-002",
    name: "Motion Sensor 01",
    type: "Motion",
    gateway: "Gateway G-01",
    status: "Online",
    auth: "Authenticated",
  },
  {
    id: "DEV-003",
    name: "Energy Monitor 01",
    type: "Energy",
    gateway: "Gateway G-02",
    status: "Offline",
    auth: "Pending",
  },
  {
    id: "DEV-004",
    name: "Temperature Sensor 02",
    type: "Temperature",
    gateway: "Gateway G-02",
    status: "Online",
    auth: "Authenticated",
  },
];

export default function DevicesScreen() {
  const [devices, setDevices] = useState(initialDevices);
  const [modalVisible, setModalVisible] = useState(false);
  const [deviceName, setDeviceName] = useState("");
  const [deviceType, setDeviceType] = useState("Temperature");

  const onlineCount = devices.filter(
    (device) => device.status === "Online",
  ).length;

  const authenticatedCount = devices.filter(
    (device) => device.auth === "Authenticated",
  ).length;

  const addDevice = () => {
    if (!deviceName.trim()) {
      Alert.alert("Missing information", "Please enter a device name.");
      return;
    }

    const newDevice: Device = {
      id: `DEV-${String(devices.length + 1).padStart(3, "0")}`,
      name: deviceName.trim(),
      type: deviceType,
      gateway: "Gateway G-01",
      status: "Online",
      auth: "Pending",
    };

    setDevices((previous) => [...previous, newDevice]);
    setDeviceName("");
    setDeviceType("Temperature");
    setModalVisible(false);

    Alert.alert(
      "Device Added",
      `${newDevice.name} has been added. Its authentication status is Pending.`,
    );
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "Temperature":
        return "thermometer-outline";
      case "Motion":
        return "walk-outline";
      case "Energy":
        return "flash-outline";
      default:
        return "hardware-chip-outline";
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerLabel}>SLAP-BMS / INFRASTRUCTURE</Text>
        <Text style={styles.headerTitle}>Device Management</Text>
        <Text style={styles.headerSubtitle}>
          Manage and monitor your connected IoT devices.
        </Text>

        <View style={styles.headerStats}>
          <View style={styles.headerStat}>
            <Text style={styles.headerStatNumber}>{devices.length}</Text>
            <Text style={styles.headerStatLabel}>Total Devices</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.headerStat}>
            <Text style={styles.headerStatNumber}>{onlineCount}</Text>
            <Text style={styles.headerStatLabel}>Online</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.headerStat}>
            <Text style={styles.headerStatNumber}>{authenticatedCount}</Text>
            <Text style={styles.headerStatLabel}>Authenticated</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Registered Devices</Text>
            <Text style={styles.sectionSubtitle}>
              Your building's connected equipment
            </Text>
          </View>

          <Pressable
            style={styles.addButton}
            onPress={() => setModalVisible(true)}
          >
            <Ionicons name="add" size={19} color="#FFFFFF" />
            <Text style={styles.addButtonText}>Add Device</Text>
          </Pressable>
        </View>

        {devices.map((device) => (
          <View key={device.id} style={styles.deviceCard}>
            <View style={styles.deviceTop}>
              <View style={styles.deviceIcon}>
                <Ionicons
                  name={getDeviceIcon(device.type) as any}
                  size={24}
                  color="#3268D8"
                />
              </View>

              <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>{device.name}</Text>
                <Text style={styles.deviceId}>{device.id}</Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  device.status === "Online"
                    ? styles.onlineBadge
                    : styles.offlineBadge,
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    device.status === "Online"
                      ? styles.onlineDot
                      : styles.offlineDot,
                  ]}
                />
                <Text
                  style={[
                    styles.statusText,
                    device.status === "Online"
                      ? styles.onlineText
                      : styles.offlineText,
                  ]}
                >
                  {device.status}
                </Text>
              </View>
            </View>

            <View style={styles.deviceDivider} />

            <View style={styles.deviceDetails}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>DEVICE TYPE</Text>
                <Text style={styles.detailValue}>{device.type}</Text>
              </View>

              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>GATEWAY</Text>
                <Text style={styles.detailValue}>{device.gateway}</Text>
              </View>
            </View>

            <View style={styles.authRow}>
              <Ionicons
                name={
                  device.auth === "Authenticated"
                    ? "shield-checkmark"
                    : "time-outline"
                }
                size={16}
                color={device.auth === "Authenticated" ? "#16845B" : "#D18A22"}
              />
              <Text
                style={[
                  styles.authText,
                  device.auth === "Authenticated"
                    ? styles.authSuccess
                    : styles.authPending,
                ]}
              >
                {device.auth}
              </Text>
            </View>
          </View>
        ))}

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#3268D8"
          />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Demonstration Environment</Text>
            <Text style={styles.infoText}>
              These are simulated IoT devices for the SLAP-BMS research
              demonstration. They do not represent live hardware connections.
            </Text>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Device</Text>
              <Pressable onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={25} color="#64748B" />
              </Pressable>
            </View>

            <Text style={styles.inputLabel}>Device Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Temperature Sensor 03"
              placeholderTextColor="#94A3B8"
              value={deviceName}
              onChangeText={setDeviceName}
            />

            <Text style={styles.inputLabel}>Device Type</Text>
            <View style={styles.typeOptions}>
              {["Temperature", "Motion", "Energy"].map((type) => (
                <Pressable
                  key={type}
                  style={[
                    styles.typeOption,
                    deviceType === type && styles.selectedType,
                  ]}
                  onPress={() => setDeviceType(type)}
                >
                  <Text
                    style={[
                      styles.typeOptionText,
                      deviceType === type && styles.selectedTypeText,
                    ]}
                  >
                    {type}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.modalNote}>
              <Ionicons
                name="information-circle-outline"
                size={17}
                color="#3268D8"
              />
              <Text style={styles.modalNoteText}>
                The new device will be assigned to Gateway G-01 and marked as
                Pending authentication.
              </Text>
            </View>

            <Pressable style={styles.saveButton} onPress={addDevice}>
              <Text style={styles.saveButtonText}>Register Device</Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 25,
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
  headerStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#1B2B49",
    padding: 16,
    borderRadius: 15,
    marginTop: 23,
  },
  headerStat: {
    flex: 1,
    alignItems: "center",
  },
  headerStatNumber: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
  },
  headerStatLabel: {
    color: "#B6C4DA",
    fontSize: 10,
    marginTop: 5,
  },
  statDivider: {
    width: 1,
    height: 35,
    backgroundColor: "#40516D",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 35,
  },
  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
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
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3268D8",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    marginLeft: 4,
  },
  deviceCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#E8EDF5",
  },
  deviceTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  deviceIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: "#EAF0FF",
    alignItems: "center",
    justifyContent: "center",
  },
  deviceInfo: {
    flex: 1,
    marginLeft: 12,
  },
  deviceName: {
    color: "#17263F",
    fontSize: 13,
    fontWeight: "700",
  },
  deviceId: {
    color: "#8A96A8",
    fontSize: 10,
    marginTop: 5,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  onlineBadge: {
    backgroundColor: "#E7F7EF",
  },
  offlineBadge: {
    backgroundColor: "#FFF0EF",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  onlineDot: {
    backgroundColor: "#16845B",
  },
  offlineDot: {
    backgroundColor: "#D84C43",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  onlineText: {
    color: "#16845B",
  },
  offlineText: {
    color: "#D84C43",
  },
  deviceDivider: {
    height: 1,
    backgroundColor: "#EDF0F5",
    marginVertical: 14,
  },
  deviceDetails: {
    flexDirection: "row",
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    color: "#99A3B2",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.7,
  },
  detailValue: {
    color: "#34445E",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 6,
  },
  authRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: "#F0F2F6",
  },
  authText: {
    fontSize: 11,
    fontWeight: "700",
    marginLeft: 7,
  },
  authSuccess: {
    color: "#16845B",
  },
  authPending: {
    color: "#D18A22",
  },
  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EAF1FF",
    borderRadius: 13,
    padding: 14,
    marginTop: 7,
  },
  infoContent: {
    flex: 1,
    marginLeft: 10,
  },
  infoTitle: {
    color: "#244F9B",
    fontSize: 12,
    fontWeight: "800",
  },
  infoText: {
    color: "#526A91",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(10, 20, 40, 0.55)",
    justifyContent: "center",
    padding: 22,
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 21,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 23,
  },
  modalTitle: {
    color: "#17263F",
    fontSize: 20,
    fontWeight: "800",
  },
  inputLabel: {
    color: "#34445E",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#DCE3EE",
    borderRadius: 10,
    paddingHorizontal: 13,
    color: "#17263F",
    fontSize: 13,
    marginBottom: 19,
  },
  typeOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 18,
  },
  typeOption: {
    borderWidth: 1,
    borderColor: "#DCE3EE",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 9,
  },
  selectedType: {
    backgroundColor: "#EAF0FF",
    borderColor: "#3268D8",
  },
  typeOptionText: {
    color: "#64748B",
    fontSize: 11,
    fontWeight: "600",
  },
  selectedTypeText: {
    color: "#3268D8",
  },
  modalNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#EEF4FF",
    padding: 11,
    borderRadius: 10,
    marginBottom: 20,
  },
  modalNoteText: {
    flex: 1,
    color: "#526A91",
    fontSize: 10,
    lineHeight: 16,
    marginLeft: 7,
  },
  saveButton: {
    height: 49,
    backgroundColor: "#3268D8",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  cancelButton: {
    alignItems: "center",
    padding: 13,
    marginTop: 5,
  },
  cancelButtonText: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "700",
  },
});
