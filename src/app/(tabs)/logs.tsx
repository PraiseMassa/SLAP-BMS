import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

type LogLevel = "Success" | "Warning" | "Error" | "Info";

type SecurityLog = {
  id: string;
  title: string;
  description: string;
  time: string;
  level: LogLevel;
  category: string;
  device: string;
};

const initialLogs: SecurityLog[] = [
  {
    id: "LOG-001",
    title: "Device Authentication Successful",
    description: "Cloud server accepted the device confirmation token.",
    time: "12:42:18",
    level: "Success",
    category: "Authentication",
    device: "DEV-001",
  },
  {
    id: "LOG-002",
    title: "Session Key Generated",
    description:
      "Gateway generated a session key for the authentication session.",
    time: "12:42:16",
    level: "Info",
    category: "Gateway",
    device: "DEV-001",
  },
  {
    id: "LOG-003",
    title: "Authentication Pending",
    description: "Device is awaiting successful authentication.",
    time: "12:40:05",
    level: "Warning",
    category: "Authentication",
    device: "DEV-003",
  },
  {
    id: "LOG-004",
    title: "Device Registered",
    description: "Temperature sensor was added to the device registry.",
    time: "12:35:21",
    level: "Success",
    category: "Device",
    device: "DEV-004",
  },
  {
    id: "LOG-005",
    title: "Gateway Connection Established",
    description: "Gateway G-01 is available in the demonstration environment.",
    time: "12:30:10",
    level: "Info",
    category: "Gateway",
    device: "G-01",
  },
  {
    id: "LOG-006",
    title: "Device Offline",
    description: "Energy monitor is currently marked as offline.",
    time: "12:25:42",
    level: "Warning",
    category: "Device",
    device: "DEV-003",
  },
  {
    id: "LOG-007",
    title: "Hash Verification Successful",
    description: "The device accepted the simulated M2 verification message.",
    time: "12:20:33",
    level: "Success",
    category: "Authentication",
    device: "DEV-002",
  },
  {
    id: "LOG-008",
    title: "Server Verification",
    description: "The server completed the simulated M3 verification stage.",
    time: "12:18:09",
    level: "Success",
    category: "Server",
    device: "DEV-002",
  },
];

const filters = ["All", "Success", "Warning", "Error", "Info"];

export default function LogsScreen() {
  const [logs, setLogs] = useState(initialLogs);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const matchesFilter =
        selectedFilter === "All" || log.level === selectedFilter;

      const query = searchQuery.toLowerCase();

      const matchesSearch =
        log.title.toLowerCase().includes(query) ||
        log.description.toLowerCase().includes(query) ||
        log.device.toLowerCase().includes(query) ||
        log.category.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [logs, selectedFilter, searchQuery]);

  const successCount = logs.filter((log) => log.level === "Success").length;
  const warningCount = logs.filter((log) => log.level === "Warning").length;
  const errorCount = logs.filter((log) => log.level === "Error").length;

  const getLogColor = (level: LogLevel) => {
    switch (level) {
      case "Success":
        return "#16845B";
      case "Warning":
        return "#D18A22";
      case "Error":
        return "#D84C43";
      default:
        return "#3268D8";
    }
  };

  const getLogIcon = (level: LogLevel) => {
    switch (level) {
      case "Success":
        return "checkmark-circle";
      case "Warning":
        return "alert-circle";
      case "Error":
        return "close-circle";
      default:
        return "information-circle";
    }
  };

  const clearLogs = () => {
    setLogs([]);
    setSelectedFilter("All");
    setSearchQuery("");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerLabel}>SLAP-BMS / SECURITY MONITORING</Text>
        <Text style={styles.headerTitle}>Security Logs</Text>
        <Text style={styles.headerSubtitle}>
          Monitor security events and authentication activities.
        </Text>

        <View style={styles.headerStats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{logs.length}</Text>
            <Text style={styles.statLabel}>Total Events</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{successCount}</Text>
            <Text style={styles.statLabel}>Successful</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{warningCount}</Text>
            <Text style={styles.statLabel}>Warnings</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{errorCount}</Text>
            <Text style={styles.statLabel}>Errors</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Event History</Text>
            <Text style={styles.sectionSubtitle}>
              Security activity records
            </Text>
          </View>
          <Pressable style={styles.clearButton} onPress={clearLogs}>
            <Ionicons name="trash-outline" size={15} color="#D84C43" />
            <Text style={styles.clearButtonText}>Clear</Text>
          </Pressable>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={19} color="#8A98AC" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search events, devices or categories..."
            placeholderTextColor="#9AA6B7"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={18} color="#8A98AC" />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map((filter) => (
            <Pressable
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.selectedFilter,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter && styles.selectedFilterText,
                ]}
              >
                {filter}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>Recorded Events</Text>
          <Text style={styles.resultsCount}>{filteredLogs.length} events</Text>
        </View>

        {filteredLogs.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="document-text-outline" size={40} color="#A2AEC0" />
            <Text style={styles.emptyTitle}>No Events Found</Text>
            <Text style={styles.emptyDescription}>
              Try another search or select a different filter.
            </Text>
          </View>
        ) : (
          filteredLogs.map((log) => {
            const color = getLogColor(log.level);

            return (
              <View key={log.id} style={styles.logCard}>
                <View
                  style={[
                    styles.logIconContainer,
                    { backgroundColor: `${color}15` },
                  ]}
                >
                  <Ionicons
                    name={getLogIcon(log.level) as any}
                    size={22}
                    color={color}
                  />
                </View>

                <View style={styles.logContent}>
                  <View style={styles.logTopRow}>
                    <Text style={styles.logTitle}>{log.title}</Text>
                    <Text style={styles.logTime}>{log.time}</Text>
                  </View>

                  <Text style={styles.logDescription}>{log.description}</Text>

                  <View style={styles.logBottomRow}>
                    <View
                      style={[
                        styles.levelBadge,
                        { backgroundColor: `${color}15` },
                      ]}
                    >
                      <Text style={[styles.levelText, { color }]}>
                        {log.level.toUpperCase()}
                      </Text>
                    </View>

                    <Text style={styles.logDevice}>{log.device}</Text>
                    <Text style={styles.logCategory}>{log.category}</Text>
                  </View>
                </View>
              </View>
            );
          })
        )}

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={19}
            color="#3268D8"
          />
          <Text style={styles.infoText}>
            These are sample security records for the SLAP-BMS demonstration.
            Live event collection and persistent log storage have not yet been
            connected.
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
  headerStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#1B2B49",
    padding: 13,
    borderRadius: 15,
    marginTop: 22,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
  },
  statLabel: {
    color: "#B6C4DA",
    fontSize: 9,
    marginTop: 5,
  },
  statDivider: {
    width: 1,
    height: 33,
    backgroundColor: "#40516D",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 35,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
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
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF0EF",
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 9,
  },
  clearButtonText: {
    color: "#D84C43",
    fontSize: 10,
    fontWeight: "700",
    marginLeft: 5,
  },
  searchContainer: {
    height: 47,
    backgroundColor: "#FFFFFF",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#E5EAF2",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
  },
  searchInput: {
    flex: 1,
    marginLeft: 9,
    color: "#17263F",
    fontSize: 11,
  },
  filterContainer: {
    paddingVertical: 15,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5EAF2",
  },
  selectedFilter: {
    backgroundColor: "#3268D8",
    borderColor: "#3268D8",
  },
  filterText: {
    color: "#718096",
    fontSize: 10,
    fontWeight: "700",
  },
  selectedFilterText: {
    color: "#FFFFFF",
  },
  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  resultsTitle: {
    color: "#17263F",
    fontSize: 13,
    fontWeight: "800",
  },
  resultsCount: {
    color: "#8995A7",
    fontSize: 10,
  },
  logCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 13,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: "#E8EDF5",
  },
  logIconContainer: {
    width: 39,
    height: 39,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  logContent: {
    flex: 1,
  },
  logTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  logTitle: {
    color: "#17263F",
    fontSize: 11,
    fontWeight: "800",
    flex: 1,
    marginRight: 6,
  },
  logTime: {
    color: "#9AA6B7",
    fontSize: 9,
  },
  logDescription: {
    color: "#77859A",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 6,
  },
  logBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 10,
    gap: 8,
  },
  levelBadge: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 5,
  },
  levelText: {
    fontSize: 8,
    fontWeight: "800",
  },
  logDevice: {
    color: "#52627A",
    fontSize: 9,
    fontWeight: "700",
  },
  logCategory: {
    color: "#8A98AC",
    fontSize: 9,
  },
  emptyState: {
    backgroundColor: "#FFFFFF",
    padding: 35,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
  },
  emptyTitle: {
    color: "#34445E",
    fontSize: 15,
    fontWeight: "800",
    marginTop: 12,
  },
  emptyDescription: {
    color: "#8995A7",
    fontSize: 11,
    textAlign: "center",
    marginTop: 6,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#EAF1FF",
    borderRadius: 12,
    padding: 13,
    marginTop: 12,
  },
  infoText: {
    flex: 1,
    color: "#526A91",
    fontSize: 10,
    lineHeight: 16,
    marginLeft: 8,
  },
});
