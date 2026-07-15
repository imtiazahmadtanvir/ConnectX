/*
 * ConnectX ESP32 Super Mini - I2S Audio Recording and Transmission Sketch
 *
 * Hardware Requirements:
 * - ESP32 Super Mini (C3/S3 or Standard ESP32)
 * - INMP441 Digital I2S Microphone
 *
 * Pin Connections:
 *   INMP441 VDD  ->  ESP32 3.3V
 *   INMP441 GND  ->  ESP32 GND
 *   INMP441 L/R  ->  ESP32 GND (Selects Left Channel)
 *   INMP441 WS   ->  ESP32 GPIO 5  (Word Select / LRCLK)
 *   INMP441 SCK  ->  ESP32 GPIO 6  (Serial Clock / BCLK)
 *   INMP441 SD   ->  ESP32 GPIO 7  (Serial Data / DIN)
 */

#include <HTTPClient.h>
#include <WiFi.h>
#include <driver/i2s.h>

// Wi-Fi Access Parameters
const char *ssid = "YOUR_WIFI_SSID";
const char *password = "YOUR_WIFI_PASSWORD";

// ConnectX Server Configurations
const char *upload_url = "http://connectx.io/api/media/upload";
const char *auth_token =
    "YOUR_DEVICE_API_KEY"; // Provisioned via ConnectX Dashboard

// Audio Record parameters
#define I2S_WS 5
#define I2S_SD 7
#define I2S_SCK 6
#define I2S_PORT I2S_NUM_0
#define SAMPLE_RATE 16000
#define RECORD_TIME_SECONDS 5
#define WAV_HEADER_SIZE 44

// Buffer allocation (16-bit mono, 16kHz)
const int buffer_size =
    SAMPLE_RATE * RECORD_TIME_SECONDS * 2; // 2 bytes per sample
uint8_t *audio_buffer = nullptr;

void setup() {
  Serial.begin(115200);
  delay(1000);
  Serial.println("\n[ConnectX] Starting ESP32 Audio Controller...");

  // Allocate PSRAM/RAM for audio record buffer
  audio_buffer = (uint8_t *)malloc(WAV_HEADER_SIZE + buffer_size);
  if (audio_buffer == nullptr) {
    Serial.println("[ERROR] Failed to allocate memory for audio buffer!");
    while (true)
      delay(1000);
  }

  // Connect to Wi-Fi Network
  connectWiFi();

  // Install and start I2S driver
  installI2S();
}

void loop() {
  Serial.println("\n--- Press 'r' in Serial Monitor to Record Audio ---");
  while (true) {
    if (Serial.available()) {
      char c = Serial.read();
      if (c == 'r' || c == 'R') {
        break;
      }
    }
    delay(100);
  }

  recordAudio();
  uploadAudio();
}

void connectWiFi() {
  Serial.print("[WiFi] Connecting to: ");
  Serial.println(ssid);
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\n[WiFi] Connected successfully!");
  Serial.print("[WiFi] IP Address: ");
  Serial.println(WiFi.localIP());
}

void installI2S() {
  Serial.println("[I2S] Configuring microphone driver...");

  i2s_config_t i2s_config = {.mode =
                                 (i2s_mode_t)(I2S_MODE_MASTER | I2S_MODE_RX),
                             .sample_rate = SAMPLE_RATE,
                             .bits_per_sample = I2S_BITS_PER_SAMPLE_16BIT,
                             .channel_format = I2S_CHANNEL_FMT_ONLY_LEFT,
                             .communication_format = I2S_COMM_FORMAT_STAND_I2S,
                             .intr_alloc_flags = ESP_INTR_FLAG_LEVEL1,
                             .dma_buf_count = 8,
                             .dma_buf_len = 1024,
                             .use_apll = false,
                             .tx_desc_auto_clear = false,
                             .fixed_mclk = 0};

  i2s_pin_config_t pin_config = {.bck_io_num = I2S_SCK,
                                 .ws_io_num = I2S_WS,
                                 .data_out_num = I2S_PIN_NO_CHANGE,
                                 .data_in_num = I2S_SD};

  i2s_driver_install(I2S_PORT, &i2s_config, 0, NULL);
  i2s_set_pin(I2S_PORT, &pin_config);
  i2s_start(I2S_PORT);
  Serial.println("[I2S] Driver successfully loaded.");
}

void recordAudio() {
  Serial.println("[Record] Clearing I2S DMA buffers...");
  // Let DMA buffer fill up with fresh readings
  delay(500);

  Serial.printf("[Record] Capturing %d seconds of audio...\n",
                RECORD_TIME_SECONDS);

  // Write WAV File Header
  writeWavHeader(audio_buffer, buffer_size, SAMPLE_RATE);

  size_t bytes_read = 0;
  int write_index = WAV_HEADER_SIZE;
  int chunk_size = 1024;
  uint8_t temp_buffer[1024];

  unsigned long start_time = millis();

  while (write_index < (WAV_HEADER_SIZE + buffer_size)) {
    i2s_read(I2S_PORT, temp_buffer, chunk_size, &bytes_read, portMAX_DELAY);

    // Copy chunk to main buffer
    memcpy(audio_buffer + write_index, temp_buffer, bytes_read);
    write_index += bytes_read;

    // Simple visual feedback
    if (write_index % (SAMPLE_RATE) == 0) {
      Serial.print(">");
    }
  }

  Serial.printf("\n[Record] Audio captured. Total Bytes: %d\n", write_index);
}

void uploadAudio() {
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("[Upload] Upload aborted: Wi-Fi disconnected!");
    connectWiFi();
  }

  Serial.println("[Upload] Connecting to ConnectX gateway server...");
  HTTPClient http;

  // Start HTTP Post connection
  http.begin(upload_url);
  http.addHeader("Authorization", "Bearer " + String(auth_token));

  // Custom boundary parameter for multipart form-data upload
  String boundary = "----ConnectXBoundary7MA4YWxk";
  http.addHeader("Content-Type", "multipart/form-data; boundary=" + boundary);

  // Construct Multipart envelope header
  String start_boundary = "--" + boundary + "\r\n";
  start_boundary += "Content-Disposition: form-data; name=\"file\"; "
                    "filename=\"esp32_record.wav\"\r\n";
  start_boundary += "Content-Type: audio/wav\r\n\r\n";

  String end_boundary = "\r\n--" + boundary + "--\r\n";

  int total_length = start_boundary.length() + WAV_HEADER_SIZE + buffer_size +
                     end_boundary.length();

  Serial.printf("[Upload] Uploading WAV binary packet (%d bytes)...\n",
                total_length);

  // We stream in parts to conserve RAM memory during payload upload
  uint8_t *payload = (uint8_t *)malloc(total_length);
  if (payload == nullptr) {
    Serial.println("[ERROR] Failed to allocate memory for HTTP upload stream!");
    return;
  }

  // Copy parts into a single payload buffer
  int index = 0;
  memcpy(payload + index, start_boundary.c_str(), start_boundary.length());
  index += start_boundary.length();

  memcpy(payload + index, audio_buffer, WAV_HEADER_SIZE + buffer_size);
  index += WAV_HEADER_SIZE + buffer_size;

  memcpy(payload + index, end_boundary.c_str(), end_boundary.length());

  // Send Post request
  int http_code = http.POST(payload, total_length);

  if (http_code > 0) {
    Serial.printf("[Upload] Server Response Code: %d\n", http_code);
    String response = http.getString();
    Serial.println("[Upload] Server Response payload: " + response);
  } else {
    Serial.printf("[Upload] POST Failed. Error: %s\n",
                  http.errorToString(http_code).c_str());
  }

  // Release payload allocation
  free(payload);
  http.end();
}

void writeWavHeader(uint8_t *header, int data_len, int sample_rate) {
  int total_len = data_len + WAV_HEADER_SIZE;
  int byte_rate = sample_rate * 2; // 16-bit mono -> 2 bytes per sample

  header[0] = 'R';
  header[1] = 'I';
  header[2] = 'F';
  header[3] = 'F';
  header[4] = (total_len - 8) & 0xff;
  header[5] = ((total_len - 8) >> 8) & 0xff;
  header[6] = ((total_len - 8) >> 16) & 0xff;
  header[7] = ((total_len - 8) >> 24) & 0xff;
  header[8] = 'W';
  header[9] = 'A';
  header[10] = 'V';
  header[11] = 'E';
  header[12] = 'f';
  header[13] = 'm';
  header[14] = 't';
  header[15] = ' ';
  header[16] = 16; // Subchunk1Size (16 for PCM)
  header[17] = 0;
  header[18] = 0;
  header[19] = 0;
  header[20] = 1; // AudioFormat (1 for PCM)
  header[21] = 0;
  header[22] = 1; // NumChannels (1 mono)
  header[23] = 0;
  header[24] = sample_rate & 0xff;
  header[25] = (sample_rate >> 8) & 0xff;
  header[26] = (sample_rate >> 16) & 0xff;
  header[27] = (sample_rate >> 24) & 0xff;
  header[28] = byte_rate & 0xff;
  header[29] = (byte_rate >> 8) & 0xff;
  header[30] = (byte_rate >> 16) & 0xff;
  header[31] = (byte_rate >> 24) & 0xff;
  header[32] = 2; // BlockAlign (NumChannels * BitsPerSample/8 = 1 * 2 = 2)
  header[33] = 0;
  header[34] = 16; // BitsPerSample (16 bits)
  header[35] = 0;
  header[36] = 'd';
  header[37] = 'a';
  header[38] = 't';
  header[39] = 'a';
  header[40] = data_len & 0xff;
  header[41] = (data_len >> 8) & 0xff;
  header[42] = (data_len >> 16) & 0xff;
  header[43] = (data_len >> 24) & 0xff;
}
