import { BackButton, Body, Illustration, Screen, Title } from '@/components/ui';
import { t } from '@/i18n';
import { common } from '@/illustrations/generated';

export default function Household() {
  return (
    <Screen edges={['top', 'bottom']}>
      <BackButton />
      <Illustration xml={common.house} aspectRatio={640 / 400} style={{ marginTop: 16 }} />
      <Title style={{ marginTop: 16 }}>{t('household.title')}</Title>
      <Body style={{ marginTop: 8 }}>{t('household.body')}</Body>
    </Screen>
  );
}
