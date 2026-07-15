# 🎙️ ESP32 Voice Ingestion Console: A-Z Hardware & Connection Guide

This guide takes you through the step-by-step setup to connect a physical **ESP32 microcontroller** equipped with an **I2S Microphone (INMP441)** to the **ConnectX Portal**, record voice data, and stream it to your Supabase database.

---

## 📋 Table of Contents
1. [Part A: Hardware Setup & Wiring](#part-a-hardware-setup--wiring)
2. [Part B: Website Onboarding Steps (A-Z)](#part-b-website-onboarding-steps-a-z)
3. [Part C: Arduino IDE Configuration](#part-c-arduino-ide-configuration)
4. [Part D: Complete ESP32 Firmware Source Code](#part-d-complete-esp32-firmware-source-code)
5. [Part E: Diagnostics & Testing](#part-e-diagnostics--testing)

---

## 🔌 Part A: Hardware Setup & Wiring

To record audio, you will connect an **INMP441 I2S Omnidirectional Microphone** to your **ESP32**. 

### 1. Pin Wiring Map
Connect the pins of the INMP441 to the ESP32 pins as follows:

| INMP441 Mic Pin | ESP32 Pin | Description |
| :--- | :--- | :--- |
| **VDD** | **3.3V** | Power Supply (3.3V) |
| **GND** | **GND** | Ground |
| **L/R** | **GND** | Left/Right Channel Select (GND selects Left channel) |
| **WS** | **GPIO 15** | Word Select / LRCLK |
| **SD** | **GPIO 32** | Serial Data / OUT |
| **SCK** | **GPIO 14** | Serial Clock / BCLK |

---

## 🖥️ Part B: Website Onboarding Steps (A-Z)

Follow these steps to register your account and generate your device access credentials:

### 1. Log In and Register
1. Start your local Next.js server (`pnpm dev` in the project root).
2. Open your browser and navigate to: **`http://localhost:3000/register`**.
3. Create your account. Confirm the verification email sent to your inbox.
4. Go to **`http://localhost:3000/login`** and sign in.

### 2. Onboard Your ESP32 Voice Node
1. Click **Onboard Voice Node** on the dashboard (or go to **`/devices/create`**).
2. Enter a **Device Name** (e.g. `Hallway-Mic`) and a **Location** (e.g. `Dhaka Office`).
3. Under model, **ESP32 Audio Recorder** will be selected by default.
4. Click **Provision Profile**.
5. The screen will show your **API Key** (e.g. `cx_live_a1b2c3d4...`). **Copy this key.** It is the authorization token your ESP32 needs to upload files.

### 3. Find Your Local Server IP Address
The ESP32 is on your Wi-Fi network and cannot connect to `localhost`. It must connect to your computer's local IP address:
1. Open **Command Prompt** (on Windows) or **Terminal** (on macOS/Linux).
2. Type `ipconfig` (Windows) or `ifconfig` (macOS/Linux).
3. Find your **IPv4 Address** (usually starting with `192.168...`).
   * *Example: `192.168.0.105`*

---

## 💻 Part C: Arduino IDE Configuration

1. Download and install **[Arduino IDE](https://www.arduino.cc/en/software)**.
2. Go to **File** -> **Preferences**. Under **Additional Boards Manager URLs**, paste:
   `https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json`
3. Go to **Tools** -> **Board** -> **Boards Manager**. Search for `esp32` and install the package by **Espressif Systems**.
4. Select your board under **Tools** -> **Board** -> **ESP32 Arduino** (e.g., `ESP32 Dev Module`).

---

## 📜 Part D: Complete ESP32 Firmware Source Code

Paste this complete code sketch into your Arduino IDE. It records **5 seconds of audio** from the microphone, builds a valid `.wav` file structure in RAM, and uploads it to the server along with hardware telemetry data:

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <driver/i2s.h>

// -------------------------------------------------------------
// 🛠️ CONFIGURATION SETTINGS (EDIT THESE)
// -------------------------------------------------------------
const char* ssid = "YOUR_WIFI_SSID";         // Your Wi-Fi Name
const char* password = "YOUR_WIFI_PASSWORD"; // Your Wi-Fi Password

// Replace with your Computer's Local Network IP Address
const String serverIP = "192.168.0.105"; 

// Replace with the API Key you copied from the ConnectX website
const String apiKey = "YOUR_DEVICE_API_KEY"; 

// -------------------------------------------------------------
// 🎙️ I2S MICROPHONE PIN CONFIGURATION
// -------------------------------------------------------------
#define I2S_WS 15
#define I2S_SD 32
#define I2S_SCK 14
#define I2S_PORT I2S_NUM_0

// Audio recording parameters
#define SAMPLE_RATE 16000
#define BITS_PER_SAMPLE 16
#define RECORD_TIME_SECONDS 5
#define AUDIO_BUFFER_SIZE (SAMPLE_RATE * RECORD_TIME_SECONDS * (BITS_PER_SAMPLE / 8))

// WAV Header struct structure
struct WAVHeader {
  char chunkID[4] = {'R', 'I', 'F', 'F'};
  uint32_t chunkSize;
  char format[4] = {'W', 'A', 'V', 'E'};
  char subchunk1ID[4] = {'f', 'm', 't', ' '};
  uint32_t subchunk1Size = 16;
  uint16_t audioFormat = 1; // PCM
  uint16_t numChannels = 1; // Mono
  uint32_t sampleRate = SAMPLE_RATE;
  uint32_t byteRate = SAMPLE_RATE * 1 * (BITS_PER_SAMPLE / 8);
  uint16_t blockAlign = 1 * (BITS_PER_SAMPLE / 8);
  uint16_t bitsPerSample = BITS_PER_SAMPLE;
  char subchunk2ID[4] = {'d', 'a', 't', 'a'};
  uint32_t subchunk2Size = AUDIO_BUFFER_SIZE;
};

// Global audio buffer
uint8_t* audioBuffer = nullptr;

void setup() {
  Serial.begin(115200);
  
  // Allocate memory for the 5-second audio buffer
  audioBuffer = (uint8_t*)malloc(AUDIO_BUFFER_SIZE);
  if (audioBuffer == nullptr) {
    Serial.println("Memory allocation failed! Reduce record time.");
    while (true);
  }

  // Connect to Wi-Fi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWi-Fi Connected!");
  Serial.print("Local IP: ");
  Serial.println(WiFi.localIP());

  // Configure I2S Driver Settings
  setupI2S();
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    // 1. Send status telemetry (battery, RSSI, hardware metrics)
    sendTelemetry();

    // 2. Record 5 seconds of audio from the I2S Mic
    recordAudio();

    // 3. Upload the recorded WAV audio file to the portal
    uploadAudioFile();
  }

  // Wait 30 seconds before recording and sending the next voice clip
  Serial.println("Waiting 30 seconds before next cycle...");
  delay(30000);
}

// -------------------------------------------------------------
// 🔊 AUDIO RECORDING & I2S MODULE CONFIG
// -------------------------------------------------------------
void setupI2S() {
  i2s_config_t i2s_config = {
    .mode = (i2s_mode_t)(I2S_MODE_MASTER | I2S_MODE_RX),
    .sample_rate = SAMPLE_RATE,
    .bits_per_sample = I2S_BITS_PER_SAMPLE_16BIT,
    .channel_format = I2S_CHANNEL_FMT_ONLY_LEFT, // Mono channel selection
    .communication_format = i2s_comm_format_t(I2S_COMM_FORMAT_I2S | I2S_COMM_FORMAT_I2S_MSB),
    .intr_alloc_flags = ESP_INTR_FLAG_LEVEL1,
    .dma_buf_count = 8,
    .dma_buf_len = 1024,
    .use_apll = false
  };

  i2s_pin_config_t pin_config = {
    .bck_io_num = I2S_SCK,
    .ws_io_num = I2S_WS,
    .data_out_num = I2S_PIN_NO_CHANGE,
    .data_in_num = I2S_SD
  };

  i2s_driver_install(I2S_PORT, &i2s_config, 0, NULL);
  i2s_set_pin(I2S_PORT, &pin_config);
}

void recordAudio() {
  Serial.println("🎙️ Recording started... Speak now (5 seconds)!");
  size_t bytesRead = 0;
  size_t totalBytesRead = 0;
  
  // Clean buffer
  memset(audioBuffer, 0, AUDIO_BUFFER_SIZE);

  while (totalBytesRead < AUDIO_BUFFER_SIZE) {
    size_t chunk = AUDIO_BUFFER_SIZE - totalBytesRead;
    if (chunk > 1024) chunk = 1024;

    i2s_read(I2S_PORT, (void*)(audioBuffer + totalBytesRead), chunk, &bytesRead, portMAX_DELAY);
    if (bytesRead > 0) {
      totalBytesRead += bytesRead;
    }
  }
  Serial.println("🔴 Recording stopped. Preparing to upload...");
}

// -------------------------------------------------------------
// 🌐 API HTTP REQUEST HANDLERS
// -------------------------------------------------------------
void sendTelemetry() {
  HTTPClient http;
  String url = "http://" + serverIP + ":3000/api/devices/data";
  
  http.begin(url);
  http.addHeader("Authorization", "Bearer " + apiKey);
  http.addHeader("Content-Type", "application/json");

  // Construct JSON payload
  String json = "{"
    "\"rssi\":" + String(WiFi.RSSI()) + ","
    "\"battery\":94,"
    "\"cpuUsage\":15,"
    "\"ramUsage\":42,"
    "\"ipAddress\":\"" + WiFi.localIP().toString() + "\","
    "\"firmwareVersion\":\"v1.0.0\""
    "}";

  int httpCode = http.POST(json);
  if (httpCode > 0) {
    Serial.printf("📡 Status Telemetry sent. Response: %d\n", httpCode);
  } else {
    Serial.printf("❌ Telemetry failed: %s\n", http.errorToString(httpCode).c_str());
  }
  http.end();
}

void uploadAudioFile() {
  HTTPClient http;
  String url = "http://" + serverIP + ":3000/api/media/upload";
  http.begin(url);
  
  // Set Authorization headers
  http.addHeader("Authorization", "Bearer " + apiKey);
  
  // Setup multipart border boundary key
  String boundary = "----ConnectXESP32BoundaryKey12345";
  http.addHeader("Content-Type", "multipart/form-data; boundary=" + boundary);

  // Generate WAV file header struct
  WAVHeader wavHeader;
  wavHeader.chunkSize = AUDIO_BUFFER_SIZE + 36;
  wavHeader.subchunk2Size = AUDIO_BUFFER_SIZE;

  // Build Multipart Form-Data framing payload
  String headerPart = "--" + boundary + "\r\n";
  headerPart += "Content-Disposition: form-data; name=\"file\"; filename=\"recording.wav\"\r\n";
  headerPart += "Content-Type: audio/wav\r\n\r\n";
  
  String footerPart = "\r\n--" + boundary + "--\r\n";

  // Calculate total payload length
  int totalLength = headerPart.length() + sizeof(WAVHeader) + AUDIO_BUFFER_SIZE + footerPart.length();
  
  // Allocate request buffer
  uint8_t* reqBuffer = (uint8_t*)malloc(totalLength);
  if (reqBuffer == nullptr) {
    Serial.println("Failed to allocate request buffer!");
    return;
  }

  // Copy parts into the request payload buffer
  int offset = 0;
  memcpy(reqBuffer + offset, headerPart.c_str(), headerPart.length());
  offset += headerPart.length();
  
  memcpy(reqBuffer + offset, &wavHeader, sizeof(WAVHeader));
  offset += sizeof(WAVHeader);
  
  memcpy(reqBuffer + offset, audioBuffer, AUDIO_BUFFER_SIZE);
  offset += AUDIO_BUFFER_SIZE;
  
  memcpy(reqBuffer + offset, footerPart.c_str(), footerPart.length());

  // Post the raw binary audio request stream
  Serial.println("📤 Uploading audio file...");
  int httpCode = http.sendRequest("POST", reqBuffer, totalLength);

  if (httpCode > 0) {
    Serial.printf("✅ Audio Upload Status: %d\n", httpCode);
  } else {
    Serial.printf("❌ Audio Upload failed: %s\n", http.errorToString(httpCode).c_str());
  }

  free(reqBuffer);
  http.end();
}
```

---

## 🔍 Part E: Diagnostics & Testing

### 1. Monitoring Serial Output
1. Connect your ESP32 to your computer, open **Arduino IDE**, and open **Tools** -> **Serial Monitor**.
2. Set the Baud rate to **115200**.
3. If everything is wired correctly and the server is reachable, you will see the logs showing successful connections and uploads.

### 2. Checking the Website Console
1. Open your dashboard at **`http://localhost:3000/dashboard`**.
2. Click on the registered device.
3. Your device state should now show **online**.
4. Click on the **Media Library** tab. You will see your newly uploaded `recording.wav` files listed.
5. Click **Play** on any file to hear the audio captured from your ESP32 microphone!
