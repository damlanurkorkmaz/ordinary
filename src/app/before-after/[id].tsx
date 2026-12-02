import * as Sharing from 'expo-sharing';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { Alert, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { CompareSlider } from '@/components/CompareSlider';
import { Icon } from '@/components/Icon';
import { BackButton, Body, Button, Card, Eyebrow, Row, Screen, Title } from '@/components/ui';
import { t, taskTitle } from '@/i18n';
import { deletePhoto, photoUri, pickPhoto, type PhotoSource } from '@/photos';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

export default function BeforeAfterScreen() {
  const { id, taskId } = useLocalSearchParams<{ id: string; taskId?: string }>();
  const { beforeAfters, tasks, startBeforeAfter, finishBeforeAfter, removeBeforeAfter } = useAppStore();
  const item = beforeAfters.find((b) => b.id === id);
  const task = tasks.find((tk) => tk.id === (item?.taskId ?? taskId));
  const title = item?.title ?? (task ? taskTitle(task) : t('beforeAfter.free'));
  const cardRef = useRef<ComponentRef<typeof View>>(null);
  const [busy, setBusy] = useState(false);

  const take = async (source: PhotoSource) => {
    setBusy(true);
    try {
      const res = await pickPhoto(source);
      if (!res) return;
      if ('error' in res) {
        Alert.alert(t('beforeAfter.camera'), t('beforeAfter.cameraDenied'), [
          { text: t('common.cancel'), style: 'cancel' },
          { text: t('notifications.openSettings'), onPress: () => Linking.openSettings() },
        ]);
        return;
      }
      if (!item) {
        const newId = startBeforeAfter({ title, taskId: task?.id, before: res.name });
        router.replace({ pathname: '/before-after/[id]', params: { id: newId } });
      } else {
        finishBeforeAfter(item.id, res.name);
      }
    } finally {
      setBusy(false);
    }
  };

  const share = async () => {
    if (!(await Sharing.isAvailableAsync())) return Alert.alert(t('beforeAfter.share'), t('beforeAfter.shareUnavailable'));
    const uri = await captureRef(cardRef, { format: 'jpg', quality: 0.9 });
    await Sharing.shareAsync(uri, { mimeType: 'image/jpeg', dialogTitle: title });
  };

  const remove = () =>
    Alert.alert(t('beforeAfter.remove'), t('beforeAfter.removeConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('beforeAfter.remove'),
        style: 'destructive',
        onPress: () => {
          const removed = removeBeforeAfter(item!.id);
          deletePhoto(removed?.before);
          deletePhoto(removed?.after);
          router.back();
        },
      },
    ]);

  const pickButtons = (
    <Row style={{ gap: 10 }}>
      <Button label={t('beforeAfter.library')} icon="image" variant="secondary" onPress={() => take('library')} disabled={busy} style={{ flex: 1 }} />
      <Button label={t('beforeAfter.camera')} icon="camera" onPress={() => take('camera')} disabled={busy} style={{ flex: 1 }} />
    </Row>
  );

  // Step 1: no photos yet
  if (!item) {
    return (
      <Screen edges={['top', 'bottom']} footer={pickButtons}>
        <BackButton icon="close" />
        <Eyebrow style={{ marginTop: 16 }}>{title.toLocaleUpperCase()}</Eyebrow>
        <Title>{t('beforeAfter.startTitle')}</Title>
        <Body style={{ marginTop: 8 }}>{t('beforeAfter.startBody')}</Body>
        <View style={styles.placeholder}>
          <Icon name="camera" size={40} color={colors.textFaint} strokeWidth={1.5} />
        </View>
      </Screen>
    );
  }

  // Step 2: before taken, waiting for after
  if (!item.after) {
    return (
      <Screen edges={['top', 'bottom']} footer={pickButtons}>
        <Row style={{ justifyContent: 'space-between' }}>
          <BackButton icon="close" />
          <Pressable accessibilityRole="button" accessibilityLabel={t('beforeAfter.remove')} onPress={remove} style={styles.iconBtn}>
            <Icon name="trash" size={18} />
          </Pressable>
        </Row>
        <Eyebrow style={{ marginTop: 16 }}>{title.toLocaleUpperCase()}</Eyebrow>
        <Title>{t('beforeAfter.afterTitle')}</Title>
        <Body style={{ marginTop: 8 }}>{t('beforeAfter.afterBody')}</Body>
        <View style={{ marginTop: 16, borderRadius: 16, overflow: 'hidden' }}>
          <Image source={{ uri: photoUri(item.before) }} style={{ width: '100%', aspectRatio: 3 / 4 }} resizeMode="cover" accessibilityLabel={t('beforeAfter.before')} />
          <Text style={[styles.tag, { left: 10 }]}>{t('beforeAfter.before')}</Text>
        </View>
      </Screen>
    );
  }

  // Step 3: compare and share
  const before = photoUri(item.before);
  const after = photoUri(item.after);
  return (
    <Screen edges={['top', 'bottom']} footer={<Button label={t('beforeAfter.share')} icon="share" onPress={share} />}>
      <Row style={{ justifyContent: 'space-between' }}>
        <BackButton icon="close" />
        <Pressable accessibilityRole="button" accessibilityLabel={t('beforeAfter.remove')} onPress={remove} style={styles.iconBtn}>
          <Icon name="trash" size={18} />
        </Pressable>
      </Row>
      <Title style={{ marginTop: 14, marginBottom: 12 }}>{title}</Title>
      <CompareSlider before={before} after={after} />
      <Text style={[styles.meta, { marginTop: 8, textAlign: 'center' }]}>{t('beforeAfter.drag')}</Text>

      <Text style={[styles.meta, { marginTop: 20, marginBottom: 8 }]}>{t('beforeAfter.shareCard')}</Text>
      <View ref={cardRef} collapsable={false}>
        <Card style={{ padding: 12, borderRadius: radius.xl }}>
          <Row style={{ gap: 8 }}>
            {[
              [before, t('beforeAfter.before')],
              [after, t('beforeAfter.after')],
            ].map(([uri, label], i) => (
              <View key={label} style={{ flex: 1, borderRadius: 10, overflow: 'hidden' }}>
                <Image source={{ uri }} style={{ width: '100%', aspectRatio: 3 / 4 }} resizeMode="cover" />
                <Text style={[styles.tag, { left: 6, top: 6 }, i === 1 && { backgroundColor: colors.ink, color: colors.white }]}>{label}</Text>
              </View>
            ))}
          </Row>
          <Row style={{ justifyContent: 'space-between', marginTop: 10 }}>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {title}
            </Text>
            <Text style={styles.brand}>{t('app.name')}</Text>
          </Row>
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  placeholder: { marginTop: 20, aspectRatio: 3 / 4, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.control, alignItems: 'center', justifyContent: 'center' },
  iconBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  tag: { position: 'absolute', top: 10, fontFamily: fonts.bold, fontSize: 11, letterSpacing: 0.9, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, overflow: 'hidden', backgroundColor: colors.white, color: colors.ink },
  meta: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted },
  cardTitle: { flex: 1, fontFamily: fonts.display, fontSize: 16, color: colors.text },
  brand: { fontFamily: fonts.bold, fontSize: 12, letterSpacing: 1.2, color: colors.textMuted },
});
