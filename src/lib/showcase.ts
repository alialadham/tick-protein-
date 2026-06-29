// Manifests for the animated product showcase on /shop.
// All paths are local files under public/images (no external assets).

const ANGLE_DIR = "/images/tick_product_angles";

// Front → ±45° only. The 60°/75° "simulated" frames are crude horizontal
// squishes of the front (see the pack README), so they're intentionally
// excluded to keep the rotation convincing. Ordered left→right for a smooth turn.
const ANGLE_NAMES = [
  "08_front_left_45",
  "07_front_left_30",
  "06_front_left_15",
  "00_front",
  "01_front_right_15",
  "02_front_right_30",
  "03_front_right_45",
];

export const ANGLE_FRAMES = ANGLE_NAMES.map((n) => `${ANGLE_DIR}/${n}/${n}.png`);
/** Index of the straight-on frame (used as the static/reduced-motion pose). */
export const ANGLE_FRONT_INDEX = ANGLE_NAMES.indexOf("00_front");
/** The angle pack was generated from this product's front photo. */
export const ANGLE_PRODUCT_SLUG = "shake-strawberry-chia";

const MASCOT_DIR = "/images/tick_mascot_phone_frames_cropped";
const MASCOT_NAMES = [
  "frame_01_hands_over_head",
  "frame_02_phone_appears",
  "frame_03_phone_up",
  "frame_04_phone_near_body",
  "frame_05_showing_phone",
  "frame_06_phone_to_customer",
];

export const MASCOT_FRAMES = MASCOT_NAMES.map((n) => `${MASCOT_DIR}/${n}/${n}.png`);
/** Frame shown statically / for reduced motion (mascot proudly showing the phone). */
export const MASCOT_REST_INDEX = MASCOT_NAMES.indexOf("frame_05_showing_phone");
