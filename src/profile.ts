export interface GyroSettings {
  readonly sensitivity: number;
  readonly deadzoneDegPerSec: number;
  readonly invertVertical: boolean;
}

export interface RaidersDesktopProfile {
  readonly backend: "vulkan" | "opengl";
  readonly docked: boolean;
  readonly scale: 1 | 2;
  readonly ldnEnabled: boolean;
  readonly gyro: GyroSettings;
}

export const DEFAULT_RAIDERS_PROFILE: RaidersDesktopProfile = {
  backend: "vulkan",
  docked: true,
  scale: 2,
  ldnEnabled: true,
  gyro: {
    sensitivity: 1.0,
    deadzoneDegPerSec: 0.35,
    invertVertical: false,
  },
};
