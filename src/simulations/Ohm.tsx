import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors } from '../design/tokens';
export function Ohm(){
 const [voltage,V]=useState(12),[resistance,R]=useState(6);
 return <View style={{backgroundColor:colors.elevated,padding:18,borderRadius:20,gap:14}}>
 <Text style={{color:colors.primary,fontWeight:'700',fontSize:18}}>Virtual elektr laboratoriyasi</Text>
 {([{label:'Kuchlanish',value:voltage,set:V,max:24,unit:'V'},{label:'Qarshilik',value:resistance,set:R,max:20,unit:'Ω'}]).map(p=><View key={p.label} style={{flexDirection:'row',alignItems:'center',gap:12}}><Text style={{color:colors.text,flex:1}}>{p.label}: {p.value} {p.unit}</Text>{[-1,1].map(d=><Pressable key={d} accessibilityRole="button" accessibilityLabel={p.label+(d<0?' kamaytirish':' oshirish')} onPress={()=>p.set(v=>Math.max(1,Math.min(p.max,v+d)))} style={{backgroundColor:colors.surface,minWidth:48,minHeight:48,alignItems:'center',justifyContent:'center',borderRadius:12}}><Text style={{color:colors.primary,fontSize:24}}>{d<0?'−':'+'}</Text></Pressable>)}</View>)}
 <Text style={{color:colors.highlight,fontSize:30,fontWeight:'800'}}>{(voltage/resistance).toFixed(2)} A</Text>
 <Text style={{color:colors.muted}}>Ideal rezistor modeli · I = U / R</Text>
 <Pressable accessibilityRole="button" onPress={()=>{V(12);R(6)}}><Text style={{color:colors.primary,padding:12}}>Qayta boshlash</Text></Pressable>
 </View>;
}
