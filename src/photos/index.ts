import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

/**
 * Photos are copied into the app's document folder and referenced by file name only,
 * because the absolute container path on iOS changes between app updates.
 * On web there is no persistent file system, so the picker's URI is kept as-is.
 */
const FOLDER = 'before-after';
const WEB_PREFIX = 'web:';

function folder(): Directory {
  const dir = new Directory(Paths.document, FOLDER);
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true });
  return dir;
}

export function photoUri(name: string): string {
  if (name.startsWith(WEB_PREFIX)) return name.slice(WEB_PREFIX.length);
  return new File(Paths.document, FOLDER, name).uri;
}

export function deletePhoto(name: string | undefined) {
  if (!name || name.startsWith(WEB_PREFIX)) return;
  try {
    const f = new File(Paths.document, FOLDER, name);
    if (f.exists) f.delete();
  } catch {
    // Already gone.
  }
}

export type PhotoSource = 'camera' | 'library';
export type PickResult = { name: string } | { error: 'denied' } | null;

export async function pickPhoto(source: PhotoSource): Promise<PickResult> {
  if (source === 'camera') {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return { error: 'denied' };
  }
  const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.8, allowsEditing: true, aspect: [3, 4] };
  const result = source === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
  if (result.canceled || !result.assets?.length) return null;
  const asset = result.assets[0];

  if (Platform.OS === 'web') return { name: WEB_PREFIX + asset.uri };

  const name = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  new File(asset.uri).copySync(new File(folder(), name));
  return { name };
}
