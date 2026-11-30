import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors, subjects } from '../../src/design/tokens';
export default function Subjects(){return <SafeAreaView edges={['top','left','right']} style={{flex:1,backgroundColor:colors.background}}><ScrollView contentContainerStyle={{padding:20,gap:14}}>
<Text style={{fontSize:30,fontWeight:'800',color:colors.text}}>Fanlar</Text><Text style={{color:colors.muted,fontSize:15}}>O‘z yo‘nalishingizni tanlang.</Text>
{subjects.map(s=><Pressable key={s.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/subject',params:{id:s.id}})} style={{backgroundColor:colors.surface,borderRadius:20,padding:18,flexDirection:'row',alignItems:'center',gap:14,minHeight:88}}><Ionicons name={s.icon} size={32} color={s.color}/><View style={{flex:1,gap:5}}><Text style={{color:colors.text,fontSize:18,fontWeight:'700'}}>{s.title}</Text><Text style={{color:colors.muted}}>{s.subtitle}</Text></View><Ionicons name="chevron-forward" size={20} color={colors.muted}/></Pressable>)}
</ScrollView></SafeAreaView>}
