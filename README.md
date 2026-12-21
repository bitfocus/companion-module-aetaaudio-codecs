# AETA Audio Codecs Companion Module

This module allows you to control AETA Audio Codecs via Bitfocus Companion.

Utilities folder contains reference files for developers as well as a dial pad companion page template for phones/codecs numbers input.

## Features

- Full call control (dial, answer, hang up, redial)
- Mic / Line input switches (Mute/Unmute toggle for Scoopy units)
- Audio configuration (gain steps, phantom power, limiter, HPF filter, routing, max input/output levels, coding algorithm, bit rate in kbps, interface format)
- Network configuration (transmission interface type, IP quality, packet replication, DHCP/static, IP, DNS, gateway, mask)
- Asynchronous command queue with `OK`/`ERROR` acknowledgment synchronization and safety timeouts
- Real-time UDP VU Metering with layered gauge presets
- Feedbacks for connection, call states, mic active, and audio levels
- Variable support for dynamic actions and status monitoring
- Comprehensive AARC protocol error decoding

## Configuration

- **IP Address**: IP of your AETA codec
- **Port**: TCP port for AARC protocol (default: 6000)
- **Password**: AARC password if set (leave blank if none)
- **Enable Status Polling**: Enable/disable automatic status updates
- **Polling Interval**: How often to poll for status updates (ms)
- **Enable VU Meter**: Enable/disable real-time VU meter monitoring via UDP
- **VU Meter Interval**: How often the codec broadcasts VU meter updates (ms, min 150ms)
- **Companion IP (for UDP VU)**: IP address of the Companion host computer
- **UDP Port**: UDP port to listen for `$BAR` level packets (default: 30000)

## Actions

### Call Control

- **Dial Number** (manual entry or variable)
- **Answer Call** (accept incoming call on Codec 1 or 2)
- **Hang Up** (terminate call on Codec 1 or 2)
- **Keypad** (concatenate digits into keyPadInput variable)

### Audio Settings

- **Set Mic / Line Channel Switch** (On, Off, Toggle)
- **Set Input Gain Step** (0 dB, 16 dB, 32 dB, 48 dB)
- **Set Phantom Power** (Off, +48V, +12V, T12)
- **Set Input Limiter** (On, Off)
- **Set Mic / Line High Pass Filter** (On, Off)
- **Set Mic / Line Input Routing** (Center, Left, Right)
- **Set Maximum Input Level** (0 to 22 dBu)
- **Set Maximum Output Level** (0 to 22 dBu)
- **Set Coding Algorithm** (Opus, G722, G711, AAC, Linear, etc.)
- **Set Coding Bit Rate** (16 to 384 kbps)
- **Set Audio Interface Format** (Analogue, AES/EBU)
- **Set AES Sync Mode** (Genlock, Master)
- **Set AES Nominal Sampling Rate** (32k, 48k, 96k)
- **Set Input Impedance** (600 Ohm, High Z)
- **Set Channel Panning Mode** (Full L/R, Half L/R)
- **Set Output Signal Selection** (Send, Receive, Mix)
- **Set Input Attenuation Pad** (No Pad, Pad Active)
- **Set Headphone Coordination Channel Routing** (Program, Coordination, Split)

### Network Settings

- **Set Network Type** (ISDN, IP, Mobile IP, etc.)
- **Set IP Quality** (0 to 5)
- **Set Packet Replication** (Off, On, On Interleaved)
- **Set DHCP Mode** (DHCP, Static)
- **Set IP Address**
- **Set DNS Address**
- **Set Gateway**
- **Set Subnet Mask**

### System Settings

- **Set 5A System** (On, Off)
- **Refresh Data** (manual query)
- **Reset Device** (reboot via ATZ)
- **Send Custom AT# Command**

### Relay / GPIO Settings

- **Set Relay Transmission**
- **Set GPI State**
- **Set GPO State**

## Feedbacks

- **Codec Connected**
- **Ringing**
- **Calling**
- **Call Established**
- **Call Released**
- **Mic Channel Active**
- **Audio Levels (VU Meter)**

## Variables

- **Connection & Call**: `connectionStatus`, `codecModel`, `ringing`, `calling`, `established`, `released`, `lastConnectedNumber`, `keyPadInput`, `lastError`
- **Audio Levels**: `audioLevelTxLeft`, `audioLevelTxRight`, `audioLevelRxLeft`, `audioLevelRxRight`
- **Audio Config**: `codingAlgorithm`, `codingBitRate`, `micChannel1..3`, `inputGainStep1..3`, `phantomPower1..3`, `limiter1..3`, `hpf1..3`, `routing1..3`
- **Network**: `networkType`, `ipQuality`, `ipAddress`, `gateway`, `dns`, `dhcp`

## Supported Models

- HIFISCOOP 3 5AS (HS3)
- SCOOP 3 5AS (S3)
- SCOOP 4+ (S4)
- SCOOPY+ (S+)
- SCOOP 5 / SCOOP 5 IP (S5)
- Scoop5 S / Scoop5 S-IP / Scoopy+ S (SxS)

## Version History

### 2.2.2-beta

- Fixed the `setCodingBitRate` upgrade script, which left existing actions on the old bit rate indices under Companion API 2.x
- Authentication: the password is re-sent at most once per connection; a wrong or missing password now sets an Authentication Failure status instead of retrying forever
- Added `auto1` / `auto2` variables: automatic answering mode for codec 1 / 2 (`AT#AUTOi`, HS3 / S3 only)
- **Breaking change:** removed the `configNumber`, `audioStatus` and `jitterBuffer` variables. Per the AARC protocol, `CFG` is an obsolete fixed answer (always `0`), and `AUD` / `JIT` are not part of the protocol, so these variables never held useful values. Update any buttons that reference them.

### 2.2.1-beta

- Implemented Promise-based asynchronous command queue with `OK`/`ERROR` acknowledgment synchronization and 1500ms safety timeout
- Added `Answer Call` action (`ATA1` / `ATA2`)
- Added `Set Mic / Line Channel Switch` (`AT#CHS1..3`) with on/off/toggle support and `Mic Channel Active` feedback
- Added High-Pass Filter (`AT#HPF`) and Mic Routing (`AT#CHR`) actions and variables
- Fixed `setCodingBitRate` to send integer kbps values (`AT#CHD1=<kbps>`) with automated upgrade script migration
- Fixed SIP URI regex to preserve full caller/called IDs
- **Breaking change:** removed the `Load Preset Configuration` (`loadPreset`) and `Monitor Audio Levels` (`monitorAudio`) actions. `loadPreset` was broken and `monitorAudio` sent `AT#VU`, which the codecs do not support. Buttons that use them now show an unknown action and should be deleted. For audio levels, turn on **Enable VU Meter** in the connection settings (UDP `$BAR` levels).
- **Breaking change:** removed the `outputLoad` and `smsMessage` variables, which were never filled in. Update any buttons that reference them.
- Updated `dial_and_hangup` preset to default to `$(aetaaudio-codecs:keyPadInput)`
- Aligned error code interpretation with official AARC §5.4 protocol table

### 2.2.0-beta

- Upgraded to Bitfocus Companion API 2.1 (Companion 5.0+)
- Added layered button presets with real-time audio level gauges for stereo and mono Tx/Rx monitoring
- Implemented preset alternatives providing both rich layered gauges and simple fallback styles
