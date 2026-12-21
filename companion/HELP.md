# AETA Audio Codecs Module for Companion

This module allows control of AETA Audio Codecs through Companion.

Utilities folder contains reference files for developers as well as a dial pad companion page template for phones/codecs numbers input.

## Configuration

- **IP Address** - The IP address of your AETA codec
- **Port** - The TCP port for AARC protocol (default: 6000)
- **Password** - AARC password if configured on the codec (leave blank if none)
- **Enable Status Polling** - Enable/disable automatic status updates
- **Polling Interval** - How often to poll for status updates (in milliseconds)
- **Enable VU Meter** - Enable/disable real-time VU meter monitoring via UDP
- **VU Meter Interval** - How often the codec broadcasts VU meter updates (in milliseconds, min 150ms)
- **Companion IP (for UDP VU)** - IP address of the Companion host computer
- **UDP Port** - UDP port to listen for `$BAR` level packets (default: 30000)

## Available Actions

### Call Control

- **Dial Number** - Make a call to a specified number or SIP URI (supports Companion variables)  
  _Applicable units: all units_
- **Answer Call** - Accept an incoming call on the active codec  
  _Applicable units: all units_
- **Hang Up** - End the current call  
  _Applicable units: all units_
- **Keypad** - Concatenate digits into the `keyPadInput` variable for dialpad buttons  
  _Applicable units: all units_

### Audio Settings

- **Set Mic / Line Channel Switch** - Enable, disable, or toggle mic/line input channels (Mute/Unmute)  
  _Applicable units: S+, SxS_
- **Set Input Gain Step** - Select mic/line input preamp gain (0 dB, 16 dB, 32 dB, 48 dB)  
  _Applicable units: S+, SxS_
- **Set Phantom Power** - Configure mic powering (Off, +48V, +12V, T12)  
  _Applicable units: S+, SxS_
- **Set Input Limiter** - Enable/disable input limiter  
  _Applicable units: S+, SxS_
- **Set Mic / Line High Pass Filter** - Enable/disable HP filter on input channels  
  _Applicable units: S+, SxS_
- **Set Mic / Line Input Routing** - Route mic channel (Center, Left, Right)  
  _Applicable units: S+, SxS_
- **Set Maximum Input Level** - Adjust maximum analogue input level (0 to 22 dBu)  
  _Applicable units: all units_
- **Set Maximum Output Level** - Adjust maximum analogue output level (0 to 22 dBu)  
  _Applicable units: all units_
- **Set Coding Algorithm** - Select the audio algorithm (Opus, G722, G711, AAC, Linear, etc.)  
  _Applicable units: all units_
- **Set Coding Bit Rate** - Set the audio bit rate in kbps (16 to 384 kbps)  
  _Applicable units: all units_
- **Set Audio Interface Format** - Select analogue or AES/EBU format  
  _Applicable units: HS3, S3, S4, S5, Scoop5 S, Scoop5 S-IP_
- **Set AES Sync Mode** - Set AES synchronization (genlock/master)  
  _Applicable units: S4, S5, Scoop5 S, Scoop5 S-IP_
- **Set AES Nominal Sampling Rate** - Set AES interface sampling rate (32k, 48k, 96k)  
  _Applicable units: S4, S5, Scoop5 S, Scoop5 S-IP_
- **Set Input Impedance** - Set analogue input impedance (600 Ohm / High Z)  
  _Applicable units: S4, S5, Scoop5 S_
- **Set Channel Panning Mode** - Set stereo panning (Full L/R or Half L/R)  
  _Applicable units: S+, SxS_
- **Set Output Signal Selection** - Route output signal (Send, Receive, Mix)  
  _Applicable units: S+, SxS_
- **Set Input Attenuation Pad** - Enable/disable input pad  
  _Applicable units: S+, SxS_
- **Set Headphone Coordination Channel Routing** - Configure headphone routing  
  _Applicable units: S+, SxS_

### Network Settings

- **Set Network Type** - Change active transmission interface (ISDN, IP, Mobile IP, etc.)  
  _Applicable units: all units_
- **Set IP Quality** - Adjust IP streaming quality/jitter profile (0 to 5)  
  _Applicable units: S4, S5, S+, SxS_
- **Set Packet Replication** - Configure packet redundancy for IP streams  
  _Applicable units: S+, S5, SxS_
- **Set DHCP Mode** - Switch between DHCP and static IP  
  _Applicable units: S4, S5, S+, SxS_
- **Set IP Address** - Set static IP address  
  _Applicable units: S4, S5, S+, SxS_
- **Set DNS Address** - Set DNS server  
  _Applicable units: S4, S5, S+, SxS_
- **Set Gateway** - Set default gateway  
  _Applicable units: S4, S5, S+, SxS_
- **Set Subnet Mask** - Set subnet mask  
  _Applicable units: S4, S5, S+, SxS_

### System Settings

- **Set 5A System** - Enable/disable 5A system  
  _Applicable units: all units_
- **Refresh Data** - Manual refresh of codec status  
  _Applicable units: all units_
- **Reset Device** - Reboot the device (sends ATZ)  
  _Applicable units: all units_
- **Send Custom AT# Command** - Send a custom AT# command  
  _Applicable units: all units_

### Relay / GPIO Settings

- **Set Relay Transmission** - Enable/disable relay transmission over audio link  
  _Applicable units: all units_
- **Set GPI State** - Force state of General Purpose Input (GPI)  
  _Applicable units: S+, S4, S5, SxS_
- **Set GPO State** - Force state of General Purpose Output (GPO)  
  _Applicable units: S+, S4, S5, SxS_

## Available Feedbacks

### Status Indicators

- **Codec Connected** - Changes color when codec TCP session is established
- **Ringing** - Changes color when receiving an incoming call
- **Calling** - Changes color during an outgoing call attempt
- **Call Established** - Changes color when a call is connected
- **Call Released** - Changes color when a call is disconnected
- **Mic Channel Active** - Changes button color when specified mic channel is unmuted/active

### Technical Monitoring

- **VU Meter** - Real-time visual feedback for Tx/Rx audio levels (Left & Right)

## Variables

### Connection & Call Status

- `$(aetaaudio-codecs:connectionStatus)` - Connected / Disconnected / Error
- `$(aetaaudio-codecs:codecModel)` - Detected codec model
- `$(aetaaudio-codecs:ringing)` - Incoming call ringing (true/false)
- `$(aetaaudio-codecs:calling)` - Outgoing call in progress (true/false)
- `$(aetaaudio-codecs:established)` - Call established (true/false)
- `$(aetaaudio-codecs:released)` - Call released (true/false)
- `$(aetaaudio-codecs:lastConnectedNumber)` - Dialled / received phone number or SIP URI
- `$(aetaaudio-codecs:keyPadInput)` - Accumulated dial pad input string

### Audio Levels (UDP `$BAR`)

- `$(aetaaudio-codecs:audioLevelTxLeft)` - Transmit Left level (dBFS)
- `$(aetaaudio-codecs:audioLevelTxRight)` - Transmit Right level (dBFS)
- `$(aetaaudio-codecs:audioLevelRxLeft)` - Receive Left level (dBFS)
- `$(aetaaudio-codecs:audioLevelRxRight)` - Receive Right level (dBFS)

### Audio & Codec Configuration

- `$(aetaaudio-codecs:codingAlgorithm)` - Active coding algorithm
- `$(aetaaudio-codecs:codingBitRate)` - Coding bitrate (kbps)
- `$(aetaaudio-codecs:micChannel1)` / `micChannel2` / `micChannel3` - Mic on/off state
- `$(aetaaudio-codecs:inputGainStep1)` / `inputGainStep2` / `inputGainStep3` - Preamp gain step
- `$(aetaaudio-codecs:phantomPower1)` / `phantomPower2` / `phantomPower3` - Phantom power status
- `$(aetaaudio-codecs:limiter1)` / `limiter2` / `limiter3` - Limiter status
- `$(aetaaudio-codecs:networkType)` - Active transmission interface (IP, Mobile IP, ISDN, etc.)
- `$(aetaaudio-codecs:ipQuality)` - Live IP Quality setting

## Supported Models

- HIFISCOOP 3 5AS (HS3)
- SCOOP 3 5AS (S3)
- SCOOP 4+ (S4)
- SCOOPY+ (S+)
- SCOOP 5 / SCOOP 5 IP (S5)
- Scoop5 S / Scoop5 S-IP / Scoopy+ S (SxS)

## Version History

### Version 2.2.2-beta

- Fixed the `setCodingBitRate` upgrade script, which left existing actions on the old bit rate indices under Companion API 2.x
- Authentication: the password is re-sent at most once per connection; a wrong or missing password now sets an Authentication Failure status instead of retrying forever
- Added `auto1` / `auto2` variables: automatic answering mode for codec 1 / 2 (`AT#AUTOi`, HS3 / S3 only)
- **Breaking change:** removed the `configNumber`, `audioStatus` and `jitterBuffer` variables. Per the AARC protocol, `CFG` is an obsolete fixed answer (always `0`), and `AUD` / `JIT` are not part of the protocol, so these variables never held useful values. Update any buttons that reference them.

### Version 2.2.1-beta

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

### Version 2.2.0-beta

- Upgraded to Bitfocus Companion API 2.1 (Companion 5.0+)
- Added layered button presets with real-time audio level gauges for stereo and mono Tx/Rx monitoring
- Implemented preset alternatives providing both rich layered gauges and simple fallback styles
