const dashboardData = {
  stats: {
    total: 1247,
    pending: 342,
    resolved: 782,
    urgent: 123
  },
  villages: [
    { 
      name: 'Atchampet', 
      complaints: 45, 
      resolved: 32, 
      pending: 13,
      color: 'emerald',
      icon: '🏘️',
      issues: ['Roads', 'Water', 'Sanitation']
    },
    { 
      name: 'Chennaram', 
      complaints: 67, 
      resolved: 45, 
      pending: 22,
      color: 'amber',
      icon: '🛣️',
      issues: ['Electricity', 'Roads']
    },
    { 
      name: 'Chinthakuntla', 
      complaints: 89, 
      resolved: 23, 
      pending: 66,
      color: 'rose',
      icon: '🏭',
      issues: ['Water', 'Health', 'Education']
    },
    { 
      name: 'Gazinagar', 
      complaints: 23, 
      resolved: 18, 
      pending: 5,
      color: 'emerald',
      icon: '🏡',
      issues: ['Roads', 'Parks']
    },
    { 
      name: 'Gottimukkala', 
      complaints: 56, 
      resolved: 42, 
      pending: 14,
      color: 'amber',
      icon: '🏢',
      issues: ['Electricity', 'Water']
    },
    { 
      name: 'Gummadavally', 
      complaints: 34, 
      resolved: 30, 
      pending: 4,
      color: 'emerald',
      icon: '🌳',
      issues: ['Agriculture', 'Roads']
    }
  ],
  complaints: [
    {
      id: 'CMP-1256',
      citizenName: 'Ramesh Kumar',
      mobile: '+91 9876543210',
      email: 'ramesh.kumar@email.com',
      address: '12-A, Atchampet, Devarakonda - 508248',
      category: 'Roads',
      location: 'Atchampet',
      date: '2024-01-15',
      status: 'pending',
      priority: 'high',
      description: 'Main road near Atchampet market has huge potholes causing traffic jams and accidents. Need immediate repair work to prevent accidents. The situation is particularly dangerous during rainy season when these potholes get filled with water and become invisible to commuters.',
      attachments: ['road_damage.jpg', 'location_map.pdf'],
      timeline: [
        { date: '2024-01-15', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-16', action: 'Forwarded to PWD Department', officer: 'Clerk Rajesh' }
      ]
    },
    {
      id: 'CMP-1255',
      citizenName: 'Sita Devi',
      mobile: '+91 8765432109',
      email: 'sita.devi@email.com',
      address: '45, Chennaram, Devarakonda - 508248',
      category: 'Electricity',
      location: 'Chennaram',
      date: '2024-01-14',
      status: 'in-progress',
      priority: 'medium',
      description: 'No electricity in Chennaram area for past 48 hours. Affecting daily life and business operations. Urgent restoration needed. Local businesses are suffering financial losses due to power outage.',
      attachments: [],
      timeline: [
        { date: '2024-01-14', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-14', action: 'Assigned to Electrical Department', officer: 'Supervisor Kumar' },
        { date: '2024-01-15', action: 'Technician Visited Site', officer: 'Electrician Mahesh' }
      ]
    },
    {
      id: 'CMP-1254',
      citizenName: 'Arun Patel',
      mobile: '+91 7654321098',
      email: 'arun.patel@email.com',
      address: '78, Chinthakuntla, Devarakonda - 508248',
      category: 'Water',
      location: 'Chinthakuntla',
      date: '2024-01-13',
      status: 'resolved',
      priority: 'low',
      description: 'Irregular water supply in Chinthakuntla. Water comes only 1 hour per day, affecting daily household activities. Residents are forced to purchase water from private tankers.',
      attachments: ['water_supply.docx'],
      timeline: [
        { date: '2024-01-13', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-13', action: 'Forwarded to Water Board', officer: 'Clerk Priya' },
        { date: '2024-01-14', action: 'Pipeline Repair Completed', officer: 'Engineer Ravi' },
        { date: '2024-01-14', action: 'Issue Resolved', officer: 'Supervisor Meena' }
      ]
    }
  ]
  };







   export const enhancedData = {
  ...dashboardData,
  complaints: [
    // Atchampet Complaints
    {
      id: 'CMP-1256',
      citizenName: 'Ramesh Kumar',
      mobile: '+91 9876543210',
      email: 'ramesh.kumar@email.com',
      address: '12-A, Atchampet, Devarakonda - 508248',
      category: 'Roads',
      location: 'Atchampet',
      date: '2024-01-15',
      status: 'pending',
      priority: 'high',
      assignedTo: 'Ramarao',
      description: 'Main road near Atchampet market has huge potholes causing traffic jams and accidents.',
      attachments: ['road_damage.jpg', 'location_map.pdf'],
      timeline: [
        { date: '2024-01-15', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-16', action: 'Forwarded to PWD Department', officer: 'Clerk Rajesh' }
      ]
    },
    {
      id: 'CMP-1257',
      citizenName: 'Suresh Reddy',
      mobile: '+91 9123456789',
      email: 'suresh.reddy@email.com',
      address: '25, Atchampet, Devarakonda - 508248',
      category: 'Water',
      location: 'Atchampet',
      date: '2024-01-14',
      status: 'in-progress',
      priority: 'medium',
      assignedTo: 'Ramarao',
      description: 'Water pipeline leakage near Atchampet park.',
      attachments: [],
      timeline: [
        { date: '2024-01-14', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-15', action: 'Technician Assigned', officer: 'Supervisor Kumar' }
      ]
    },
    {
      id: 'CMP-1258',
      citizenName: 'Geeta Sharma',
      mobile: '+91 8765432198',
      email: 'geeta.sharma@email.com',
      address: '8, Atchampet, Devarakonda - 508248',
      category: 'Electricity',
      location: 'Atchampet',
      date: '2024-01-13',
      status: 'resolved',
      priority: 'low',
      resolvedDate: '2024-01-14',
      description: 'Street light not working in Atchampet lane 5.',
      attachments: [],
      timeline: [
        { date: '2024-01-13', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-14', action: 'Repair Completed', officer: 'Electrician Mahesh' }
      ]
    },

    // Chennaram Complaints
    {
      id: 'CMP-1255',
      citizenName: 'Sita Devi',
      mobile: '+91 8765432109',
      email: 'sita.devi@email.com',
      address: '45, Chennaram, Devarakonda - 508248',
      category: 'Electricity',
      location: 'Chennaram',
      date: '2024-01-14',
      status: 'in-progress',
      priority: 'medium',
      assignedTo: 'Ramarao',
      description: 'No electricity in Chennaram area for past 48 hours.',
      attachments: [],
      timeline: [
        { date: '2024-01-14', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-14', action: 'Assigned to Electrical Department', officer: 'Supervisor Kumar' }
      ]
    },
    {
      id: 'CMP-1259',
      citizenName: 'Rajesh Kumar',
      mobile: '+91 7654321987',
      email: 'rajesh.kumar@email.com',
      address: '32, Chennaram, Devarakonda - 508248',
      category: 'Roads',
      location: 'Chennaram',
      date: '2024-01-12',
      status: 'pending',
      priority: 'high',
      assignedTo: 'Ramarao',
      description: 'Road digging work incomplete causing accidents.',
      attachments: ['road_photos.jpg'],
      timeline: [
        { date: '2024-01-12', action: 'Complaint Registered', officer: 'System' }
      ]
    },
    {
      id: 'CMP-1260',
      citizenName: 'Meena Patel',
      mobile: '+91 6543219876',
      email: 'meena.patel@email.com',
      address: '67, Chennaram, Devarakonda - 508248',
      category: 'Sanitation',
      location: 'Chennaram',
      date: '2024-01-11',
      status: 'resolved',
      priority: 'medium',
      resolvedDate: '2024-01-13',
      description: 'Garbage accumulation near Chennaram market.',
      attachments: [],
      timeline: [
        { date: '2024-01-11', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-12', action: 'Cleaning Completed', officer: 'Sanitation Worker' }
      ]
    },

    // Chinthakuntla Complaints
    {
      id: 'CMP-1254',
      citizenName: 'Arun Patel',
      mobile: '+91 7654321098',
      email: 'arun.patel@email.com',
      address: '78, Chinthakuntla, Devarakonda - 508248',
      category: 'Water',
      location: 'Chinthakuntla',
      date: '2024-01-13',
      status: 'resolved',
      priority: 'low',
      resolvedDate: '2024-01-14',
      description: 'Irregular water supply in Chinthakuntla.',
      attachments: ['water_supply.docx'],
      timeline: [
        { date: '2024-01-13', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-13', action: 'Forwarded to Water Board', officer: 'Clerk Priya' }
      ]
    },
    {
      id: 'CMP-1261',
      citizenName: 'Priya Singh',
      mobile: '+91 9876543211',
      email: 'priya.singh@email.com',
      address: '15, Chinthakuntla, Devarakonda - 508248',
      category: 'Health',
      location: 'Chinthakuntla',
      date: '2024-01-10',
      status: 'pending',
      priority: 'high',
      assignedTo: 'Ramarao',
      description: 'Mosquito breeding in stagnant water.',
      attachments: ['mosquito_photos.jpg'],
      timeline: [
        { date: '2024-01-10', action: 'Complaint Registered', officer: 'System' }
      ]
    },
    {
      id: 'CMP-1262',
      citizenName: 'Vikram Reddy',
      mobile: '+91 8765432112',
      email: 'vikram.reddy@email.com',
      address: '42, Chinthakuntla, Devarakonda - 508248',
      category: 'Electricity',
      location: 'Chinthakuntla',
      date: '2024-01-09',
      status: 'in-progress',
      priority: 'medium',
      assignedTo: 'Ramarao',
      description: 'Power fluctuations in Chinthakuntla area.',
      attachments: [],
      timeline: [
        { date: '2024-01-09', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-10', action: 'Under Investigation', officer: 'Electric Dept' }
      ]
    },

    // Gazinagar Complaints
    {
      id: 'CMP-1253',
      citizenName: 'Priya Sharma',
      mobile: '+91 6543210987',
      email: 'priya.sharma@email.com',
      address: '23, Gazinagar, Devarakonda - 508248',
      category: 'Sanitation',
      location: 'Gazinagar',
      date: '2024-01-12',
      status: 'pending',
      priority: 'high',
      assignedTo: 'Ramarao',
      description: 'Garbage not collected for 5 days.',
      attachments: ['garbage_photos.jpg'],
      timeline: [
        { date: '2024-01-12', action: 'Complaint Registered', officer: 'System' }
      ]
    },
    {
      id: 'CMP-1263',
      citizenName: 'Anil Kumar',
      mobile: '+91 9123456780',
      email: 'anil.kumar@email.com',
      address: '56, Gazinagar, Devarakonda - 508248',
      category: 'Roads',
      location: 'Gazinagar',
      date: '2024-01-11',
      status: 'resolved',
      priority: 'low',
      resolvedDate: '2024-01-13',
      description: 'Road repair completed successfully.',
      attachments: [],
      timeline: [
        { date: '2024-01-11', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-12', action: 'Repair Work Started', officer: 'PWD Dept' }
      ]
    },
    {
      id: 'CMP-1264',
      citizenName: 'Sunita Devi',
      mobile: '+91 8765432101',
      email: 'sunita.devi@email.com',
      address: '34, Gazinagar, Devarakonda - 508248',
      category: 'Water',
      location: 'Gazinagar',
      date: '2024-01-10',
      status: 'in-progress',
      priority: 'medium',
      assignedTo: 'Ramarao',
      description: 'Water quality issues in Gazinagar.',
      attachments: ['water_sample.pdf'],
      timeline: [
        { date: '2024-01-10', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-11', action: 'Sample Collected', officer: 'Water Board' }
      ]
    },

    // Gottimukkala Complaints
    {
      id: 'CMP-1252',
      citizenName: 'Mohan Reddy',
      mobile: '+91 5432109876',
      email: 'mohan.reddy@email.com',
      address: '56, Gottimukkala, Devarakonda - 508248',
      category: 'Water',
      location: 'Gottimukkala',
      date: '2024-01-11',
      status: 'in-progress',
      priority: 'medium',
      assignedTo: 'Ramarao',
      description: 'Water contamination issue in Gottimukkala.',
      attachments: ['water_sample.pdf', 'medical_reports.pdf'],
      timeline: [
        { date: '2024-01-11', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-11', action: 'Urgent - Forwarded to Water Quality', officer: 'Supervisor Kumar' }
      ]
    },
    {
      id: 'CMP-1265',
      citizenName: 'Ravi Shankar',
      mobile: '+91 9876543222',
      email: 'ravi.shankar@email.com',
      address: '78, Gottimukkala, Devarakonda - 508248',
      category: 'Electricity',
      location: 'Gottimukkala',
      date: '2024-01-09',
      status: 'pending',
      priority: 'high',
      assignedTo: 'Ramarao',
      description: 'Transformer issues in Gottimukkala.',
      attachments: [],
      timeline: [
        { date: '2024-01-09', action: 'Complaint Registered', officer: 'System' }
      ]
    },
    {
      id: 'CMP-1266',
      citizenName: 'Kavita Singh',
      mobile: '+91 8765432333',
      email: 'kavita.singh@email.com',
      address: '12, Gottimukkala, Devarakonda - 508248',
      category: 'Roads',
      location: 'Gottimukkala',
      date: '2024-01-08',
      status: 'resolved',
      priority: 'low',
      resolvedDate: '2024-01-10',
      description: 'Speed breaker installation completed.',
      attachments: [],
      timeline: [
        { date: '2024-01-08', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-09', action: 'Work Completed', officer: 'PWD Dept' }
      ]
    },

    // Gummadavally Complaints
    {
      id: 'CMP-1251',
      citizenName: 'Lakshmi Bai',
      mobile: '+91 4321098765',
      email: 'lakshmi.bai@email.com',
      address: '34, Gummadavally, Devarakonda - 508248',
      category: 'Roads',
      location: 'Gummadavally',
      date: '2024-01-10',
      status: 'resolved',
      priority: 'low',
      resolvedDate: '2024-01-13',
      description: 'Street lights not working in Gummadavally.',
      attachments: [],
      timeline: [
        { date: '2024-01-10', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-11', action: 'Assigned to Electrical Dept', officer: 'Clerk Priya' }
      ]
    },
    {
      id: 'CMP-1267',
      citizenName: 'Suresh Kumar',
      mobile: '+91 9123456788',
      email: 'suresh.kumar@email.com',
      address: '45, Gummadavally, Devarakonda - 508248',
      category: 'Agriculture',
      location: 'Gummadavally',
      date: '2024-01-09',
      status: 'pending',
      priority: 'medium',
      assignedTo: 'Ramarao',
      description: 'Irrigation water supply issues.',
      attachments: [],
      timeline: [
        { date: '2024-01-09', action: 'Complaint Registered', officer: 'System' }
      ]
    },
    {
      id: 'CMP-1268',
      citizenName: 'Radha Krishna',
      mobile: '+91 8765432444',
      email: 'radha.krishna@email.com',
      address: '67, Gummadavally, Devarakonda - 508248',
      category: 'Health',
      location: 'Gummadavally',
      date: '2024-01-08',
      status: 'in-progress',
      priority: 'high',
      assignedTo: 'Ramarao',
      description: 'Medical camp organization request.',
      attachments: ['request_letter.pdf'],
      timeline: [
        { date: '2024-01-08', action: 'Complaint Registered', officer: 'System' },
        { date: '2024-01-09', action: 'Under Process', officer: 'Health Dept' }
      ]
    }
  ]
    };