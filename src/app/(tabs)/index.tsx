import { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HomeScreen() {
  const [demoReady, setDemoReady] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              SLAP<Text style={styles.logoBlue}>-BMS</Text>
            </Text>
            <Text style={styles.subtitle}>SECURE BUILDING MANAGEMENT</Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.profileText}>PM</Text>
          </View>
        </View>

        {/* GREETING */}
        <View style={styles.greeting}>
          <Text style={styles.welcome}>Good afternoon,</Text>
          <Text style={styles.heading}>System Overview</Text>
          <Text style={styles.description}>
            Monitor your building's IoT environment.
          </Text>
        </View>

        {/* MAIN STATUS CARD */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>SYSTEM STATUS</Text>
              <Text style={styles.heroTitle}>Building Online</Text>
            </View>

            <View style={styles.onlineBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>ONLINE</Text>
            </View>
          </View>

          <View style={styles.heroDivider} />

          <Text style={styles.heroSmall}>ACTIVE ENVIRONMENT</Text>
          <Text style={styles.heroBuilding}>Smart Building 01</Text>
          <Text style={styles.heroDescription}>
            IoT monitoring and authentication environment
          </Text>
        </View>

        {/* DEVICE METRICS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Device Monitoring</Text>
          <Text style={styles.viewAll}>OVERVIEW</Text>
        </View>

        <View style={styles.metrics}>
          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>◉</Text>
            <Text style={styles.metricValue}>03</Text>
            <Text style={styles.metricLabel}>IoT Devices</Text>
            <Text style={styles.metricStatus}>Registered</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>⌁</Text>
            <Text style={styles.metricValue}>24°C</Text>
            <Text style={styles.metricLabel}>Temperature</Text>
            <Text style={styles.metricStatus}>Normal range</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>⌂</Text>
            <Text style={styles.metricValue}>02</Text>
            <Text style={styles.metricLabel}>Infrastructure</Text>
            <Text style={styles.metricStatus}>Gateway + Cloud</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>✓</Text>
            <Text style={styles.metricValue}>Ready</Text>
            <Text style={styles.metricLabel}>Authentication</Text>
            <Text style={styles.metricStatus}>Awaiting demo</Text>
          </View>
        </View>

        {/* INFRASTRUCTURE */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Network Infrastructure</Text>
        </View>

        <View style={styles.networkCard}>
          <View style={styles.networkRow}>
            <View style={styles.networkIcon}>
              <Text style={styles.networkSymbol}>D</Text>
            </View>
            <View style={styles.networkInfo}>
              <Text style={styles.networkTitle}>IoT Device</Text>
              <Text style={styles.networkDescription}>
                Sensor node · Device D
              </Text>
            </View>
            <Text style={styles.connected}>● Active</Text>
          </View>

          <View style={styles.networkDivider} />

          <View style={styles.networkRow}>
            <View style={styles.networkIcon}>
              <Text style={styles.networkSymbol}>G</Text>
            </View>
            <View style={styles.networkInfo}>
              <Text style={styles.networkTitle}>IoT Gateway</Text>
              <Text style={styles.networkDescription}>
                Authentication coordinator · G
              </Text>
            </View>
            <Text style={styles.connected}>● Active</Text>
          </View>

          <View style={styles.networkDivider} />

          <View style={styles.networkRow}>
            <View style={styles.networkIcon}>
              <Text style={styles.networkSymbol}>S</Text>
            </View>
            <View style={styles.networkInfo}>
              <Text style={styles.networkTitle}>Cloud Server</Text>
              <Text style={styles.networkDescription}>
                Authentication verifier · S
              </Text>
            </View>
            <Text style={styles.connected}>● Active</Text>
          </View>
        </View>

        {/* AUTHENTICATION SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Security Centre</Text>
        </View>

        <View style={styles.securityCard}>
          <View style={styles.securityIcon}>
            <Text style={styles.securityIconText}>⌑</Text>
          </View>

          <Text style={styles.securityTitle}>Authentication Protocol</Text>

          <Text style={styles.securityDescription}>
            Demonstrate the SLAP lightweight authentication process between the
            IoT device, gateway and cloud server.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.authButton,
              pressed && { opacity: 0.8 },
            ]}
            onPress={() => setDemoReady(true)}
          >
            <Text style={styles.authButtonText}>
              {demoReady
                ? "Authentication module selected"
                : "Run Authentication Demo"}
            </Text>
            <Text style={styles.authArrow}>→</Text>
          </Pressable>

          {demoReady && (
            <Text style={styles.readyMessage}>
              Authentication module selected. Protocol simulation will be
              configured in the next development stage.
            </Text>
          )}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>SLAP-BMS</Text>
          <Text style={styles.footerText}>
            Secure Lightweight Authentication Protocol
          </Text>
          <Text style={styles.footerVersion}>
            DEMONSTRATION ENVIRONMENT · VERSION 1.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  container: {
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    fontSize: 25,
    fontWeight: "900",
    color: "#142C4E",
    letterSpacing: 1,
  },
  logoBlue: {
    color: "#2878E5",
  },
  subtitle: {
    fontSize: 9,
    color: "#8290A3",
    letterSpacing: 1.5,
    marginTop: 4,
    fontWeight: "700",
  },
  profile: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: "#E1EBFA",
    alignItems: "center",
    justifyContent: "center",
  },
  profileText: {
    color: "#2878E5",
    fontWeight: "800",
    fontSize: 14,
  },
  greeting: {
    marginBottom: 22,
  },
  welcome: {
    color: "#8290A3",
    fontSize: 14,
  },
  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: "#172D4B",
    marginTop: 5,
  },
  description: {
    color: "#8491A3",
    fontSize: 13,
    marginTop: 7,
  },
  heroCard: {
    backgroundColor: "#17365F",
    borderRadius: 20,
    padding: 22,
    marginBottom: 29,
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroLabel: {
    color: "#A8C2E8",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 8,
  },
  onlineBadge: {
    backgroundColor: "#244C72",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#45D6A0",
    marginRight: 6,
  },
  onlineText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
  },
  heroDivider: {
    height: 1,
    backgroundColor: "#365477",
    marginVertical: 20,
  },
  heroSmall: {
    color: "#A8C2E8",
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: "700",
  },
  heroBuilding: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    marginTop: 7,
  },
  heroDescription: {
    color: "#B9C9DF",
    fontSize: 11,
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    marginTop: 4,
  },
  sectionTitle: {
    color: "#1C3454",
    fontSize: 17,
    fontWeight: "800",
  },
  viewAll: {
    color: "#2878E5",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  metrics: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 26,
  },
  metricCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EDF0F5",
  },
  metricIcon: {
    color: "#2878E5",
    fontSize: 23,
    marginBottom: 12,
  },
  metricValue: {
    color: "#1A3456",
    fontSize: 23,
    fontWeight: "800",
  },
  metricLabel: {
    color: "#52647A",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 5,
  },
  metricStatus: {
    color: "#8C9AAE",
    fontSize: 10,
    marginTop: 5,
  },
  networkCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    paddingHorizontal: 16,
    paddingVertical: 5,
    marginBottom: 27,
    borderWidth: 1,
    borderColor: "#EDF0F5",
  },
  networkRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  networkIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#EAF1FC",
    alignItems: "center",
    justifyContent: "center",
  },
  networkSymbol: {
    color: "#2878E5",
    fontSize: 16,
    fontWeight: "900",
  },
  networkInfo: {
    flex: 1,
    marginLeft: 12,
  },
  networkTitle: {
    color: "#213957",
    fontSize: 13,
    fontWeight: "800",
  },
  networkDescription: {
    color: "#8A98AA",
    fontSize: 10,
    marginTop: 4,
  },
  connected: {
    color: "#23966B",
    fontSize: 9,
    fontWeight: "700",
  },
  networkDivider: {
    height: 1,
    backgroundColor: "#EFF2F6",
  },
  securityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E8EDF5",
  },
  securityIcon: {
    width: 47,
    height: 47,
    backgroundColor: "#EAF1FC",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 13,
  },
  securityIconText: {
    color: "#2878E5",
    fontSize: 27,
    fontWeight: "800",
  },
  securityTitle: {
    color: "#1A3456",
    fontSize: 16,
    fontWeight: "800",
  },
  securityDescription: {
    color: "#8290A3",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
    marginBottom: 18,
  },
  authButton: {
    backgroundColor: "#2878E5",
    borderRadius: 11,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  authButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  authArrow: {
    color: "#FFFFFF",
    fontSize: 20,
  },
  readyMessage: {
    color: "#2878E5",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 12,
  },
  footer: {
    alignItems: "center",
    marginTop: 32,
    paddingVertical: 15,
  },
  footerTitle: {
    color: "#17365F",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 1,
  },
  footerText: {
    color: "#8794A5",
    fontSize: 10,
    marginTop: 5,
  },
  footerVersion: {
    color: "#A6B0BE",
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 9,
  },
});
