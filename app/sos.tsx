import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SOS() {
  const [location, setLocation] = useState<string>("Locating...");
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocation('Permission denied');
        return;
      }
      let loc = await Location.getCurrentPositionAsync({});
      let geo = await Location.reverseGeocodeAsync(loc.coords);
      if (geo && geo.length > 0) {
        setLocation(`${geo[0].city || geo[0].region || 'Unknown'}, ${geo[0].country}`);
      } else {
        setLocation('Location unavailable');
      }
    })();
  }, []);

  const [countdown, setCountdown] = useState<number | null>(null);
  const [sosSent, setSosSent] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handlePressIn = () => {
    setCountdown(2);
    timerRef.current = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev && prev > 1) {
          return prev - 1;
        } else {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          setCountdown(null);
          setSosSent(true);
          return null;
        }
      });
    }, 1000);
  };

  const handlePressOut = () => {
    if (!sosSent) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setCountdown(null);
    }
  };

  return (
    <View style={[styles.container, sosSent ? styles.emergencyBg : styles.normalBg]}>
      {/* Header */}
      <View style={[styles.header, sosSent && styles.headerEmergency]}>
        <View style={styles.locationContainer}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={[styles.locationText, sosSent && styles.locationTextEmergency]}>
            {location}
          </Text>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <View style={[styles.mainCard, sosSent && styles.mainCardEmergency]}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={[styles.title, sosSent && styles.titleEmergency]}>
              SOS Emergency
            </Text>
            <Text style={[styles.subtitle, sosSent && styles.subtitleEmergency]}>
              Emergency assistance and contacts
            </Text>
          </View>

          {/* SOS Button */}
          <TouchableOpacity
            style={[
              styles.sosButton,
              countdown !== null && styles.sosButtonActive,
              sosSent && styles.sosButtonSent
            ]}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            activeOpacity={0.8}
            disabled={sosSent}
          >
            <View style={styles.sosButtonInner}>
              {!sosSent ? (
                <Text style={[styles.sosText, countdown !== null && styles.sosTextActive]}>
                  {countdown !== null ? `Sending in ${countdown}s` : 'Hold for 2 seconds'}
                </Text>
              ) : (
                <Text style={styles.sosSentText}>
                  ✓ SOS Sent Successfully{'\n'}Help is on the way
                </Text>
              )}
            </View>
          </TouchableOpacity>

          {/* Quick Assistance */}
          <View style={[styles.quickAssist, sosSent && styles.quickAssistEmergency]}>
            <Text style={[styles.quickAssistTitle, sosSent && styles.quickAssistTitleEmergency]}>
              Quick Assistance
            </Text>
            
            <View style={styles.assistGrid}>
              <View style={styles.assistRow}>
                <TouchableOpacity style={[styles.assistButton, styles.policeButton]}>
                  <Text style={styles.assistIcon}>🚨</Text>
                  <Text style={[styles.assistText, sosSent && styles.assistTextEmergency]}>
                    Police
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.assistButton, styles.medicalButton]}>
                  <Text style={styles.assistIcon}>🏥</Text>
                  <Text style={[styles.assistText, sosSent && styles.assistTextEmergency]}>
                    Medical
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.assistButton, styles.fireButton]}>
                  <Text style={styles.assistIcon}>🚒</Text>
                  <Text style={[styles.assistText, sosSent && styles.assistTextEmergency]}>
                    Fire Dept
                  </Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.assistRow}>
                <TouchableOpacity style={[styles.assistButton, styles.womenButton]}>
                  <Text style={styles.assistIcon}>👩‍🦰</Text>
                  <Text style={[styles.assistText, sosSent && styles.assistTextEmergency]}>
                    Women's Help
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.assistButton, styles.childButton]}>
                  <Text style={styles.assistIcon}>🧒</Text>
                  <Text style={[styles.assistText, sosSent && styles.assistTextEmergency]}>
                    Child Help
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  normalBg: {
    backgroundColor: "#0a0a0a",
  },
  emergencyBg: {
    backgroundColor: "#dc2626",
  },
  
  // Header Styles
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 24,
    backgroundColor: "rgba(15, 15, 15, 0.95)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerEmergency: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  locationText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
  },
  locationTextEmergency: {
    color: "#1f2937",
  },
  
  // Content Styles
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  mainCard: {
    backgroundColor: "rgba(24, 24, 27, 0.8)",
    borderRadius: 32,
    padding: 32,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 12,
  },
  mainCardEmergency: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderColor: "rgba(220, 38, 38, 0.3)",
  },
  
  // Title Section
  titleSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 8,
    letterSpacing: 1.2,
    textAlign: "center",
  },
  titleEmergency: {
    color: "#dc2626",
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.7)",
    textAlign: "center",
    fontWeight: "500",
  },
  subtitleEmergency: {
    color: "rgba(220, 38, 38, 0.8)",
  },
  
  // SOS Button
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#dc2626",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    shadowColor: "#dc2626",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 3,
    borderColor: "rgba(220, 38, 38, 0.3)",
  },
  sosButtonActive: {
    backgroundColor: "#b91c1c",
    shadowOpacity: 0.6,
    shadowRadius: 24,
    borderColor: "#dc2626",
    transform: [{ scale: 0.95 }],
  },
  sosButtonSent: {
    backgroundColor: "#16a34a",
    shadowColor: "#16a34a",
    borderColor: "rgba(22, 163, 74, 0.3)",
  },
  sosButtonInner: {
    justifyContent: "center",
    alignItems: "center",
  },
  sosText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  sosTextActive: {
    fontSize: 16,
  },
  sosSentText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
    lineHeight: 22,
  },
  
  // Quick Assistance
  quickAssist: {
    alignItems: "center",
  },
  quickAssistEmergency: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 20,
    padding: 20,
    marginTop: -10,
  },
  quickAssistTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  quickAssistTitleEmergency: {
    color: "#dc2626",
  },
  assistGrid: {
    width: "100%",
  },
  assistRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  assistButton: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: "center",
    minWidth: 90,
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  policeButton: {
    borderColor: "rgba(59, 130, 246, 0.5)",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
  },
  medicalButton: {
    borderColor: "rgba(34, 197, 94, 0.5)",
    backgroundColor: "rgba(34, 197, 94, 0.1)",
  },
  fireButton: {
    borderColor: "rgba(239, 68, 68, 0.5)",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
  },
  womenButton: {
    borderColor: "rgba(236, 72, 153, 0.5)",
    backgroundColor: "rgba(236, 72, 153, 0.1)",
  },
  childButton: {
    borderColor: "rgba(251, 191, 36, 0.5)",
    backgroundColor: "rgba(251, 191, 36, 0.1)",
  },
  assistIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  assistText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  assistTextEmergency: {
    color: "#374151",
  },
});