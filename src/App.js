
// import React, { useState, useEffect, useRef } from 'react';
// import { enhancedDashboardData } from './dashboardData';

// const Dashboard = () => {
//   const [currentTime, setCurrentTime] = useState(new Date());
//   const [selectedFilter, setSelectedFilter] = useState('all');
//   const [selectedVillageFilter, setSelectedVillageFilter] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedComplaint, setSelectedComplaint] = useState(null);
//   const [showComplaintDetail, setShowComplaintDetail] = useState(false);
//   const [showVillageComplaints, setShowVillageComplaints] = useState(false);
//   const [villageComplaintType, setVillageComplaintType] = useState('');
//   const [selectedVillage, setSelectedVillage] = useState('');
//   const [animatedStats, setAnimatedStats] = useState({
//     total: 0,
//     pending: 0,
//     resolved: 0,
//     urgent: 0
//   });

//   const modalContentRef = useRef(null);

//   // Counting animation effect
//   useEffect(() => {
//     const duration = 2000;
//     const steps = 60;
//     const stepDuration = duration / steps;

//     Object.keys(enhancedDashboardData.stats).forEach(stat => {
//       let step = 0;
//       const targetValue = enhancedDashboardData.stats[stat];
//       const increment = targetValue / steps;

//       const timer = setInterval(() => {
//         step++;
//         setAnimatedStats(prev => ({
//           ...prev,
//           [stat]: Math.min(Math.floor(increment * step), targetValue)
//         }));

//         if (step >= steps) {
//           clearInterval(timer);
//         }
//       }, stepDuration);

//       return () => clearInterval(timer);
//     });
//   }, []);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const filteredComplaints = enhancedDashboardData.complaints.filter(complaint => {
//     const matchesFilter = selectedFilter === 'all' || 
//       complaint.status === selectedFilter ||
//       (selectedFilter === 'urgent' && complaint.priority === 'high');
    
//     const matchesVillage = selectedVillageFilter === 'all' || 
//       complaint.location === selectedVillageFilter;
    
//     const matchesSearch = complaint.citizenName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       complaint.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       complaint.category.toLowerCase().includes(searchTerm.toLowerCase());

//     return matchesFilter && matchesVillage && matchesSearch;
//   });

//   const getVillageComplaintsByType = (villageName, type) => {
//     return enhancedDashboardData.complaints.filter(complaint => {
//       if (complaint.location !== villageName) return false;
      
//       switch (type) {
//         case 'new':
//           return complaint.status === 'pending';
//         case 'resolved':
//           return complaint.status === 'resolved';
//         case 'in-progress':
//           return complaint.status === 'in-progress';
//         case 'urgent':
//           return complaint.priority === 'high';
//         default:
//           return true;
//       }
//     });
//   };

//   const handleVillageCardClick = (villageName, type) => {
//     setSelectedVillage(villageName);
//     setVillageComplaintType(type);
//     setShowVillageComplaints(true);
//   };

//   const getStatusInfo = (complaint) => {
//     const lastUpdate = complaint.timeline[complaint.timeline.length - 1];
    
//     switch (complaint.status) {
//       case 'pending':
//         return {
//           text: `Pending - ${lastUpdate.action}`,
//           color: 'text-amber-600',
//           bgColor: 'bg-amber-50',
//           icon: '⏳',
//           statusText: 'PENDING'
//         };
//       case 'in-progress':
//         return {
//           text: `In Progress - ${lastUpdate.action}`,
//           color: 'text-blue-600',
//           bgColor: 'bg-blue-50',
//           icon: '🔄',
//           statusText: 'IN PROGRESS'
//         };
//       case 'resolved':
//         return {
//           text: `Resolved - ${lastUpdate.action}`,
//           color: 'text-emerald-600',
//           bgColor: 'bg-emerald-50',
//           icon: '✅',
//           statusText: 'RESOLVED'
//         };
//       default:
//         return {
//           text: `Unknown - ${lastUpdate.action}`,
//           color: 'text-gray-600',
//           bgColor: 'bg-gray-50',
//           icon: '❓',
//           statusText: 'UNKNOWN'
//         };
//     }
//   };

//   useEffect(() => {
//     if (showComplaintDetail || showVillageComplaints) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "auto";
//     }

//     return () => {
//       document.body.style.overflow = "auto";
//     };
//   }, [showComplaintDetail, showVillageComplaints]);

//   const VillageComplaintsModal = ({ villageName, complaintType, onClose }) => {
//     const complaints = getVillageComplaintsByType(villageName, complaintType);
//     const typeLabels = {
//       'new': 'New Complaints',
//       'resolved': 'Resolved Complaints',
//       'in-progress': 'In Progress Complaints',
//       'urgent': 'Urgent Complaints'
//     };

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
//         <div className="bg-white rounded-3xl w-full max-w-6xl max-h-[90vh] overflow-hidden border-2 border-gray-200 shadow-2xl">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
//             <div className="flex justify-between items-center">
//               <div>
//                 <h2 className="text-2xl font-bold">{villageName}</h2>
//                 <p className="text-blue-100 mt-1 text-lg">
//                   {typeLabels[complaintType]} ({complaints.length})
//                 </p>
//               </div>
//               <button 
//                 onClick={onClose}
//                 className="text-white hover:text-blue-200 text-2xl font-light bg-blue-700 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
//               >
//                 ✕
//               </button>
//             </div>
//           </div>

//           {/* Complaints Table */}
//           <div className="max-h-[70vh] overflow-y-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Complaint ID</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Location</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Current Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Priority</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {complaints.length === 0 ? (
//                   <tr>
//                     <td colSpan="6" className="px-6 py-8 text-center">
//                       <div className="text-6xl mb-4">😊</div>
//                       <h3 className="text-xl font-semibold text-gray-600">No complaints found</h3>
//                       <p className="text-gray-500 mt-2">No {complaintType} complaints for {villageName}</p>
//                     </td>
//                   </tr>
//                 ) : (
//                   complaints.map((complaint) => {
//                     const statusInfo = getStatusInfo(complaint);
//                     return (
//                       <tr key={complaint.id} className="hover:bg-gray-50 transition-all duration-300">
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="text-sm font-semibold text-gray-900">
//                             #{complaint.id}
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
//                             {complaint.category}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="text-sm font-medium text-gray-900 flex items-center space-x-1">
//                             <span>📍</span>
//                             <span>{complaint.location}</span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
//                             complaint.status === 'resolved' 
//                               ? 'bg-green-100 text-green-800 border border-green-200' 
//                               : complaint.status === 'in-progress'
//                               ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
//                               : 'bg-red-100 text-red-800 border border-red-200'
//                           }`}>
//                             {statusInfo.icon} {statusInfo.statusText}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className={`px-3 py-2 rounded-lg text-xs font-semibold border ${statusInfo.bgColor} ${statusInfo.color} border-current max-w-xs`}>
//                             <div className="flex items-center space-x-1">
//                               <span className="text-sm">{statusInfo.icon}</span>
//                               <span className="text-xs truncate">{statusInfo.text}</span>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold border ${
//                             complaint.priority === 'high' 
//                               ? 'bg-red-100 text-red-700 border-red-300' 
//                               : complaint.priority === 'medium'
//                               ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
//                               : 'bg-green-100 text-green-700 border-green-300'
//                           }`}>
//                             {complaint.priority === 'high' && '🚨'}
//                             {complaint.priority === 'medium' && '⚠️'}
//                             {complaint.priority === 'low' && '💚'}
//                             {complaint.priority.toUpperCase()}
//                           </span>
//                         </td>
//                       </tr>
//                     );
//                   })
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   const VillageCard = ({ village }) => {
//     const resolutionRate = Math.round((village.resolved / village.complaints) * 100);
    
//     // Color schemes for different villages
//     const getVillageColorScheme = (villageName) => {
//       const schemes = {
//         'Gandhi Nagar': { 
//           primary: 'purple', 
//           progress: 'bg-gradient-to-r from-purple-400 to-pink-500',
//           card: 'bg-gradient-to-br from-purple-50 to-pink-50',
//           border: 'border-purple-200'
//         },
//         'Anna Street': { 
//           primary: 'blue', 
//           progress: 'bg-gradient-to-r from-blue-400 to-cyan-500',
//           card: 'bg-gradient-to-br from-blue-50 to-cyan-50',
//           border: 'border-blue-200'
//         },
//         'Nehru Colony': { 
//           primary: 'green', 
//           progress: 'bg-gradient-to-r from-green-400 to-emerald-500',
//           card: 'bg-gradient-to-br from-green-50 to-emerald-50',
//           border: 'border-green-200'
//         },
//         'Tagore Layout': { 
//           primary: 'orange', 
//           progress: 'bg-gradient-to-r from-orange-400 to-amber-500',
//           card: 'bg-gradient-to-br from-orange-50 to-amber-50',
//           border: 'border-orange-200'
//         },
//         'Patel Nagar': { 
//           primary: 'red', 
//           progress: 'bg-gradient-to-r from-red-400 to-rose-500',
//           card: 'bg-gradient-to-br from-red-50 to-rose-50',
//           border: 'border-red-200'
//         },
//         'Azad Village': { 
//           primary: 'indigo', 
//           progress: 'bg-gradient-to-r from-indigo-400 to-violet-500',
//           card: 'bg-gradient-to-br from-indigo-50 to-violet-50',
//           border: 'border-indigo-200'
//         }
//       };
      
//       return schemes[villageName] || schemes['Gandhi Nagar'];
//     };

//     const colors = getVillageColorScheme(village.name);

//     // Calculate village-specific stats
//     const villageStats = {
//       new: village.pending,
//       resolved: village.resolved,
//       inProgress: Math.floor(village.pending * 0.6),
//       urgent: Math.floor(village.pending * 0.3)
//     };

//     return (
//       <div className={`relative overflow-hidden rounded-3xl p-6 transition-all duration-500 group border-2 ${colors.border} ${colors.card} hover:shadow-2xl shadow-lg`}>
//         {/* Animated Background Elements */}
//         <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
//         {/* Floating Shapes */}
//         <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:scale-150 bg-gray-400"></div>
//         <div className="absolute -bottom-8 -left-8 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:scale-150 bg-gray-300"></div>

//         <div className="relative z-10">
//           {/* Header */}
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h3 className="text-2xl font-bold text-gray-800 group-hover:scale-105 transition-transform duration-300">
//                 {village.name}
//               </h3>
//               <p className="text-sm text-gray-600 mt-2 font-medium">
//                 {village.complaints} total complaints • {resolutionRate}% resolved
//               </p>
//             </div>
//             <div className="text-4xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 p-4 rounded-2xl bg-white text-gray-700 shadow-lg">
//               {village.icon}
//             </div>
//           </div>

//           {/* Progress Bar */}
//           <div className="mb-8">
//             <div className="flex justify-between items-center mb-3">
//               <span className="text-sm font-semibold text-gray-600">Resolution Progress</span>
//               <span className="text-xl font-bold text-gray-700 bg-white px-3 py-1 rounded-full shadow-sm">
//                 {resolutionRate}%
//               </span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
//               <div 
//                 className={`h-4 rounded-full transition-all duration-1000 ease-out ${colors.progress} shadow-lg`}
//                 style={{ width: `${resolutionRate}%` }}
//               ></div>
//             </div>
//           </div>

//           {/* Stats Grid */}
//           <div className="grid grid-cols-2 gap-4">
//             {/* New Complaints */}
//             <div 
//               onClick={() => handleVillageCardClick(village.name, 'new')}
//               className="bg-gradient-to-br from-amber-500 to-orange-500 text-white p-4 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group/stat"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold">{villageStats.new}</div>
//                   <div className="text-amber-100 text-sm font-medium mt-1">New</div>
//                 </div>
//                 <div className="text-2xl opacity-90 group-hover/stat:scale-110 transition-transform">🆕</div>
//               </div>
//             </div>

//             {/* In Progress */}
//             <div 
//               onClick={() => handleVillageCardClick(village.name, 'in-progress')}
//               className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-4 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group/stat"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold">{villageStats.inProgress}</div>
//                   <div className="text-blue-100 text-sm font-medium mt-1">In Progress</div>
//                 </div>
//                 <div className="text-2xl opacity-90 group-hover/stat:scale-110 transition-transform">🔄</div>
//               </div>
//             </div>

//             {/* Resolved */}
//             <div 
//               onClick={() => handleVillageCardClick(village.name, 'resolved')}
//               className="bg-gradient-to-br from-emerald-500 to-green-500 text-white p-4 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group/stat"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold">{villageStats.resolved}</div>
//                   <div className="text-emerald-100 text-sm font-medium mt-1">Resolved</div>
//                 </div>
//                 <div className="text-2xl opacity-90 group-hover/stat:scale-110 transition-transform">✅</div>
//               </div>
//             </div>

//             {/* Urgent */}
//             <div 
//               onClick={() => handleVillageCardClick(village.name, 'urgent')}
//               className="bg-gradient-to-br from-red-500 to-pink-500 text-white p-4 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group/stat"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold">{villageStats.urgent}</div>
//                   <div className="text-red-100 text-sm font-medium mt-1">Urgent</div>
//                 </div>
//                 <div className="text-2xl opacity-90 group-hover/stat:scale-110 transition-transform">🚨</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
//       {/* Header */}
//       <header className="bg-white/90 backdrop-blur-xl shadow-2xl border-b border-gray-200/60 sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-20">
//             <div className="flex items-center space-x-4">
//               <div className="bg-gradient-to-r from-purple-600 to-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center mr-3 shadow-2xl transform hover:rotate-12 transition-transform">
//                 <span className="text-white font-bold text-lg">MP</span>
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//                   Nellore Constituency Dashboard
//                 </h1>
//                 <p className="text-sm text-gray-600">Real-time Public Grievance Monitoring</p>
//               </div>
//             </div>
            
//             <div className="text-center bg-white/50 rounded-2xl p-4 shadow-lg border border-gray-200/50">
//               <div className="text-sm text-gray-600 font-medium">
//                 {currentTime.toLocaleDateString('en-IN', { 
//                   weekday: 'long', 
//                   year: 'numeric', 
//                   month: 'long', 
//                   day: 'numeric' 
//                 })}
//               </div>
//               <div className="text-xl font-bold text-gray-900 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//                 {currentTime.toLocaleTimeString('en-IN')}
//               </div>
//             </div>
            
//             <div className="flex items-center space-x-6">
//               <div className="relative">
//                 <button className="p-3 text-gray-600 hover:text-purple-600 relative transition-all duration-300 bg-white/50 rounded-2xl hover:shadow-lg border border-gray-200/50">
//                   <span className="text-2xl">🔔</span>
//                   <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse font-bold">
//                     3
//                   </span>
//                 </button>
//               </div>
//               <div className="flex items-center space-x-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-3 shadow-2xl text-white">
//                 <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white font-bold shadow-inner backdrop-blur-sm">
//                   MP
//                 </div>
//                 <div className="text-right">
//                   <div className="font-bold">Officer Admin</div>
//                   <div className="text-sm text-blue-100">Administrator</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {[
//             { key: 'total', label: 'Total Complaints', color: 'from-blue-500 to-cyan-500', icon: '📢', filter: 'all' },
//             { key: 'pending', label: 'Pending Complaints', color: 'from-amber-500 to-orange-500', icon: '⏳', filter: 'pending' },
//             { key: 'resolved', label: 'Resolved Complaints', color: 'from-emerald-500 to-green-500', icon: '✅', filter: 'resolved' },
//             { key: 'urgent', label: 'Urgent Complaints', color: 'from-red-500 to-pink-500', icon: '🚨', filter: 'urgent' }
//           ].map((stat) => (
//             <div 
//               key={stat.key}
//               className={`bg-gradient-to-br ${stat.color} rounded-3xl p-6 text-white cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl border-2 border-white/20`}
//               onClick={() => setSelectedFilter(stat.filter)}
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-white/90 text-sm font-semibold">{stat.label}</p>
//                   <p className="text-4xl font-bold mt-3">{animatedStats[stat.key]}</p>
//                 </div>
//                 <div className="text-4xl opacity-90 transform hover:scale-110 transition-transform">
//                   {stat.icon}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Complaints Table Section */}
//         <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border-2 border-white/50 mb-8 overflow-hidden">
//           <div className="p-6 border-b border-gray-200/50 bg-gradient-to-r from-white to-blue-50/30">
//             <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
//               <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4 lg:mb-0">
//                 Complaints Management
//               </h2>
//               <div className="flex flex-col sm:flex-row gap-3 items-center">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Search complaints..."
//                     className="pl-10 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-full bg-white/70 backdrop-blur-sm shadow-lg transition-all duration-300 text-base"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                   />
//                   <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">
//                     🔍
//                   </div>
//                 </div>
//                 <div className="flex space-x-2">
//                   {[
//                     { key: 'all', label: 'All', emoji: '🌐' },
//                     { key: 'pending', label: 'Pending', emoji: '⏳' },
//                     { key: 'in-progress', label: 'In Progress', emoji: '🔄' },
//                     { key: 'resolved', label: 'Resolved', emoji: '✅' },
//                     { key: 'urgent', label: 'Urgent', emoji: '🚨' }
//                   ].map(filter => (
//                     <button
//                       key={filter.key}
//                       className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg min-w-[100px] ${
//                         selectedFilter === filter.key
//                           ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-xl'
//                           : 'bg-white/70 text-gray-700 hover:bg-gray-100 backdrop-blur-sm border-2 border-gray-200/50'
//                       }`}
//                       onClick={() => setSelectedFilter(filter.key)}
//                     >
//                       <span className="text-base mr-1">{filter.emoji}</span>
//                       {filter.label}
//                     </button>
//                   ))}
//                 </div>
//                 <select 
//                   className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white/70 backdrop-blur-sm shadow-lg transition-all duration-300 text-base min-w-[180px]"
//                   value={selectedVillageFilter}
//                   onChange={(e) => setSelectedVillageFilter(e.target.value)}
//                 >
//                   <option value="all">🏘️ All Villages</option>
//                   {enhancedDashboardData.villages.map(village => (
//                     <option key={village.name} value={village.name}>
//                       {village.icon} {village.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gradient-to-r from-gray-50 to-blue-50/30 backdrop-blur-sm">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Complaint ID</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Location</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Current Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Priority</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200/50">
//                 {filteredComplaints.map((complaint) => {
//                   const statusInfo = getStatusInfo(complaint);
//                   return (
//                     <tr key={complaint.id} className="hover:bg-gradient-to-r from-blue-50/30 to-purple-50/30 transition-all duration-300 group">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
//                           #{complaint.id}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
//                           {complaint.category}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm font-medium text-gray-900 flex items-center space-x-1">
//                           <span>📍</span>
//                           <span>{complaint.location}</span>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
//                           complaint.status === 'resolved' 
//                             ? 'bg-green-100 text-green-800 border border-green-200' 
//                             : complaint.status === 'in-progress'
//                             ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
//                             : 'bg-red-100 text-red-800 border border-red-200'
//                         }`}>
//                           {statusInfo.icon} {statusInfo.statusText}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className={`px-3 py-2 rounded-lg text-xs font-semibold border ${statusInfo.bgColor} ${statusInfo.color} border-current max-w-xs`}>
//                           <div className="flex items-center space-x-1">
//                             <span className="text-sm">{statusInfo.icon}</span>
//                             <span className="text-xs truncate">{statusInfo.text}</span>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold border ${
//                           complaint.priority === 'high' 
//                             ? 'bg-red-100 text-red-700 border-red-300' 
//                             : complaint.priority === 'medium'
//                             ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
//                             : 'bg-green-100 text-green-700 border-green-300'
//                         }`}>
//                           {complaint.priority === 'high' && '🚨'}
//                           {complaint.priority === 'medium' && '⚠️'}
//                           {complaint.priority === 'low' && '💚'}
//                           {complaint.priority.toUpperCase()}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>

//           <div className="px-6 py-4 border-t border-gray-200/50 bg-gradient-to-r from-gray-50 to-blue-50/30">
//             <div className="flex items-center justify-between">
//               <div className="text-sm text-gray-700 font-medium">
//                 Showing <span className="text-purple-600">{filteredComplaints.length}</span> of{' '}
//                 <span className="text-purple-600">{filteredComplaints.length}</span> complaints
//               </div>
//               <div className="flex space-x-2">
//                 <button className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
//                   ← Previous
//                 </button>
//                 <button className="px-4-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
//                   Next →
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Villages Section */}
//         <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border-2 border-white/50 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//               Villages & Areas Overview
//             </h2>
//             <div className="text-sm text-gray-600 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-xl font-medium border border-blue-200/50 shadow-lg">
//               💡 Click on complaint boxes to view details
//             </div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {enhancedDashboardData.villages.map((village, index) => (
//               <VillageCard key={index} village={village} />
//             ))}
//           </div>
//         </div>
//       </main>

//       {/* Floating Action Button */}
//       <div className="fixed bottom-6 right-6">
//         <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 flex items-center space-x-2 font-semibold text-base border-2 border-white/20">
//           <span className="text-xl">+</span>
//           <span>Add Complaint</span>
//         </button>
//       </div>

//       {/* Village Complaints Modal */}
//       {showVillageComplaints && (
//         <VillageComplaintsModal
//           villageName={selectedVillage}
//           complaintType={villageComplaintType}
//           onClose={() => setShowVillageComplaints(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default Dashboard;



//current -------------------------------------------------------------



// import React, { useState, useEffect, useRef } from 'react';
// import { enhancedDashboardData } from './dashboardData';

// const Dashboard = () => {
//   const [currentTime, setCurrentTime] = useState(new Date());
//   const [selectedFilter, setSelectedFilter] = useState('all');
//   const [selectedVillageFilter, setSelectedVillageFilter] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedComplaint, setSelectedComplaint] = useState(null);
//   const [showComplaintDetail, setShowComplaintDetail] = useState(false);
//   const [showVillageComplaints, setShowVillageComplaints] = useState(false);
//   const [villageComplaintType, setVillageComplaintType] = useState('');
//   const [selectedVillage, setSelectedVillage] = useState('');
//   const [animatedStats, setAnimatedStats] = useState({
//     total: 0,
//     pending: 0,
//     resolved: 0,
//     urgent: 0
//   });

//   const modalContentRef = useRef(null);

//   // Enhanced data with more complaints for each village and status
//   const enhancedData = {
//     ...enhancedDashboardData,
//     complaints: [
//       // Gandhi Nagar Complaints
//       {
//         id: 'CMP-1256',
//         citizenName: 'Ramesh Kumar',
//         mobile: '+91 9876543210',
//         email: 'ramesh.kumar@email.com',
//         address: '12-A, Gandhi Nagar, Nellore - 524001',
//         category: 'Roads',
//         location: 'Gandhi Nagar',
//         date: '2024-01-15',
//         status: 'pending',
//         priority: 'high',
//         assignedTo: 'Ramarao',
//         description: 'Main road near Gandhi Nagar market has huge potholes causing traffic jams and accidents.',
//         attachments: ['road_damage.jpg', 'location_map.pdf'],
//         timeline: [
//           { date: '2024-01-15', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-16', action: 'Forwarded to PWD Department', officer: 'Clerk Rajesh' }
//         ]
//       },
//       {
//         id: 'CMP-1257',
//         citizenName: 'Suresh Reddy',
//         mobile: '+91 9123456789',
//         email: 'suresh.reddy@email.com',
//         address: '25, Gandhi Nagar, Nellore - 524001',
//         category: 'Water',
//         location: 'Gandhi Nagar',
//         date: '2024-01-14',
//         status: 'in-progress',
//         priority: 'medium',
//         assignedTo: 'Ramarao',
//         description: 'Water pipeline leakage near Gandhi Nagar park.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-14', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-15', action: 'Technician Assigned', officer: 'Supervisor Kumar' }
//         ]
//       },
//       {
//         id: 'CMP-1258',
//         citizenName: 'Geeta Sharma',
//         mobile: '+91 8765432198',
//         email: 'geeta.sharma@email.com',
//         address: '8, Gandhi Nagar, Nellore - 524001',
//         category: 'Electricity',
//         location: 'Gandhi Nagar',
//         date: '2024-01-13',
//         status: 'resolved',
//         priority: 'low',
//         resolvedDate: '2024-01-14',
//         description: 'Street light not working in Gandhi Nagar lane 5.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-13', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-14', action: 'Repair Completed', officer: 'Electrician Mahesh' }
//         ]
//       },

//       // Anna Street Complaints
//       {
//         id: 'CMP-1255',
//         citizenName: 'Sita Devi',
//         mobile: '+91 8765432109',
//         email: 'sita.devi@email.com',
//         address: '45, Anna Street, Nellore - 524002',
//         category: 'Electricity',
//         location: 'Anna Street',
//         date: '2024-01-14',
//         status: 'in-progress',
//         priority: 'medium',
//         assignedTo: 'Ramarao',
//         description: 'No electricity in Anna Street area for past 48 hours.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-14', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-14', action: 'Assigned to Electrical Department', officer: 'Supervisor Kumar' }
//         ]
//       },
//       {
//         id: 'CMP-1259',
//         citizenName: 'Rajesh Kumar',
//         mobile: '+91 7654321987',
//         email: 'rajesh.kumar@email.com',
//         address: '32, Anna Street, Nellore - 524002',
//         category: 'Roads',
//         location: 'Anna Street',
//         date: '2024-01-12',
//         status: 'pending',
//         priority: 'high',
//         assignedTo: 'Ramarao',
//         description: 'Road digging work incomplete causing accidents.',
//         attachments: ['road_photos.jpg'],
//         timeline: [
//           { date: '2024-01-12', action: 'Complaint Registered', officer: 'System' }
//         ]
//       },
//       {
//         id: 'CMP-1260',
//         citizenName: 'Meena Patel',
//         mobile: '+91 6543219876',
//         email: 'meena.patel@email.com',
//         address: '67, Anna Street, Nellore - 524002',
//         category: 'Sanitation',
//         location: 'Anna Street',
//         date: '2024-01-11',
//         status: 'resolved',
//         priority: 'medium',
//         resolvedDate: '2024-01-13',
//         description: 'Garbage accumulation near Anna Street market.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-11', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-12', action: 'Cleaning Completed', officer: 'Sanitation Worker' }
//         ]
//       },

//       // Nehru Colony Complaints
//       {
//         id: 'CMP-1254',
//         citizenName: 'Arun Patel',
//         mobile: '+91 7654321098',
//         email: 'arun.patel@email.com',
//         address: '78, Nehru Colony, Nellore - 524003',
//         category: 'Water',
//         location: 'Nehru Colony',
//         date: '2024-01-13',
//         status: 'resolved',
//         priority: 'low',
//         resolvedDate: '2024-01-14',
//         description: 'Irregular water supply in Nehru Colony.',
//         attachments: ['water_supply.docx'],
//         timeline: [
//           { date: '2024-01-13', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-13', action: 'Forwarded to Water Board', officer: 'Clerk Priya' }
//         ]
//       },
//       {
//         id: 'CMP-1261',
//         citizenName: 'Priya Singh',
//         mobile: '+91 9876543211',
//         email: 'priya.singh@email.com',
//         address: '15, Nehru Colony, Nellore - 524003',
//         category: 'Health',
//         location: 'Nehru Colony',
//         date: '2024-01-10',
//         status: 'pending',
//         priority: 'high',
//         assignedTo: 'Ramarao',
//         description: 'Mosquito breeding in stagnant water.',
//         attachments: ['mosquito_photos.jpg'],
//         timeline: [
//           { date: '2024-01-10', action: 'Complaint Registered', officer: 'System' }
//         ]
//       },
//       {
//         id: 'CMP-1262',
//         citizenName: 'Vikram Reddy',
//         mobile: '+91 8765432112',
//         email: 'vikram.reddy@email.com',
//         address: '42, Nehru Colony, Nellore - 524003',
//         category: 'Electricity',
//         location: 'Nehru Colony',
//         date: '2024-01-09',
//         status: 'in-progress',
//         priority: 'medium',
//         assignedTo: 'Ramarao',
//         description: 'Power fluctuations in Nehru Colony area.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-09', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-10', action: 'Under Investigation', officer: 'Electric Dept' }
//         ]
//       },

//       // Tagore Layout Complaints
//       {
//         id: 'CMP-1253',
//         citizenName: 'Priya Sharma',
//         mobile: '+91 6543210987',
//         email: 'priya.sharma@email.com',
//         address: '23, Tagore Layout, Nellore - 524004',
//         category: 'Sanitation',
//         location: 'Tagore Layout',
//         date: '2024-01-12',
//         status: 'pending',
//         priority: 'high',
//         assignedTo: 'Ramarao',
//         description: 'Garbage not collected for 5 days.',
//         attachments: ['garbage_photos.jpg'],
//         timeline: [
//           { date: '2024-01-12', action: 'Complaint Registered', officer: 'System' }
//         ]
//       },
//       {
//         id: 'CMP-1263',
//         citizenName: 'Anil Kumar',
//         mobile: '+91 9123456780',
//         email: 'anil.kumar@email.com',
//         address: '56, Tagore Layout, Nellore - 524004',
//         category: 'Roads',
//         location: 'Tagore Layout',
//         date: '2024-01-11',
//         status: 'resolved',
//         priority: 'low',
//         resolvedDate: '2024-01-13',
//         description: 'Road repair completed successfully.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-11', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-12', action: 'Repair Work Started', officer: 'PWD Dept' }
//         ]
//       },
//       {
//         id: 'CMP-1264',
//         citizenName: 'Sunita Devi',
//         mobile: '+91 8765432101',
//         email: 'sunita.devi@email.com',
//         address: '34, Tagore Layout, Nellore - 524004',
//         category: 'Water',
//         location: 'Tagore Layout',
//         date: '2024-01-10',
//         status: 'in-progress',
//         priority: 'medium',
//         assignedTo: 'Ramarao',
//         description: 'Water quality issues in Tagore Layout.',
//         attachments: ['water_sample.pdf'],
//         timeline: [
//           { date: '2024-01-10', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-11', action: 'Sample Collected', officer: 'Water Board' }
//         ]
//       },

//       // Patel Nagar Complaints
//       {
//         id: 'CMP-1252',
//         citizenName: 'Mohan Reddy',
//         mobile: '+91 5432109876',
//         email: 'mohan.reddy@email.com',
//         address: '56, Patel Nagar, Nellore - 524005',
//         category: 'Water',
//         location: 'Patel Nagar',
//         date: '2024-01-11',
//         status: 'in-progress',
//         priority: 'medium',
//         assignedTo: 'Ramarao',
//         description: 'Water contamination issue in Patel Nagar.',
//         attachments: ['water_sample.pdf', 'medical_reports.pdf'],
//         timeline: [
//           { date: '2024-01-11', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-11', action: 'Urgent - Forwarded to Water Quality', officer: 'Supervisor Kumar' }
//         ]
//       },
//       {
//         id: 'CMP-1265',
//         citizenName: 'Ravi Shankar',
//         mobile: '+91 9876543222',
//         email: 'ravi.shankar@email.com',
//         address: '78, Patel Nagar, Nellore - 524005',
//         category: 'Electricity',
//         location: 'Patel Nagar',
//         date: '2024-01-09',
//         status: 'pending',
//         priority: 'high',
//         assignedTo: 'Ramarao',
//         description: 'Transformer issues in Patel Nagar.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-09', action: 'Complaint Registered', officer: 'System' }
//         ]
//       },
//       {
//         id: 'CMP-1266',
//         citizenName: 'Kavita Singh',
//         mobile: '+91 8765432333',
//         email: 'kavita.singh@email.com',
//         address: '12, Patel Nagar, Nellore - 524005',
//         category: 'Roads',
//         location: 'Patel Nagar',
//         date: '2024-01-08',
//         status: 'resolved',
//         priority: 'low',
//         resolvedDate: '2024-01-10',
//         description: 'Speed breaker installation completed.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-08', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-09', action: 'Work Completed', officer: 'PWD Dept' }
//         ]
//       },

//       // Azad Village Complaints
//       {
//         id: 'CMP-1251',
//         citizenName: 'Lakshmi Bai',
//         mobile: '+91 4321098765',
//         email: 'lakshmi.bai@email.com',
//         address: '34, Azad Village, Nellore - 524006',
//         category: 'Roads',
//         location: 'Azad Village',
//         date: '2024-01-10',
//         status: 'resolved',
//         priority: 'low',
//         resolvedDate: '2024-01-13',
//         description: 'Street lights not working in Azad Village.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-10', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-11', action: 'Assigned to Electrical Dept', officer: 'Clerk Priya' }
//         ]
//       },
//       {
//         id: 'CMP-1267',
//         citizenName: 'Suresh Kumar',
//         mobile: '+91 9123456788',
//         email: 'suresh.kumar@email.com',
//         address: '45, Azad Village, Nellore - 524006',
//         category: 'Agriculture',
//         location: 'Azad Village',
//         date: '2024-01-09',
//         status: 'pending',
//         priority: 'medium',
//         assignedTo: 'Ramarao',
//         description: 'Irrigation water supply issues.',
//         attachments: [],
//         timeline: [
//           { date: '2024-01-09', action: 'Complaint Registered', officer: 'System' }
//         ]
//       },
//       {
//         id: 'CMP-1268',
//         citizenName: 'Radha Krishna',
//         mobile: '+91 8765432444',
//         email: 'radha.krishna@email.com',
//         address: '67, Azad Village, Nellore - 524006',
//         category: 'Health',
//         location: 'Azad Village',
//         date: '2024-01-08',
//         status: 'in-progress',
//         priority: 'high',
//         assignedTo: 'Ramarao',
//         description: 'Medical camp organization request.',
//         attachments: ['request_letter.pdf'],
//         timeline: [
//           { date: '2024-01-08', action: 'Complaint Registered', officer: 'System' },
//           { date: '2024-01-09', action: 'Under Process', officer: 'Health Dept' }
//         ]
//       }
//     ]
//   };

//   // Counting animation effect
//   useEffect(() => {
//     const duration = 2000;
//     const steps = 60;
//     const stepDuration = duration / steps;

//     Object.keys(enhancedData.stats).forEach(stat => {
//       let step = 0;
//       const targetValue = enhancedData.stats[stat];
//       const increment = targetValue / steps;

//       const timer = setInterval(() => {
//         step++;
//         setAnimatedStats(prev => ({
//           ...prev,
//           [stat]: Math.min(Math.floor(increment * step), targetValue)
//         }));

//         if (step >= steps) {
//           clearInterval(timer);
//         }
//       }, stepDuration);

//       return () => clearInterval(timer);
//     });
//   }, []);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const filteredComplaints = enhancedData.complaints.filter(complaint => {
//     const matchesFilter = selectedFilter === 'all' || 
//       complaint.status === selectedFilter ||
//       (selectedFilter === 'urgent' && complaint.priority === 'high');
    
//     const matchesVillage = selectedVillageFilter === 'all' || 
//       complaint.location === selectedVillageFilter;
    
//     const matchesSearch = complaint.citizenName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       complaint.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       complaint.category.toLowerCase().includes(searchTerm.toLowerCase());

//     return matchesFilter && matchesVillage && matchesSearch;
//   });

//   const getVillageComplaintsByType = (villageName, type) => {
//     return enhancedData.complaints.filter(complaint => {
//       if (complaint.location !== villageName) return false;
      
//       switch (type) {
//         case 'new':
//           return complaint.status === 'pending';
//         case 'resolved':
//           return complaint.status === 'resolved';
//         case 'in-progress':
//           return complaint.status === 'in-progress';
//         case 'urgent':
//           return complaint.priority === 'high';
//         default:
//           return true;
//       }
//     });
//   };

//   const handleVillageCardClick = (villageName, type) => {
//     setSelectedVillage(villageName);
//     setVillageComplaintType(type);
//     setShowVillageComplaints(true);
//   };

//   const getStatusInfo = (complaint) => {
//     const lastUpdate = complaint.timeline[complaint.timeline.length - 1];
    
//     switch (complaint.status) {
//       case 'pending':
//         return {
//           text: `Pending - ${lastUpdate.action}`,
//           color: 'text-amber-600',
//           bgColor: 'bg-amber-50',
//           icon: '⏳',
//           statusText: 'PENDING'
//         };
//       case 'in-progress':
//         return {
//           text: `In Progress - ${lastUpdate.action}`,
//           color: 'text-blue-600',
//           bgColor: 'bg-blue-50',
//           icon: '🔄',
//           statusText: 'IN PROGRESS'
//         };
//       case 'resolved':
//         return {
//           text: `Resolved - ${lastUpdate.action}`,
//           color: 'text-emerald-600',
//           bgColor: 'bg-emerald-50',
//           icon: '✅',
//           statusText: 'RESOLVED'
//         };
//       default:
//         return {
//           text: `Unknown - ${lastUpdate.action}`,
//           color: 'text-gray-600',
//           bgColor: 'bg-gray-50',
//           icon: '❓',
//           statusText: 'UNKNOWN'
//         };
//     }
//   };

//   useEffect(() => {
//     if (showComplaintDetail || showVillageComplaints) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "auto";
//     }

//     return () => {
//       document.body.style.overflow = "auto";
//     };
//   }, [showComplaintDetail, showVillageComplaints]);

//   const VillageComplaintsModal = ({ villageName, complaintType, onClose }) => {
//     const complaints = getVillageComplaintsByType(villageName, complaintType);
//     const typeLabels = {
//       'new': 'New Complaints',
//       'resolved': 'Resolved Complaints',
//       'in-progress': 'In Progress Complaints',
//       'urgent': 'Urgent Complaints'
//     };

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
//         <div className="bg-white rounded-3xl w-full max-w-7xl max-h-[90vh] overflow-hidden border-2 border-gray-200 shadow-2xl">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
//             <div className="flex justify-between items-center">
//               <div>
//                 <h2 className="text-2xl font-bold">{villageName}</h2>
//                 <p className="text-blue-100 mt-1 text-lg">
//                   {typeLabels[complaintType]} ({complaints.length})
//                 </p>
//               </div>
//               <button 
//                 onClick={onClose}
//                 className="text-white hover:text-blue-200 text-2xl font-light bg-blue-700 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
//               >
//                 ✕
//               </button>
//             </div>
//           </div>

//           {/* Complaints Table */}
//           <div className="max-h-[70vh] overflow-y-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Complaint ID</th>
                 
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Contact</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Location</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Current Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Priority</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {complaints.map((complaint) => {
//                   const statusInfo = getStatusInfo(complaint);
//                   return (
//                     <tr key={complaint.id} className="hover:bg-gray-50 transition-all duration-300">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm font-semibold text-gray-900">
//                           #{complaint.id}
//                         </div>
//                       </td>

//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm text-gray-700 space-y-1">
//                           <div className="flex items-center space-x-2">
//                             <span className="text-base">📱</span>
//                             <span className="font-mono text-xs">{complaint.mobile}</span>
//                           </div>
//                           <div className="flex items-center space-x-2 text-xs">
//                             <span className="text-base">✉️</span>
//                             <span className="truncate max-w-[120px]">{complaint.email}</span>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
//                           {complaint.category}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm font-medium text-gray-900 flex items-center space-x-1">
//                           <span>📍</span>
//                           <span>{complaint.location}</span>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
//                           complaint.status === 'resolved' 
//                             ? 'bg-green-100 text-green-800 border border-green-200' 
//                             : complaint.status === 'in-progress'
//                             ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
//                             : 'bg-red-100 text-red-800 border border-red-200'
//                         }`}>
//                           {statusInfo.icon} {statusInfo.statusText}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className={`px-3 py-2 rounded-lg text-xs font-semibold border ${statusInfo.bgColor} ${statusInfo.color} border-current max-w-xs`}>
//                           <div className="flex items-center space-x-1">
//                             <span className="text-sm">{statusInfo.icon}</span>
//                             <span className="text-xs truncate">{statusInfo.text}</span>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold border ${
//                           complaint.priority === 'high' 
//                             ? 'bg-red-100 text-red-700 border-red-300' 
//                             : complaint.priority === 'medium'
//                             ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
//                             : 'bg-green-100 text-green-700 border-green-300'
//                         }`}>
//                           {complaint.priority === 'high' && '🚨'}
//                           {complaint.priority === 'medium' && '⚠️'}
//                           {complaint.priority === 'low' && '💚'}
//                           {complaint.priority.toUpperCase()}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   const VillageCard = ({ village }) => {
//     const resolutionRate = Math.round((village.resolved / village.complaints) * 100);
    
//     // Color schemes for different villages
//     const getVillageColorScheme = (villageName) => {
//       const schemes = {
//         'Gandhi Nagar': { 
//           primary: 'purple', 
//           progress: 'bg-gradient-to-r from-purple-400 to-pink-500',
//           card: 'bg-gradient-to-br from-purple-50 to-pink-50',
//           border: 'border-purple-200'
//         },
//         'Anna Street': { 
//           primary: 'blue', 
//           progress: 'bg-gradient-to-r from-blue-400 to-cyan-500',
//           card: 'bg-gradient-to-br from-blue-50 to-cyan-50',
//           border: 'border-blue-200'
//         },
//         'Nehru Colony': { 
//           primary: 'green', 
//           progress: 'bg-gradient-to-r from-green-400 to-emerald-500',
//           card: 'bg-gradient-to-br from-green-50 to-emerald-50',
//           border: 'border-green-200'
//         },
//         'Tagore Layout': { 
//           primary: 'orange', 
//           progress: 'bg-gradient-to-r from-orange-400 to-amber-500',
//           card: 'bg-gradient-to-br from-orange-50 to-amber-50',
//           border: 'border-orange-200'
//         },
//         'Patel Nagar': { 
//           primary: 'red', 
//           progress: 'bg-gradient-to-r from-red-400 to-rose-500',
//           card: 'bg-gradient-to-br from-red-50 to-rose-50',
//           border: 'border-red-200'
//         },
//         'Azad Village': { 
//           primary: 'indigo', 
//           progress: 'bg-gradient-to-r from-indigo-400 to-violet-500',
//           card: 'bg-gradient-to-br from-indigo-50 to-violet-50',
//           border: 'border-indigo-200'
//         }
//       };
      
//       return schemes[villageName] || schemes['Gandhi Nagar'];
//     };

//     const colors = getVillageColorScheme(village.name);

//     // Calculate village-specific stats
//     const villageStats = {
//       new: village.pending,
//       resolved: village.resolved,
//       inProgress: Math.floor(village.pending * 0.6),
//       urgent: Math.floor(village.pending * 0.3)
//     };

//     return (
//       <div className={`relative overflow-hidden rounded-3xl p-6 transition-all duration-500 group border-2 ${colors.border} ${colors.card} hover:shadow-2xl shadow-lg`}>
//         {/* Animated Background Elements */}
//         <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
//         {/* Floating Shapes */}
//         <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:scale-150 bg-gray-400"></div>
//         <div className="absolute -bottom-8 -left-8 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:scale-150 bg-gray-300"></div>

//         <div className="relative z-10">
//           {/* Header */}
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h3 className="text-2xl font-bold text-gray-800 group-hover:scale-105 transition-transform duration-300">
//                 {village.name}
//               </h3>
//               <p className="text-sm text-gray-600 mt-2 font-medium">
//                 {village.complaints} total complaints • {resolutionRate}% resolved
//               </p>
//             </div>
//             <div className="text-4xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 p-4 rounded-2xl bg-white text-gray-700 shadow-lg">
//               {village.icon}
//             </div>
//           </div>

//           {/* Progress Bar */}
//           <div className="mb-8">
//             <div className="flex justify-between items-center mb-3">
//               <span className="text-sm font-semibold text-gray-600">Resolution Progress</span>
//               <span className="text-xl font-bold text-gray-700 bg-white px-3 py-1 rounded-full shadow-sm">
//                 {resolutionRate}%
//               </span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
//               <div 
//                 className={`h-4 rounded-full transition-all duration-1000 ease-out ${colors.progress} shadow-lg`}
//                 style={{ width: `${resolutionRate}%` }}
//               ></div>
//             </div>
//           </div>

//           {/* Stats Grid */}
//           <div className="grid grid-cols-2 gap-4">
//             {/* New Complaints */}
//             <div 
//               onClick={() => handleVillageCardClick(village.name, 'new')}
//               className="bg-gradient-to-br from-amber-500 to-orange-500 text-white p-4 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group/stat"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold">{villageStats.new}</div>
//                   <div className="text-amber-100 text-sm font-medium mt-1">New</div>
//                 </div>
//                 <div className="text-2xl opacity-90 group-hover/stat:scale-110 transition-transform">🆕</div>
//               </div>
//             </div>

//             {/* In Progress */}
//             <div 
//               onClick={() => handleVillageCardClick(village.name, 'in-progress')}
//               className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-4 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group/stat"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold">{villageStats.inProgress}</div>
//                   <div className="text-blue-100 text-sm font-medium mt-1">In Progress</div>
//                 </div>
//                 <div className="text-2xl opacity-90 group-hover/stat:scale-110 transition-transform">🔄</div>
//               </div>
//             </div>

//             {/* Resolved */}
//             <div 
//               onClick={() => handleVillageCardClick(village.name, 'resolved')}
//               className="bg-gradient-to-br from-emerald-500 to-green-500 text-white p-4 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group/stat"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold">{villageStats.resolved}</div>
//                   <div className="text-emerald-100 text-sm font-medium mt-1">Resolved</div>
//                 </div>
//                 <div className="text-2xl opacity-90 group-hover/stat:scale-110 transition-transform">✅</div>
//               </div>
//             </div>

//             {/* Urgent */}
//             <div 
//               onClick={() => handleVillageCardClick(village.name, 'urgent')}
//               className="bg-gradient-to-br from-red-500 to-pink-500 text-white p-4 rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group/stat"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold">{villageStats.urgent}</div>
//                   <div className="text-red-100 text-sm font-medium mt-1">Urgent</div>
//                 </div>
//                 <div className="text-2xl opacity-90 group-hover/stat:scale-110 transition-transform">🚨</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
//       {/* Header */}
//       <header className="bg-white/90 backdrop-blur-xl shadow-2xl border-b border-gray-200/60 sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-20">
//             <div className="flex items-center space-x-4">
//               <div className="bg-gradient-to-r from-purple-600 to-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center mr-3 shadow-2xl transform hover:rotate-12 transition-transform">
//                 <span className="text-white font-bold text-lg">MP</span>
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//                   Nellore Constituency Dashboard
//                 </h1>
//                 <p className="text-sm text-gray-600">Real-time Public Grievance Monitoring</p>
//               </div>
//             </div>
            
//             <div className="text-center ">
//               <div className="text-sm text-gray-600 font-medium">
//                 {currentTime.toLocaleDateString('en-IN', { 
//                   weekday: 'long', 
//                   year: 'numeric', 
//                   month: 'long', 
//                   day: 'numeric' 
//                 })}
//               </div>
//               <div className="text-xl font-bold text-gray-900 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//                 {currentTime.toLocaleTimeString('en-IN')}
//               </div>
//             </div>
            
//             <div className="flex items-center space-x-6">
//               <div className="relative">
//                 <button className="p-3 text-gray-600 hover:text-purple-600 relative transition-all duration-300 bg-white/50 rounded-2xl hover:shadow-lg border border-gray-200/50">
//                   <span className="text-2xl">🔔</span>
//                   <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse font-bold">
//                     3
//                   </span>
//                 </button>
//               </div>
//               <div className="flex items-center space-x-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-3 shadow-2xl text-white">
//                 <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white font-bold shadow-inner backdrop-blur-sm">
//                   MP
//                 </div>
//                 <div className="text-right">
//                   <div className="font-bold">Officer Admin</div>
//                   <div className="text-sm text-blue-100">Administrator</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {[
//             { key: 'total', label: 'Total Complaints', color: 'from-blue-500 to-cyan-500', icon: '📢', filter: 'all' },
//             { key: 'pending', label: 'Pending Complaints', color: 'from-amber-500 to-orange-500', icon: '⏳', filter: 'pending' },
//             { key: 'resolved', label: 'Resolved Complaints', color: 'from-emerald-500 to-green-500', icon: '✅', filter: 'resolved' },
//             { key: 'urgent', label: 'Urgent Complaints', color: 'from-red-500 to-pink-500', icon: '🚨', filter: 'urgent' }
//           ].map((stat) => (
//             <div 
//               key={stat.key}
//               className={`bg-gradient-to-br ${stat.color} rounded-3xl p-6 text-white cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl border-2 border-white/20`}
//               onClick={() => setSelectedFilter(stat.filter)}
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-white/90 text-sm font-semibold">{stat.label}</p>
//                   <p className="text-4xl font-bold mt-3">{animatedStats[stat.key]}</p>
//                 </div>
//                 <div className="text-4xl opacity-90 transform hover:scale-110 transition-transform">
//                   {stat.icon}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Complaints Table Section */}
//         <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border-2 border-white/50 mb-8 overflow-hidden">
//           <div className="p-6 border-b border-gray-200/50 bg-gradient-to-r from-white to-blue-50/30">
//             <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
//               <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4 lg:mb-0">
//                 Complaints Management
//               </h2>
//               <div className="flex flex-col sm:flex-row gap-3 items-center">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Search complaints..."
//                     className="pl-10 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-64 bg-white/70 backdrop-blur-sm shadow-lg transition-all duration-300 text-base"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                   />
//                   <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">
//                     🔍
//                   </div>
//                 </div>
//                 <div className="flex space-x-2">
//                   {[
//                     { key: 'all', label: 'All', emoji: '🌐' },
//                     { key: 'pending', label: 'Pending', emoji: '⏳' },
//                     { key: 'in-progress', label: 'In Progress', emoji: '🔄' },
//                     { key: 'resolved', label: 'Resolved', emoji: '✅' },
//                     { key: 'urgent', label: 'Urgent', emoji: '🚨' }
//                   ].map(filter => (
//                     <button
//                       key={filter.key}
//                       className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg w-24 flex items-center justify-center ${
//                         selectedFilter === filter.key
//                           ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-xl'
//                           : 'bg-white/70 text-gray-700 hover:bg-gray-100 backdrop-blur-sm border-2 border-gray-200/50'
//                       }`}
//                       onClick={() => setSelectedFilter(filter.key)}
//                     >
//                       <span className="text-base mr-1">{filter.emoji}</span>
//                       {filter.label}
//                     </button>
//                   ))}
//                 </div>
//                 <select 
//                   className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white/70 backdrop-blur-sm shadow-lg transition-all duration-300 text-base w-48"
//                   value={selectedVillageFilter}
//                   onChange={(e) => setSelectedVillageFilter(e.target.value)}
//                 >
//                   <option value="all">🏘️ All Villages</option>
//                   {enhancedData.villages.map(village => (
//                     <option key={village.name} value={village.name}>
//                       {village.icon} {village.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           </div>

//           <div className="overflow-hidden">
//             <table className="w-full table-fixed">
//               <thead className="bg-gradient-to-r from-gray-50 to-blue-50/30 backdrop-blur-sm">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Complaint ID</th>
                  
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Contact</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Location</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Current Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Priority</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200/50">
//                 {filteredComplaints.map((complaint) => {
//                   const statusInfo = getStatusInfo(complaint);
//                   return (
//                     <tr key={complaint.id} className="hover:bg-gradient-to-r from-blue-50/30 to-purple-50/30 transition-all duration-300 group">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
//                           #{complaint.id}
//                         </div>
//                       </td>
          
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm text-gray-700 space-y-1">
//                           <div className="flex items-center space-x-2">
//                             <span className="text-base">📱</span>
//                             <span className="font-mono text-xs">{complaint.mobile}</span>
//                           </div>
//                           <div className="flex items-center space-x-2 text-xs">
//                             <span className="text-base">✉️</span>
//                             <span className="truncate max-w-[120px]">{complaint.email}</span>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
//                           {complaint.category}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm font-medium text-gray-900 flex items-center space-x-1">
//                           <span>📍</span>
//                           <span>{complaint.location}</span>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
//                           complaint.status === 'resolved' 
//                             ? 'bg-green-100 text-green-800 border border-green-200' 
//                             : complaint.status === 'in-progress'
//                             ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
//                             : 'bg-red-100 text-red-800 border border-red-200'
//                         }`}>
//                           {statusInfo.icon} {statusInfo.statusText}
//                         </span>
//                       </td>
// <td className="px-6 py-4 whitespace-normal break-words">
//   <div className={`px-3 py-2 rounded-lg text-xs font-semibold border ${statusInfo.bgColor} ${statusInfo.color} border-current`}>
//     <div className="flex items-center space-x-1">
//       <span className="text-sm">{statusInfo.icon}</span>
//       <span className="text-xs break-words">{statusInfo.text}</span>
//     </div>
//   </div>
// </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold border ${
//                           complaint.priority === 'high' 
//                             ? 'bg-red-100 text-red-700 border-red-300' 
//                             : complaint.priority === 'medium'
//                             ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
//                             : 'bg-green-100 text-green-700 border-green-300'
//                         }`}>
//                           {complaint.priority === 'high' && '🚨'}
//                           {complaint.priority === 'medium' && '⚠️'}
//                           {complaint.priority === 'low' && '💚'}
//                           {complaint.priority.toUpperCase()}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>

//           <div className="px-6 py-4 border-t border-gray-200/50 bg-gradient-to-r from-gray-50 to-blue-50/30">
//             <div className="flex items-center justify-between">
//               <div className="text-sm text-gray-700 font-medium">
//                 Showing <span className="text-purple-600">{filteredComplaints.length}</span> of{' '}
//                 <span className="text-purple-600">{filteredComplaints.length}</span> complaints
//               </div>
//               <div className="flex space-x-2">
//                 <button className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
//                   ← Previous
//                 </button>
//                 <button className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
//                   Next →
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Villages Section */}
//         <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border-2 border-white/50 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//               Villages & Areas Overview
//             </h2>
//             <div className="text-sm text-gray-600 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-xl font-medium border border-blue-200/50 shadow-lg">
//               💡 Click on complaint boxes to view details
//             </div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {enhancedData.villages.map((village, index) => (
//               <VillageCard key={index} village={village} />
//             ))}
//           </div>
//         </div>
//       </main>

//       {/* Floating Action Button */}
//       <div className="fixed bottom-6 right-6">
//         <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 flex items-center space-x-2 font-semibold text-base border-2 border-white/20">
//           <span className="text-xl">+</span>
//           <span>Add Complaint</span>
//         </button>
//       </div>

//       {/* Village Complaints Modal */}
//       {showVillageComplaints && (
//         <VillageComplaintsModal
//           villageName={selectedVillage}
//           complaintType={villageComplaintType}
//           onClose={() => setShowVillageComplaints(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default Dashboard;














import React, { useState, useEffect, useRef } from 'react';
import { enhancedData } from './dashboardData';
// import { socket } from "./socket";

import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedVillageFilter, setSelectedVillageFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  // const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showComplaintDetail, setShowComplaintDetail] = useState(false);
  const [showVillageComplaints, setShowVillageComplaints] = useState(false);
  const [villageComplaintType, setVillageComplaintType] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');
  const [complaints, setComplaints] = useState([]);

  const [animatedStats, setAnimatedStats] = useState({
    total: 0,
    pending: 0,
    resolved: 0,
    urgent: 0
  });


  useEffect(() => {
  async function loadComplaints() {
    // const res = await fetch("http://localhost:5000/complaints");
     const res = await fetch("https://constituency-comps-api.onrender.com/complaints");
    const data = await res.json();
    setComplaints(data);
  }

  loadComplaints();
   const interval = setInterval(loadComplaints, 5000);

  return () => clearInterval(interval);
}, []);

//   useEffect(() => {
//   socket.on("new_complaint", (complaint) => {
//     console.log("🚨 NEW COMPLAINT RECEIVED: ", complaint);
//     setComplaints((prev) => [complaint, ...prev]);
//   });

//   return () => socket.off("new_complaint");
// }, []);




useEffect(() => {
  setAnimatedStats((prev) => ({
    ...prev,
    total: complaints.length,
    pending: complaints.filter(c => c.status === "pending").length,
    resolved: complaints.filter(c => c.status === "resolved").length,
    urgent: complaints.filter(c => c.priority === "high").length
  }));
}, [complaints]);


  const modalContentRef = useRef(null);

  // Enhanced chart data with premium styling
  const getStatusChartData = () => {
    const statusCounts = {
      pending: enhancedData.complaints.filter(c => c.status === 'pending').length,
      'in-progress': enhancedData.complaints.filter(c => c.status === 'in-progress').length,
      resolved: enhancedData.complaints.filter(c => c.status === 'resolved').length
    };

    return {
      labels: ['Pending', 'In Progress', 'Resolved'],
      datasets: [
        {
          data: [statusCounts.pending, statusCounts['in-progress'], statusCounts.resolved],
          backgroundColor: [
            'rgba(245, 158, 11, 0.9)',
            'rgba(59, 130, 246, 0.9)',
            'rgba(16, 185, 129, 0.9)'
          ],
          borderColor: [
            'rgba(245, 158, 11, 1)',
            'rgba(59, 130, 246, 1)',
            'rgba(16, 185, 129, 1)'
          ],
          borderWidth: 3,
          hoverBorderWidth: 6,
          hoverOffset: 25,
          hoverBackgroundColor: [
            'rgba(245, 158, 11, 1)',
            'rgba(59, 130, 246, 1)',
            'rgba(16, 185, 129, 1)'
          ],
          shadowColor: 'rgba(0, 0, 0, 0.3)',
          shadowBlur: 15,
          shadowOffsetX: 5,
          shadowOffsetY: 5
        }
      ]
    };
  };

  const getCategoryChartData = () => {
    const categories = {};
    enhancedData.complaints.forEach(complaint => {
      categories[complaint.category] = (categories[complaint.category] || 0) + 1;
    });

    const sortedCategories = Object.entries(categories)
      .sort(([,a], [,b]) => b - a)
      .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});

    return {
      labels: Object.keys(sortedCategories),
      datasets: [
        {
          label: 'Complaints Count',
          data: Object.values(sortedCategories),
          backgroundColor: [
            'rgba(139, 92, 246, 0.9)',
            'rgba(59, 130, 246, 0.9)',
            'rgba(16, 185, 129, 0.9)',
            'rgba(245, 158, 11, 0.9)',
            'rgba(244, 63, 94, 0.9)',
            'rgba(6, 182, 212, 0.9)'
          ],
          borderColor: [
            'rgba(139, 92, 246, 1)',
            'rgba(59, 130, 246, 1)',
            'rgba(16, 185, 129, 1)',
            'rgba(245, 158, 11, 1)',
            'rgba(244, 63, 94, 1)',
            'rgba(6, 182, 212, 1)'
          ],
          borderWidth: 2,
          borderRadius: 15,
          borderSkipped: false,
          barPercentage: 0.7,
          categoryPercentage: 0.8,
          hoverBackgroundColor: [
            'rgba(139, 92, 246, 1)',
            'rgba(59, 130, 246, 1)',
            'rgba(16, 185, 129, 1)',
            'rgba(245, 158, 11, 1)',
            'rgba(244, 63, 94, 1)',
            'rgba(6, 182, 212, 1)'
          ],
          hoverBorderWidth: 4,
          hoverBorderColor: '#ffffff'
        }
      ]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '600',
            family: "'Inter', sans-serif"
          },
          color: '#cbd5e1'
        }
      },
      title: {
        display: true,
        font: {
          size: 16,
          weight: '700',
          family: "'Inter', sans-serif"
        },
        color: '#f8fafc',
        padding: 20
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(139, 92, 246, 0.5)',
        borderWidth: 2,
        cornerRadius: 12,
        displayColors: true,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.parsed.y || context.parsed}`;
          }
        }
      }
    },
    animation: {
      animateScale: true,
      animateRotate: true,
      duration: 2000,
      easing: 'easeOutElastic'
    }
  };

  const barChartOptions = {
    ...chartOptions,
    indexAxis: 'y',
    plugins: {
      ...chartOptions.plugins,
      title: {
        display: true,
        text: 'Complaints by Category',
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          drawBorder: false
        },
        ticks: {
          color: '#94a3b8',
          font: {
            size: 11,
            weight: '500'
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          drawBorder: false
        },
        ticks: {
          color: '#94a3b8',
          font: {
            size: 11,
            weight: '500'
          }
        }
      }
    }
  };

  const pieChartOptions = {
    ...chartOptions,
    plugins: {
      ...chartOptions.plugins,
      title: {
        display: true,
        text: 'Complaints Status Distribution',
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    },
    cutout: '45%'
  };

  // Counting animation effect
  // useEffect(() => {
  //   const duration = 1500;
  //   const steps = 50;
  //   const stepDuration = duration / steps;

  //   Object.keys(enhancedData.stats).forEach(stat => {
  //     let step = 0;
  //     const targetValue = enhancedData.stats[stat];
  //     const increment = targetValue / steps;

  //     const timer = setInterval(() => {
  //       step++;
  //       setAnimatedStats(prev => ({
  //         ...prev,
  //         [stat]: Math.min(Math.floor(increment * step), targetValue)
  //       }));

  //       if (step >= steps) {
  //         clearInterval(timer);
  //       }
  //     }, stepDuration);

  //     return () => clearInterval(timer);
  //   });
  // }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

const filteredComplaints = enhancedData.complaints.filter(complaint => {
  const matchesFilter =
    selectedFilter === 'all' ||
    complaint.status === selectedFilter ||
    (selectedFilter === 'urgent' && complaint.priority === 'high');

  const matchesVillage =
    selectedVillageFilter === 'all' ||
    complaint.location === selectedVillageFilter;

  const search = searchTerm.toLowerCase();

  const matchesSearch =
    complaint.citizenName.toLowerCase().includes(search) ||
    complaint.id.toLowerCase().includes(search) ||
    complaint.category.toLowerCase().includes(search) ||
    complaint.mobile?.toLowerCase().includes(search) ||     // ← Added
    complaint.email?.toLowerCase().includes(search) ||      // ← Added
    complaint.address?.toLowerCase().includes(search) ||    // ← Added
    complaint.location?.toLowerCase().includes(search);     // ← Already present but included for search

  return matchesFilter && matchesVillage && matchesSearch;
});


  const getVillageComplaintsByType = (villageName, type) => {
    return enhancedData.complaints.filter(complaint => {
      if (complaint.location !== villageName) return false;
      
      switch (type) {
        case 'new':
          return complaint.status === 'pending';
        case 'resolved':
          return complaint.status === 'resolved';
        case 'in-progress':
          return complaint.status === 'in-progress';
        case 'urgent':
          return complaint.priority === 'high';
        default:
          return true;
      }
    });
  };

  const handleVillageCardClick = (villageName, type) => {
    setSelectedVillage(villageName);
    setVillageComplaintType(type);
    setShowVillageComplaints(true);
  };

  const getStatusInfo = (complaint) => {
    const lastUpdate = complaint.timeline[complaint.timeline.length - 1];
    
    switch (complaint.status) {
      case 'pending':
        return {
          text: `Pending - ${lastUpdate.action}`,
          color: 'text-amber-400',
          bgColor: 'bg-amber-500/10',
          borderColor: 'border-amber-500/30',
          icon: '⏳',
          statusText: 'PENDING'
        };
      case 'in-progress':
        return {
          text: `In Progress - ${lastUpdate.action}`,
          color: 'text-blue-400',
          bgColor: 'bg-blue-500/10',
          borderColor: 'border-blue-500/30',
          icon: '🔄',
          statusText: 'IN PROGRESS'
        };
      case 'resolved':
        return {
          text: `Resolved - ${lastUpdate.action}`,
          color: 'text-emerald-400',
          bgColor: 'bg-emerald-500/10',
          borderColor: 'border-emerald-500/30',
          icon: '✅',
          statusText: 'RESOLVED'
        };
      default:
        return {
          text: `Unknown - ${lastUpdate.action}`,
          color: 'text-slate-400',
          bgColor: 'bg-slate-500/10',
          borderColor: 'border-slate-500/30',
          icon: '❓',
          statusText: 'UNKNOWN'
        };
    }
  };

  useEffect(() => {
    if (showComplaintDetail || showVillageComplaints) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showComplaintDetail, showVillageComplaints]);

  const StatCard = ({ title, value, icon, color, onClick }) => (
    <div 
      className="relative group cursor-pointer transform hover:scale-105 transition-all duration-300"
      onClick={onClick}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition duration-500"></div>
      <div className="relative bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-semibold mb-2">{title}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
          </div>
          <div className={`text-2xl p-3 rounded-xl bg-gradient-to-br ${color} text-white shadow-lg`}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );

  const VillageComplaintsModal = ({ villageName, complaintType, onClose }) => {
    const complaints = getVillageComplaintsByType(villageName, complaintType);
    const typeLabels = {
      'new': 'New Complaints',
      'resolved': 'Resolved Complaints',
      'in-progress': 'In Progress Complaints',
      'urgent': 'Urgent Complaints'
    };

    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-xl">
        <div className="bg-slate-800 rounded-3xl w-full max-w-7xl max-h-[90vh] overflow-hidden border border-slate-700 shadow-2xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">{villageName}</h2>
                <p className="text-blue-100 mt-1 text-lg">
                  {typeLabels[complaintType]} ({complaints.length})
                </p>
              </div>
              <button 
                onClick={onClose}
                className="text-white hover:text-blue-200 text-2xl font-light bg-blue-700/50 hover:bg-blue-600/50 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 backdrop-blur-sm"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Complaints Table */}
          <div className="max-h-[70vh] overflow-y-auto">
            <table className="w-full">
              <thead className="bg-slate-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Complaint ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Current Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Priority</th>
                </tr>
              </thead>
              <tbody className="bg-slate-800 divide-y divide-slate-700">
                {complaints.map((complaint) => {
                  const statusInfo = getStatusInfo(complaint);
                  return (
                    <tr key={complaint.id} className="hover:bg-slate-700/50 transition-all duration-300">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-white">
                          #{complaint.id}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-300 space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-base">📱</span>
                            <span className="font-mono text-xs bg-slate-700 px-2 py-1 rounded">{complaint.mobile}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-xs">
                            <span className="text-base">✉️</span>
                            <span className="truncate max-w-[120px] bg-slate-700 px-2 py-1 rounded">{complaint.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                          {complaint.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-white flex items-center space-x-1">
                          <span>📍</span>
                          <span>{complaint.location}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                          complaint.status === 'resolved' 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                            : complaint.status === 'in-progress'
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}>
                          {statusInfo.icon} {statusInfo.statusText}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`px-3 py-2 rounded-lg text-xs font-semibold border ${statusInfo.bgColor} ${statusInfo.color} ${statusInfo.borderColor} max-w-xs`}>
                          <div className="flex items-center space-x-1">
                            <span className="text-sm">{statusInfo.icon}</span>
                            <span className="text-xs truncate">{statusInfo.text}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold border ${
                          complaint.priority === 'high' 
                            ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' 
                            : complaint.priority === 'medium'
                            ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                            : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                        }`}>
                          {complaint.priority === 'high' && '🚨'}
                          {complaint.priority === 'medium' && '⚠️'}
                          {complaint.priority === 'low' && '💚'}
                          {complaint.priority.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const VillageCard = ({ village }) => {
    const resolutionRate = Math.round((village.resolved / village.complaints) * 100);
    
    const getVillageColorScheme = (villageName) => {
      const schemes = {
        'Atchampet': { 
          progress: 'bg-gradient-to-r from-purple-500 to-pink-500',
          card: 'bg-gradient-to-br from-purple-500/10 to-pink-500/10',
          border: 'border-purple-500/30',
          iconBg: 'bg-gradient-to-br from-purple-500 to-pink-500'
        },
        'Chennaram': { 
          progress: 'bg-gradient-to-r from-blue-500 to-cyan-500',
          card: 'bg-gradient-to-br from-blue-500/10 to-cyan-500/10',
          border: 'border-blue-500/30',
          iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-500'
        },
        'Chinthakuntla': { 
          progress: 'bg-gradient-to-r from-emerald-500 to-green-500',
          card: 'bg-gradient-to-br from-emerald-500/10 to-green-500/10',
          border: 'border-emerald-500/30',
          iconBg: 'bg-gradient-to-br from-emerald-500 to-green-500'
        },
        'Gazinagar': { 
          progress: 'bg-gradient-to-r from-amber-500 to-orange-500',
          card: 'bg-gradient-to-br from-amber-500/10 to-orange-500/10',
          border: 'border-amber-500/30',
          iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500'
        },
        'Gottimukkala': { 
          progress: 'bg-gradient-to-r from-rose-500 to-pink-500',
          card: 'bg-gradient-to-br from-rose-500/10 to-pink-500/10',
          border: 'border-rose-500/30',
          iconBg: 'bg-gradient-to-br from-rose-500 to-pink-500'
        },
        'Gummadavally': { 
          progress: 'bg-gradient-to-r from-indigo-500 to-violet-500',
          card: 'bg-gradient-to-br from-indigo-500/10 to-violet-500/10',
          border: 'border-indigo-500/30',
          iconBg: 'bg-gradient-to-br from-indigo-500 to-violet-500'
        }
      };
      
      return schemes[villageName] || schemes['Atchampet'];
    };

    const colors = getVillageColorScheme(village.name);

    const villageStats = {
      new: village.pending,
      resolved: village.resolved,
      inProgress: Math.floor(village.pending * 0.6),
      urgent: Math.floor(village.pending * 0.3)
    };

    return (
      <div className={`relative overflow-hidden rounded-2xl p-6 transition-all duration-500 group border ${colors.border} ${colors.card} hover:shadow-2xl shadow-lg backdrop-blur-sm`}>
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-white group-hover:scale-105 transition-transform duration-300">
                {village.name}
              </h3>
              <p className="text-slate-400 text-sm mt-2 font-medium">
                {village.complaints} total complaints • {resolutionRate}% resolved
              </p>
            </div>
            <div className={`text-3xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 p-3 rounded-xl text-white shadow-lg ${colors.iconBg}`}>
              {village.icon}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-slate-400">Resolution Progress</span>
              <span className="text-lg font-bold text-white bg-slate-700 px-3 py-1 rounded-full">
                {resolutionRate}%
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-2 rounded-full transition-all duration-1000 ease-out ${colors.progress} shadow-lg`}
                style={{ width: `${resolutionRate}%` }}
              ></div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div 
              onClick={() => handleVillageCardClick(village.name, 'new')}
              className="bg-gradient-to-br from-amber-500 to-orange-500 text-white p-4 rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl font-bold">{villageStats.new}</div>
                  <div className="text-amber-100 text-sm font-medium mt-1">New</div>
                </div>
                <div className="text-xl opacity-90">🆕</div>
              </div>
            </div>

            <div 
              onClick={() => handleVillageCardClick(village.name, 'in-progress')}
              className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-4 rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl font-bold">{villageStats.inProgress}</div>
                  <div className="text-blue-100 text-sm font-medium mt-1">In Progress</div>
                </div>
                <div className="text-xl opacity-90">🔄</div>
              </div>
            </div>

            <div 
              onClick={() => handleVillageCardClick(village.name, 'resolved')}
              className="bg-gradient-to-br from-emerald-500 to-green-500 text-white p-4 rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl font-bold">{villageStats.resolved}</div>
                  <div className="text-emerald-100 text-sm font-medium mt-1">Resolved</div>
                </div>
                <div className="text-xl opacity-90">✅</div>
              </div>
            </div>

            <div 
              onClick={() => handleVillageCardClick(village.name, 'urgent')}
              className="bg-gradient-to-br from-rose-500 to-pink-500 text-white p-4 rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl font-bold">{villageStats.urgent}</div>
                  <div className="text-rose-100 text-sm font-medium mt-1">Urgent</div>
                </div>
                <div className="text-xl opacity-90">🚨</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
<header className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50 sticky top-0 z-40">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-20">
      <div className="flex items-center space-x-4">

        {/* LEFT LOGO */}
        <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center bg-white">
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Indian_National_Congress_hand_logo.svg/2048px-Indian_National_Congress_hand_logo.svg.png"
    alt="Congress Logo"
    className="w-full h-full object-contain"
  />
</div>

        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Devarakonda Constituency Dashboard
          </h1>
          <p className="text-slate-400 text-sm">Real-time Public Grievance Monitoring</p>
        </div>
      </div>

      {/* DATE + TIME */}
      <div className="text-center bg-slate-800/60 backdrop-blur-sm px-4 py-2 rounded-xl border border-slate-700/50 shadow-lg">
        <div className="text-slate-400 text-sm font-semibold">
          {currentTime.toLocaleDateString('en-IN', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
        <div className="text-white text-lg font-bold mt-1">
          {currentTime.toLocaleTimeString('en-IN')}
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* NOTIFICATION BUTTON */}
        <button className="p-3 text-slate-400 hover:text-white transition-all duration-300 bg-slate-800/60 backdrop-blur-sm rounded-2xl hover:shadow-lg border border-slate-700/50 relative">
          <span className="text-xl">🔔</span>
          <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse font-bold">
            3
          </span>
        </button>
              <div className="flex items-center space-x-3 bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-3 shadow-xl border border-slate-600/50">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                  ADM
                </div>
                <div className="text-right">
                  <div className="font-bold text-white text-sm">Officer Admin</div>
                  <div className="text-slate-400 text-xs">Administrator</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Cards - Compact for viewport fit */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard 
  title="Total Complaints" 
  value={animatedStats.total} 
  icon="📊"
  color="from-blue-500 to-cyan-500"
  onClick={() => setSelectedFilter('all')}
/>
          <StatCard 
            title="Pending Complaints" 
            value={animatedStats.pending} 
            icon="⏳"
            color="from-amber-500 to-orange-500"
            onClick={() => setSelectedFilter('pending')}
          />
          <StatCard 
            title="Resolved Complaints" 
            value={animatedStats.resolved} 
            icon="✅"
            color="from-emerald-500 to-green-500"
            onClick={() => setSelectedFilter('resolved')}
          />
          <StatCard 
            title="Urgent Complaints" 
            value={animatedStats.urgent} 
            icon="🚨"
            color="from-rose-500 to-pink-500"
            onClick={() => setSelectedFilter('urgent')}
          />
        </div>



        {/* Villages Section */}
        <div className="bg-slate-800 rounded-2xl shadow-xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">
              Villages & Areas Overview
            </h2>
            <div className="text-sm text-slate-400 bg-slate-700/50 px-4 py-2 rounded-xl font-medium border border-slate-600 shadow-lg">
              💡 Click on complaint boxes to view details
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enhancedData.villages.map((village, index) => (
              <VillageCard key={index} village={village} />
            ))}
          </div>
        </div>



                {/* Charts Section - Compact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Pie Chart */}
          <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700/50">
            <div className="h-64">
              <Pie data={getStatusChartData()} options={pieChartOptions} />
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700/50">
            <div className="h-64">
              <Bar data={getCategoryChartData()} options={barChartOptions} />
            </div>
          </div>
        </div>

        {/* Complaints Table Section */}
        <div className="bg-slate-800 rounded-2xl shadow-xl border border-slate-700/50 mb-6 overflow-hidden">
          <div className="p-6 border-b border-slate-700/50 bg-slate-700/20">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <h2 className="text-xl font-bold text-white mb-4 lg:mb-0">
                Complaints Management
              </h2>
              <div className="flex flex-col sm:flex-row gap-3 items-center">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search complaints..."
                    className="pl-10 pr-4 py-3 border-2 border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 w-64 bg-slate-700/50 backdrop-blur-sm shadow-lg transition-all duration-300 text-sm text-white placeholder-slate-400"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-lg">
                    🔍
                  </div>
                </div>
                <div className="flex space-x-2">
                  {[
                    { key: 'all', label: 'All', emoji: '🌐' },
                    { key: 'pending', label: 'Pending', emoji: '⏳' },
                    { key: 'in-progress', label: 'In Progress', emoji: '🔄' },
                    { key: 'resolved', label: 'Resolved', emoji: '✅' },
                    { key: 'urgent', label: 'Urgent', emoji: '🚨' }
                  ].map(filter => (
                    <button
                      key={filter.key}
                      className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg w-24 flex items-center justify-center ${
                        selectedFilter === filter.key
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-xl'
                          : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600 backdrop-blur-sm border-2 border-slate-600'
                      }`}
                      onClick={() => setSelectedFilter(filter.key)}
                    >
                      <span className="text-base mr-1">{filter.emoji}</span>
                      {filter.label}
                    </button>
                  ))}
                </div>
                <select 
                  className="px-4 py-3 border-2 border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 bg-slate-700/50 backdrop-blur-sm shadow-lg transition-all duration-300 text-sm text-white w-48"
                  value={selectedVillageFilter}
                  onChange={(e) => setSelectedVillageFilter(e.target.value)}
                >
                  <option value="all" className="bg-slate-800">🏘️ All Villages</option>
                  {enhancedData.villages.map(village => (
                    <option key={village.name} value={village.name} className="bg-slate-800">
                      {village.icon} {village.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-700/30">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Complaint ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Current Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filteredComplaints.map((complaint) => {
                  const statusInfo = getStatusInfo(complaint);
                  return (
                    <tr key={complaint.id} className="hover:bg-slate-700/30 transition-all duration-300">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-white">
                          #{complaint.id}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-300 space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-base">📱</span>
                            <span className="font-mono text-xs bg-slate-700 px-2 py-1 rounded">{complaint.mobile}</span>
                          </div>
                          {/* <div className="flex items-center space-x-2 text-xs">
                            <span className="text-base">✉️</span>
                            <span className="truncate max-w-[120px] bg-slate-700 px-2 py-1 rounded">{complaint.email}</span>
                          </div> */}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                          {complaint.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-white flex items-center space-x-1">
                          <span>📍</span>
                          <span>{complaint.location}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                          complaint.status === 'resolved' 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                            : complaint.status === 'in-progress'
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}>
                          {statusInfo.icon} {statusInfo.statusText}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-normal break-words">
                        <div className={`px-3 py-2 rounded-lg text-xs font-semibold border ${statusInfo.bgColor} ${statusInfo.color} ${statusInfo.borderColor}`}>
                          <div className="flex items-center space-x-1">
                            <span className="text-sm">{statusInfo.icon}</span>
                            <span className="text-xs break-words">{statusInfo.text}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold border ${
                          complaint.priority === 'high' 
                            ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' 
                            : complaint.priority === 'medium'
                            ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                            : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                        }`}>
                          {complaint.priority === 'high' && '🚨'}
                          {complaint.priority === 'medium' && '⚠️'}
                          {complaint.priority === 'low' && '💚'}
                          {complaint.priority.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-slate-700/50 bg-slate-700/20">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-400 font-medium">
                Showing <span className="text-purple-400">{filteredComplaints.length}</span> of{' '}
                <span className="text-purple-400">{filteredComplaints.length}</span> complaints
              </div>
              <div className="flex space-x-2">
                <button className="px-4 py-2 border border-slate-600 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  ← Previous
                </button>
                <button className="px-4 py-2 border border-slate-600 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 flex items-center space-x-2 font-semibold text-sm border border-white/20 backdrop-blur-sm">
          <span className="text-xl">+</span>
          <span>Add Complaint</span>
        </button>
      </div>

      {/* Village Complaints Modal */}
      {showVillageComplaints && (
        <VillageComplaintsModal
          villageName={selectedVillage}
          complaintType={villageComplaintType}
          onClose={() => setShowVillageComplaints(false)}
        />
      )}

      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600 rounded-full blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>
    </div>
  );
};

export default Dashboard;























































































