import {useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import {colors} from '../design/tokens';
export function Motion(){
 const [v,V]=useState(3),[t,T]=useState(4);
 const distance=v*t;
 const control=(label:string,value:number,set:(n:number)=>void,max:number)=> <View style={{gap:8}}><Text style={{color:colors.text}}>{label}: {value}</Text><View style={{flexDirection:'row',gap:12}}>{[-1,1].map(d=><Pressable key={d} accessibilityRole="button" accessibilityLabel={label+(d<0?' kamaytirish':' oshirish')} onPress={()=>set(Math.max(0,Math.min(max,value+d)))} style={{padding:16,backgroundColor:colors.elevated,borderRadius:12}}><Text style={{color:colors.text,fontSize:20}}>{d<0?'−':'+'}</Text></Pressable>)}</View></View>;
 return <View style={{gap:16}}><Text style={{color:colors.primary,fontSize:20,fontWeight:'700'}}>Virtual laboratoriya: tekis harakat</Text>{control('Tezlik (m/s)',v,V,10)}{control('Vaqt (s)',t,T,10)}<View style={{height:48,backgroundColor:colors.background,borderRadius:8,justifyContent:'center'}}><View style={{width:`${distance}%`,height:8,backgroundColor:colors.primary}}/></View><Text style={{color:colors.text,fontSize:22}}>s = {v} × {t} = {distance} m</Text><Text style={{color:colors.muted}}>Yo‘l shkalasi 0–100 m. Tezlik o‘zgarmas, boshlang‘ich koordinata nol. Vaqtni ikki baravar oshirib natijani solishtiring.</Text><Pressable onPress={()=>{V(3);T(4)}}><Text style={{color:colors.primary}}>Qayta boshlash</Text></Pressable></View>;
}
