import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import Purchases, { type CustomerInfo, type PurchasesPackage } from 'react-native-purchases';

import { useAppStore } from '@/store/useAppStore';

/** RevenueCat entitlement that unlocks everything Premium. Create it with this exact id in the dashboard. */
export const ENTITLEMENT_ID = 'premium';

const apiKey = Platform.select({
  ios: process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY,
  android: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY,
  default: undefined,
});

/** False in dev/web builds without a RevenueCat key; the Profile developer switch then controls Premium. */
export const purchasesEnabled = !!apiKey;

let configured = false;

const applyCustomerInfo = (info: CustomerInfo) => {
  useAppStore.getState().setPremium(!!info.entitlements.active[ENTITLEMENT_ID]);
};

export async function initPurchases(): Promise<void> {
  if (!purchasesEnabled || configured) return;
  Purchases.configure({ apiKey: apiKey! });
  configured = true;
  Purchases.addCustomerInfoUpdateListener(applyCustomerInfo);
  try {
    applyCustomerInfo(await Purchases.getCustomerInfo());
  } catch {
    // Offline: keep the last known premium flag from storage.
  }
}

export interface Plan {
  kind: 'yearly' | 'monthly';
  price: string;
  /** e.g. 7 for a 7-day free trial */
  trialDays: number | null;
  pkg: PurchasesPackage;
}

function trialDays(pkg: PurchasesPackage): number | null {
  const intro = pkg.product.introPrice;
  if (!intro || intro.price !== 0) return null;
  const n = intro.periodNumberOfUnits * intro.cycles;
  switch (intro.periodUnit) {
    case 'DAY':
      return n;
    case 'WEEK':
      return n * 7;
    case 'MONTH':
      return n * 30;
    default:
      return null;
  }
}

export async function loadPlans(): Promise<Plan[]> {
  if (!purchasesEnabled) return [];
  const offerings = await Purchases.getOfferings();
  const current = offerings.current;
  if (!current) return [];
  const plans: Plan[] = [];
  if (current.annual) plans.push({ kind: 'yearly', price: current.annual.product.priceString, trialDays: trialDays(current.annual), pkg: current.annual });
  if (current.monthly) plans.push({ kind: 'monthly', price: current.monthly.product.priceString, trialDays: trialDays(current.monthly), pkg: current.monthly });
  return plans;
}

export type PurchaseOutcome = 'success' | 'cancelled' | 'error';

export async function buy(plan: Plan): Promise<PurchaseOutcome> {
  try {
    const { customerInfo } = await Purchases.purchasePackage(plan.pkg);
    applyCustomerInfo(customerInfo);
    return customerInfo.entitlements.active[ENTITLEMENT_ID] ? 'success' : 'error';
  } catch (e) {
    return (e as { userCancelled?: boolean | null }).userCancelled ? 'cancelled' : 'error';
  }
}

export async function restore(): Promise<boolean> {
  if (!purchasesEnabled) return false;
  const info = await Purchases.restorePurchases();
  applyCustomerInfo(info);
  return !!info.entitlements.active[ENTITLEMENT_ID];
}

export function usePlans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>(purchasesEnabled ? 'loading' : 'unavailable');

  useEffect(() => {
    if (!purchasesEnabled) return;
    let alive = true;
    loadPlans()
      .then((p) => {
        if (!alive) return;
        setPlans(p);
        setStatus(p.length ? 'ready' : 'unavailable');
      })
      .catch(() => alive && setStatus('unavailable'));
    return () => {
      alive = false;
    };
  }, []);

  return { plans, status };
}
