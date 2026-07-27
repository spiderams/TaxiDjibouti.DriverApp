import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';

const ADMIN_ITEMS = ['Utilisateurs', 'Chauffeurs', 'Courses', 'Statistiques', 'Profils chauffeur'];

export function AdminHomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        <Pressable onPress={() => router.back()} className="mb-4 flex-row items-center gap-2">
          <MaterialIcons name="arrow-back" size={22} color={colors.primary} />
          <Text className="font-bold text-primary">Changer d'espace</Text>
        </Pressable>
        <Text className="text-[28px] font-bold text-on-surface">Espace admin</Text>
        <Text className="mt-2 text-base leading-6 text-on-surface-variant">
          Pilotez les utilisateurs, chauffeurs, courses et statistiques depuis l'application mobile.
        </Text>
        <View className="mt-6 gap-4">
          {ADMIN_ITEMS.map((title) => (
            <View key={title} className="rounded-3xl bg-white p-5">
              <Text className="text-lg font-bold text-on-surface">{title}</Text>
              <Text className="mt-1 text-sm text-on-surface-variant">Vue admin mobile à brancher sur l'API.</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
