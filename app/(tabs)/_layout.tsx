import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/design/tokens';
export default function TabLayout(){
 return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:colors.primary,tabBarInactiveTintColor:colors.muted,tabBarStyle:{backgroundColor:colors.surface,borderTopColor:colors.border,paddingTop:5},tabBarLabelStyle:{fontSize:11,fontWeight:'600'}}}>
 <Tabs.Screen name="home" options={{title:'Bosh sahifa',tabBarIcon:({focused,size})=><Ionicons name="home-outline" color={focused?colors.primary:colors.muted} size={size}/>}}/>
 <Tabs.Screen name="subjects" options={{title:'Fanlar',tabBarIcon:({focused,size})=><Ionicons name="library-outline" color={focused?colors.primary:colors.muted} size={size}/>}}/>
 <Tabs.Screen name="progress" options={{title:'Natijalar',tabBarIcon:({focused,size})=><Ionicons name="stats-chart-outline" color={focused?colors.primary:colors.muted} size={size}/>}}/>
 <Tabs.Screen name="profile" options={{title:'Profil',tabBarIcon:({focused,size})=><Ionicons name="person-outline" color={focused?colors.primary:colors.muted} size={size}/>}}/>
 </Tabs>;
}
