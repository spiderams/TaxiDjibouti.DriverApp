import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { clearTokens, getStoredUser } from '../../lib/auth';
import { getHomeRouteForRole, getPrimaryRole } from '../../lib/roleNavigation';
import type { Role } from '../../lib/types';
import { colors } from '../../theme/colors';
type IconName = keyof typeof MaterialIcons.glyphMap;

type RoleCard = Readonly<{
  role: Role;
  title: string;
  description: string;
  icon: IconName;
}>;

const ROLE_CARDS: RoleCard[] = [
  {
    role: 'Client',
    title: 'Espace client',
    description: 'Demander un taxi, suivre la course et consulter vos trajets.',
    icon: 'hail',
  },
  {
    role: 'Driver',
    title: 'Espace chauffeur',
    description: 'Gérer la disponibilité, recevoir les offres et terminer les courses.',
    icon: 'local-taxi',
  },
  {
    role: 'Admin',
    title: 'Espace admin',
    description: 'Suivre les utilisateurs, chauffeurs, courses et statistiques.',
    icon: 'admin-panel-settings',
  },
];

/** Accueil multi-rôles : redirige ou laisse choisir un espace autorisé. */
export function RoleHomeScreen() {
  async function openDefaultSpace() {
    const user = await getStoredUser();
    router.replace(getHomeRouteForRole(getPrimaryRole(user?.roles)));
  }

  async function openRole(role: Role) {
    const user = await getStoredUser();
    const allowed = user?.roles.includes(role) ?? role === 'Driver';
    if (!allowed) return;
    router.push(getHomeRouteForRole(role));
  }

  async function logout() {
    await clearTokens();
    router.replace('/login');
  }

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        <View className="mb-6 flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            <MaterialIcons name="local-taxi" size={28} color={colors.primary} />
            <Text className="text-[22px] font-bold text-primary">DjiboutiRide</Text>
          </View>
          <Pressable onPress={logout} className="rounded-full bg-surface-container px-4 py-2">
            <Text className="font-bold text-on-surface-variant">Sortir</Text>
          </Pressable>
        </View>

        <Text className="text-[28px] font-bold text-on-surface">Choisissez votre espace</Text>
        <Text className="mt-2 text-base leading-6 text-on-surface-variant">
          Une seule app mobile pour les clients, les chauffeurs et l'administration.
        </Text>

        <Pressable onPress={openDefaultSpace} className="mt-6 rounded-3xl bg-primary p-5">
          <Text className="text-lg font-bold text-on-primary">Continuer avec mon rôle principal</Text>
          <Text className="mt-1 text-sm text-on-primary">Redirection automatique selon le compte connecté.</Text>
        </Pressable>

        <View className="mt-6 gap-4">
          {ROLE_CARDS.map((card) => (
            <Pressable
              key={card.role}
              onPress={() => openRole(card.role)}
              className="flex-row items-center gap-4 rounded-3xl border border-outline-variant bg-white p-5"
            >
              <View className="h-14 w-14 items-center justify-center rounded-2xl bg-primary-container">
                <MaterialIcons name={card.icon} size={28} color={colors.onPrimaryContainer} />
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-on-surface">{card.title}</Text>
                <Text className="mt-1 text-sm leading-5 text-on-surface-variant">{card.description}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color={colors.onSurfaceVariant} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}