import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell, PieChart, Pie
} from 'recharts';
import { Activity, Globe2, HeartHandshake, Map, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const yearlyData = [
  { year: '2019', reach: 1200000, funding: 4.2 },
  { year: '2020', reach: 2500000, funding: 6.8 },
  { year: '2021', reach: 3800000, funding: 9.5 },
  { year: '2022', reach: 5200000, funding: 12.1 },
  { year: '2023', reach: 8100000, funding: 18.4 },
  { year: '2024', reach: 11500000, funding: 24.5 },
];

const COLORS = ['#00D2FF', '#0077FF', '#3B82F6', '#60A5FA', '#93C5FD'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
        <p className="text-slate-600 mb-2 font-mono text-sm">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-slate-900 font-medium flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
            {entry.name}: {entry.name === 'funding' ? `$${entry.value}M` : entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function Dashboard() {
  const { language } = useLanguage();

  const regionalData = [
    { name: language === 'fr' ? 'Afrique' : 'Africa', value: 45 },
    { name: language === 'fr' ? 'Asie' : 'Asia', value: 25 },
    { name: language === 'fr' ? 'Moyen-Orient' : 'Middle East', value: 15 },
    { name: language === 'fr' ? 'Amériques' : 'Americas', value: 10 },
    { name: language === 'fr' ? 'Europe' : 'Europe', value: 5 },
  ];

  return (
    <section className="relative z-10 py-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {language === 'fr' ? 'Tableau de Bord' : 'Command Center'}
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl">
            {language === 'fr' 
              ? 'Mesures optiques en temps réel suivant l\'empreinte expansive de la Commission Internationale des Droits de l\'Homme de l\'UNIPHQ et du Comité du Canada.'
              : 'Real-time optical metrics tracking the expansive footprint of the UNIPHQ International Human Rights Commission and the Canada Committee.'}
          </p>
        </motion.div>

        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: language === 'fr' ? "Total des Interventions" : "Total Interventions", value: "11.5M+", trend: language === 'fr' ? "+24% sur un an" : "+24% YoY", icon: <Activity /> },
            { label: language === 'fr' ? "Nations Actives" : "Active Nations", value: "74", trend: language === 'fr' ? "+12 Nouveaux Chapitres" : "+12 New Chapters", icon: <Globe2 /> },
            { label: language === 'fr' ? "Bénévoles Déployés" : "Volunteers Deployed", value: "48,200", trend: language === 'fr' ? "+8% sur un an" : "+8% YoY", icon: <HeartHandshake /> },
            { label: language === 'fr' ? "Centres d'Opérations (Canada)" : "Canada Ops Centers", value: "12", trend: language === 'fr' ? "Entièrement Opérationnel" : "Fully Operational", icon: <Map /> },
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white border border-slate-200 backdrop-blur-md rounded-2xl p-6 hover:bg-slate-800/60 transition-colors group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-colors" />
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-white/50 rounded-xl text-accent border border-slate-200/50">
                  {stat.icon}
                </div>
                <span className="flex items-center text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                  {stat.trend} <ArrowUpRight className="w-3 h-3 ml-1" />
                </span>
              </div>
              <h3 className="text-slate-600 text-sm font-medium mb-1">{stat.label}</h3>
              <p className="font-display text-3xl font-bold text-slate-900">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Area Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-2 bg-slate-800/40 border border-slate-200/50 backdrop-blur-md rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                {language === 'fr' ? 'Trajectoire de la Portée & de l\'Impact Mondial' : 'Global Reach & Impact Trajectory'}
              </h3>
              <select className="bg-white border border-slate-600 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-accent">
                <option>{language === 'fr' ? '5 Dernières Années' : 'Last 5 Years'}</option>
                <option>{language === 'fr' ? '10 Dernières Années' : 'Last 10 Years'}</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={yearlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D2FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00D2FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="year" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val / 1000000}M`} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="reach" stroke="#00D2FF" strokeWidth={3} fillOpacity={1} fill="url(#colorReach)" animationDuration={2000} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Regional Pie Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-slate-800/40 border border-slate-200/50 backdrop-blur-md rounded-2xl p-6 flex flex-col"
          >
            <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
              {language === 'fr' ? 'Allocation des Ressources' : 'Resource Allocation'}
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              {language === 'fr' ? 'Répartition de l\'aide et concentration opérationnelle par continent.' : 'Distribution of aid and operational focus by continent.'}
            </p>
            
            <div className="flex-1 min-h-[250px] w-full flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={regionalData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    animationDuration={1500}
                  >
                    {regionalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <span className="font-display text-2xl font-bold text-slate-900">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500">
                  {language === 'fr' ? 'Engagé' : 'Committed'}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-4">
               {regionalData.slice(0,4).map((region, idx) => (
                 <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                    {region.name}
                 </div>
               ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
