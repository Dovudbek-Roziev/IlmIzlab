import { useCallback,useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Text,View,ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/design/tokens';
import { loadProfile,type Profile } from '../../src/database/profile';
export default function ProfileScreen(){const [profile,setProfile]=useState<Profile|null>(null);const [error,setError]=useState(false);useFocusEffect(useCallback(()=>{let live=true;setError(false);loadProfile().then(p=>{if(live){setProfile(p);if(!p)setError(true)}}).catch(()=>{if(live)setError(true)});return()=>{live=false}},[]));return <SafeAreaView style={{flex:1,backgroundColor:colors.background,padding:20,gap:20}}><Text style={{color:colors.text,fontSize:30,fontWeight:'800'}}>Profil</Text><View style={{backgroundColor:colors.surface,borderRadius:24,padding:24,gap:12}}><Ionicons name="person-circle-outline" size={64} color={colors.primary}/>{error?<Text style={{color:colors.danger}}>Profilni yuklab bo‘lmadi</Text>:profile?<Text style={{color:colors.text,fontSize:24,fontWeight:'700'}}>{profile.firstName} {profile.lastName}</Text>:<ActivityIndicator color={colors.primary}/>}<Text style={{color:colors.muted}}>Mahalliy profil · Internet talab qilinmaydi</Text></View></SafeAreaView>}
