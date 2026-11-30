import { Text,View,Pressable,ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../src/design/tokens';
export default function Settings(){
 return <SafeAreaView style={{flex:1,backgroundColor:colors.background}}><ScrollView contentContainerStyle={{padding:20,gap:16}}>
 <Pressable onPress={()=>router.back()}><Text style={{color:colors.primary,paddingVertical:12}}>‹ Orqaga</Text></Pressable>
 <Text style={{color:colors.text,fontSize:30,fontWeight:'800'}}>Sozlamalar</Text>
 <Text style={{color:colors.muted}}>Profil va ma’lumotlar</Text>
 <Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/profile-details',params:{section:'edit'}})} style={{backgroundColor:colors.surface,padding:18,borderRadius:16,flexDirection:'row',alignItems:'center',gap:12}}><Ionicons name="person-outline" color={colors.primary} size={24}/><Text style={{flex:1,color:colors.text}}>Shaxsiy ma’lumotlarni tahrirlash</Text><Ionicons name="chevron-forward" color={colors.muted} size={18}/></Pressable>
 <Pressable accessibilityRole="button" onPress={()=>router.push('/backup')} style={{backgroundColor:colors.surface,padding:18,borderRadius:16,flexDirection:'row',alignItems:'center',gap:12}}><Ionicons name="save-outline" color={colors.primary} size={24}/><Text style={{flex:1,color:colors.text}}>Backup va Restore</Text><Ionicons name="chevron-forward" color={colors.muted} size={18}/></Pressable>
 <View style={{backgroundColor:colors.surface,padding:20,borderRadius:20,gap:12}}><Text style={{color:colors.primary,fontWeight:'700',fontSize:18}}>Maxfiylik</Text><Text style={{color:colors.muted,lineHeight:23}}>Profil va o‘qish natijalari qurilmangizda saqlanadi. Ro‘yxatdan o‘tish talab qilinmaydi.</Text><Text style={{color:colors.text}}>Ilova tili: O‘zbekcha</Text><Text style={{color:colors.text}}>Dizayn: IlmIzlab</Text></View>
 </ScrollView></SafeAreaView>
}
