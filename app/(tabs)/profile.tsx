import { useCallback,useState } from 'react';
import { useFocusEffect,router } from 'expo-router';
import { Text,View,Pressable,ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/design/tokens';
import { loadProfile,type Profile } from '../../src/database/profile';
const items=[
 {title:'Shaxsiy ma’lumotlar',icon:'person-outline',section:'edit'},
 {title:'Yutuqlar',icon:'trophy-outline',section:'achievements'},
 {title:'Saralangan darslar',icon:'bookmark-outline',section:'saved'},
 {title:'Konspektlar',icon:'document-text-outline',section:'notes'},
 {title:'O‘qish tarixi',icon:'time-outline',section:'history'},
 {title:'Sozlamalar',icon:'settings-outline',section:'settings'},
 {title:'Backup va Restore',icon:'cloud-download-outline',section:'backup'},
 {title:'Ilova haqida',icon:'information-circle-outline',section:'about'}
] as const;
export default function ProfileScreen(){
 const [profile,P]=useState<Profile|null>(null),[error,E]=useState(false);
 useFocusEffect(useCallback(()=>{let live=true;E(false);loadProfile().then(p=>{if(live)P(p)}).catch(()=>{if(live)E(true)});return()=>{live=false}},[]));
 return <SafeAreaView edges={['top','left','right']} style={{flex:1,backgroundColor:colors.background}}><ScrollView contentContainerStyle={{padding:20,gap:14}}>
 <Text style={{color:colors.text,fontSize:30,fontWeight:'800'}}>Profil</Text>
 <View style={{alignItems:'center',padding:24,gap:12,backgroundColor:colors.elevated,borderRadius:24}}><View style={{width:84,height:84,borderRadius:42,backgroundColor:colors.surface,alignItems:'center',justifyContent:'center'}}><Ionicons name="person-outline" size={40} color={colors.primary}/></View><Text style={{color:colors.text,fontSize:24,fontWeight:'800',textAlign:'center'}}>{error?'Profil yuklanmadi':profile?[profile.firstName,profile.lastName].filter(Boolean).join(' '):'Yuklanmoqda…'}</Text><Text style={{color:colors.muted}}>IlmIzlab o‘quvchisi</Text></View>
 {items.map(item=>{const enabled=['edit','saved','notes','achievements','about','backup','history','settings'].includes(item.section);return <Pressable key={item.section} disabled={!enabled} accessibilityRole="button" accessibilityState={{disabled:!enabled}} onPress={()=>{if(item.section==='achievements')router.push('/progress');else if(item.section==='settings')router.push('/settings');else if(item.section==='history')router.push('/history');else if(item.section==='backup')router.push('/backup');else if(item.section==='about')router.push('/about');else router.push({pathname:'/profile-details',params:{section:item.section}})}} style={{backgroundColor:colors.surface,borderRadius:16,padding:16,minHeight:64,flexDirection:'row',alignItems:'center',gap:14}}><Ionicons name={item.icon} size={24} color={enabled?colors.primary:colors.muted}/><View style={{flex:1,gap:4}}><Text style={{color:colors.text,fontSize:16,fontWeight:'600'}}>{item.title}</Text>{!enabled&&<Text style={{color:colors.muted,fontSize:12}}>Tayyorlanmoqda</Text>}</View><Ionicons name={enabled?'chevron-forward':'lock-closed-outline'} size={18} color={colors.muted}/></Pressable>})}
 </ScrollView></SafeAreaView>;
}
