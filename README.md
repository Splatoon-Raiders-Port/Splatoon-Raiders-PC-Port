# Splatoon-Raiders-PC-Port — TypeScript Gyro & LDN Configuration Kit

**Splatoon-Raiders-PC-Port** provides configuration templates and a **TypeScript** utility for tuning docked resolution, gyro motion drift compensation, and local wireless **LDN** sessions in modern emulators (tested with **Citron v0.12.25** / Eden profiles). Zero ROMs, firmware, or console keys are hosted.
<img width="646" height="318" alt="images1" src="https://github.com/user-attachments/assets/0de38f9d-770d-43fb-b4b1-d5cfdeb0c996" />

## Gyro Motion Calibration and LDN Lobby Configuration

Tune DualSense, Switch Pro, or mouse-mapped gyro axes cleanly alongside local LAN/LDN multiplayer rooms.

- **Deadzone & Drift Trim**: Zeroes resting angular velocity drift before entering matches.
- **LDN Mesh Presets**: Organizes local room passphrases and discovery ports cleanly.
- **Docked Scaling Profiles**: Recommended Vulkan `1x / 2x` settings for steady 60 FPS frame pacing.

<img width="1920" height="1080" alt="images2" src="https://github.com/user-attachments/assets/61ca881e-4cc5-46d1-8b5b-7cf768614982" />
<img width="1920" height="1080" alt="images3" src="https://github.com/user-attachments/assets/19aeda3f-e17f-4450-a89b-c757f959271c" />
<img width="1920" height="1080" alt="images4" src="https://github.com/user-attachments/assets/dfc482ec-327d-42a3-9313-04165400cf1e" />

## TypeScript Profile Builder and Compiler Setup

Compile `files/src/` with TypeScript 5.7+ to emit validated controller and docked JSON profiles.

<img width="596" height="335" alt="images5" src="https://github.com/user-attachments/assets/90de0893-12d4-42da-a855-6295a3dfb21a" />

### Quick Start

```bash
npm install
npm run typecheck
```
<img width="739" height="415" alt="images6" src="https://github.com/user-attachments/assets/42112837-87d3-4f95-93e5-b639fd250b50" />
