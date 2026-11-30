import {useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {colors} from '../design/tokens';
const stages=['Dastur SSDda saqlangan.','OT kerakli kodni RAMga yukladi.','CPU buyruqlarni bajardi.','Natija SSDga saqlandi.'];
const actions=['Dasturni ochish','Buyruqni bajarish','Natijani saqlash'];
export function Computer(){
 const [step,S]=useState(0);
 return <View style={{gap:14,backgroundColor:colors.elevated,padding:16,borderRadius:20}}>
 <Text style={{color:colors.primary,fontSize:20,fontWeight:'800'}}>Virtual Computer Lab</Text>
 <Text style={{color:colors.muted}}>Soddalashtirilgan dastur bajarilishi modeli</Text>
 {([{name:'SSD',icon:'save-outline',detail:step===3?'Dastur va saqlangan natija':'Dastur fayli',active:step===0||step===3},{name:'RAM',icon:'layers-outline',detail:step>=1?'Dastur yuklangan':'Dastur hali yuklanmagan',active:step===1},{name:'CPU',icon:'hardware-chip-outline',detail:step>=2?'Buyruq bajarildi':'Kutmoqda',active:step===2}] as const).map((n,i)=><View key={n.name} style={{gap:8}}>{i>0&&<Ionicons name="arrow-down" color={colors.muted} size={20} style={{alignSelf:'center'}}/>}<View style={{flexDirection:'row',alignItems:'center',gap:12,padding:14,borderRadius:12,backgroundColor:colors.background,borderWidth:2,borderColor:n.active?colors.primary:colors.border}}><Ionicons name={n.icon} color={colors.primary} size={30}/><View style={{flex:1}}><Text style={{color:colors.text,fontWeight:'800'}}>{n.name}</Text><Text style={{color:colors.muted}}>{n.detail}</Text></View></View></View>)}
 <Text accessibilityLiveRegion="polite" style={{color:colors.highlight,lineHeight:23}}>{step+1}/4 · {stages[step]}</Text>
 {step<3&&<Pressable accessibilityRole="button" onPress={()=>S(s=>Math.min(3,s+1))} style={{backgroundColor:colors.primary,padding:14,borderRadius:12}}><Text style={{color:colors.background,textAlign:'center',fontWeight:'800'}}>{actions[step]}</Text></Pressable>}
 <Pressable accessibilityRole="button" onPress={()=>S(0)}><Text style={{color:colors.primary,padding:12}}>Qayta boshlash</Text></Pressable>
 <Text style={{color:colors.muted}}>Haqiqiy tizimda kesh, virtual xotira va parallel jarayonlar ham mavjud.</Text>
 </View>
}
