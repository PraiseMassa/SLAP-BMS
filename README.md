# SLAP-BMS

### Secure Lightweight Authentication Protocol for Building Management Systems

SLAP-BMS is an IoT-based Building Management System project focused on improving the security of communication between resource-constrained IoT devices, gateways and cloud servers.

The project explores a lightweight authentication protocol designed to protect IoT devices in smart building environments.

## Project Overview

Building Management Systems increasingly rely on IoT devices such as temperature sensors, motion detectors and smoke detectors. However, these connected devices can be vulnerable to unauthorised access, replay attacks and other security threats.

SLAP-BMS aims to address these challenges through a lightweight authentication protocol and a mobile application for monitoring and managing building devices.

## System Architecture

The proposed architecture consists of three main entities:

- **Device (D):** IoT devices and sensors responsible for collecting building data.
- **Gateway (G):** Acts as an intermediary between IoT devices and the authentication server.
- **Server (S):** Responsible for device authentication, credential management and security verification.

The mobile application provides an interface for monitoring devices, viewing authentication activity and inspecting security logs.

## Mobile Application Features

The current application prototype includes:

- **Welcome and Account Screens:** User registration and login interfaces.
- **Dashboard:** Overview of building status and system activity.
- **Device Management:** View and manage registered IoT devices.
- **Authentication:** Interactive demonstration of the SLAP-BMS authentication process.
- **Security Logs:** View and filter security-related activity.
- **Results:** Display authentication outcomes and protocol message information.

## Technologies

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| React Native | Mobile application development      |
| Expo         | Development and testing environment |
| TypeScript   | Application programming             |
| Expo Router  | Screen navigation                   |
| AsyncStorage | Local application data storage      |
| Git & GitHub | Version control                     |

## Proposed Hardware Prototype

The planned physical demonstration will use a miniature two-storey smart building.

The initial hardware configuration includes:

- ESP32 Wi-Fi development board.
- DHT22 temperature and humidity sensor.
- HC-SR501 motion sensor.
- MQ-2 smoke and gas sensor.
- Windows computer acting as the initial gateway and authentication server.

One ESP32 will initially control multiple sensors, with each sensor representing a separate monitoring channel.

## Project Development Status

The mobile application currently contains a functional interface and simulated authentication demonstration.

The following stages are planned:

- [x] Mobile application interface development.
- [x] Dashboard and device management screens.
- [x] Authentication demonstration interface.
- [x] Security logs and results screens.
- [ ] Finalise formal protocol verification using AVISPA/SPAN.
- [ ] Develop the physical ESP32 sensor prototype.
- [ ] Implement gateway and authentication server communication.
- [ ] Integrate the mobile application with real authentication results.
- [ ] Conduct physical authentication and security tests.

**Note:** The current mobile application prototype does not yet perform live authentication with physical IoT hardware. Hardware integration and real protocol execution are planned development stages.

## Getting Started

### Prerequisites

Install the following:

- Node.js
- npm
- Visual Studio Code
- Expo Go on a compatible mobile device

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/SLAP-BMS.git
```

Navigate into the project directory:

```bash
cd SLAP-BMS
```

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npx expo start
```

Scan the QR code using Expo Go to open the application on your mobile device.

## Research Project

SLAP-BMS is developed as part of an academic research project focusing on lightweight authentication and security in Internet of Things (IoT) environments, using Building Management Systems as its case study.

## Author

**Praise Massa N.**

GitHub: [PraiseMassa](https://github.com/PraiseMassa)

---

_SLAP-BMS – Securing IoT Communication in Smart Building Environments._
