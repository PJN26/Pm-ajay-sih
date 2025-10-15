import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Agency from '../models/Agency.js';
import Role from '../models/Role.js';
import Component from '../models/Component.js';
import dotenv from 'dotenv';

dotenv.config();

// Components to seed
const components = [
  {
    component_name: 'PM-AJAY Infrastructure',
    description: 'Infrastructure development for health facilities',
    budget_allocated: 50000000000,
    is_active: true
  },
  {
    component_name: 'Health Systems Strengthening',
    description: 'Strengthening health systems and governance',
    budget_allocated: 30000000000,
    is_active: true
  },
  {
    component_name: 'Community Health Programs',
    description: 'Community-based health interventions',
    budget_allocated: 20000000000,
    is_active: true
  }
];

// Roles to seed
const roles = [
  {
    role_name: 'Central Administrator',
    description: 'Full system access with all permissions',
    permissions: new Map([
      ['all', true],
      ['manage_users', true],
      ['manage_agencies', true],
      ['manage_projects', true],
      ['view_reports', true],
      ['system_admin', true]
    ])
  },
  {
    role_name: 'State Officer',
    description: 'State-level management and oversight',
    permissions: new Map([
      ['view_all_projects', true],
      ['edit_state_projects', true],
      ['manage_state_agencies', true],
      ['view_reports', true],
      ['upload_documents', true]
    ])
  },
  {
    role_name: 'District Officer',
    description: 'District-level project management',
    permissions: new Map([
      ['view_district_projects', true],
      ['edit_district_projects', true],
      ['upload_documents', true],
      ['update_milestones', true],
      ['view_reports', true]
    ])
  },
  {
    role_name: 'Agency User',
    description: 'Executing agency project management',
    permissions: new Map([
      ['view_assigned_projects', true],
      ['update_project_status', true],
      ['upload_deliverables', true],
      ['report_progress', true]
    ])
  },
  {
    role_name: 'Technical Support',
    description: 'Technical assistance and quality assurance',
    permissions: new Map([
      ['view_all_projects', true],
      ['provide_technical_guidance', true],
      ['quality_assurance', true],
      ['view_reports', true]
    ])
  },
  {
    role_name: 'Auditor',
    description: 'Audit and compliance monitoring',
    permissions: new Map([
      ['view_all_projects', true],
      ['view_all_reports', true],
      ['audit_trail_access', true],
      ['financial_review', true]
    ])
  }
];

// Agencies to seed (will be populated with component_id after components are created)
const agencies = [
  {
    agency_name: 'State Health Department - Uttar Pradesh',
    agency_type: 'STATE',
    state: 'Uttar Pradesh',
    contact_person: 'Dr. Rajesh Kumar',
    email: 'shd.up@pmajay.gov.in',
    phone: '+91-522-2345678',
    address: 'State Health Office, Lucknow',
    is_active: true,
    registration_number: 'SHD-UP-001'
  },
  {
    agency_name: 'District Health Society - Lucknow',
    agency_type: 'DISTRICT',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    contact_person: 'Dr. Priya Sharma',
    email: 'dhs.lucknow@pmajay.gov.in',
    phone: '+91-522-3456789',
    address: 'DHS Office, Lucknow',
    is_active: true,
    registration_number: 'DHS-LKO-001'
  },
  {
    agency_name: 'State Rural Health Mission - Maharashtra',
    agency_type: 'STATE',
    state: 'Maharashtra',
    contact_person: 'Dr. Amit Patel',
    email: 'srhm.mh@pmajay.gov.in',
    phone: '+91-22-23456789',
    address: 'SRHM Office, Mumbai',
    is_active: true,
    registration_number: 'SRHM-MH-002'
  },
  {
    agency_name: 'State Health Department - Bihar',
    agency_type: 'STATE',
    state: 'Bihar',
    contact_person: 'Dr. Sunita Singh',
    email: 'shd.bihar@pmajay.gov.in',
    phone: '+91-612-2345678',
    address: 'State Health Office, Patna',
    is_active: true,
    registration_number: 'SHD-BR-003'
  },
  {
    agency_name: 'District Planning Unit - Patna',
    agency_type: 'DISTRICT',
    state: 'Bihar',
    district: 'Patna',
    contact_person: 'Mr. Ramesh Yadav',
    email: 'dpu.patna@pmajay.gov.in',
    phone: '+91-612-3456789',
    address: 'DPU Office, Patna',
    is_active: true,
    registration_number: 'DPU-PTN-004'
  },
  {
    agency_name: 'State Health Department - West Bengal',
    agency_type: 'STATE',
    state: 'West Bengal',
    contact_person: 'Dr. Anita Chatterjee',
    email: 'shd.wb@pmajay.gov.in',
    phone: '+91-33-23456789',
    address: 'State Health Office, Kolkata',
    is_active: true,
    registration_number: 'SHD-WB-005'
  },
  {
    agency_name: 'Community Health Center Network - Kolkata',
    agency_type: 'IMPLEMENTING',
    state: 'West Bengal',
    district: 'Kolkata',
    contact_person: 'Dr. Debasis Roy',
    email: 'chcn.kolkata@pmajay.gov.in',
    phone: '+91-33-34567890',
    address: 'CHC Network Office, Kolkata',
    is_active: true,
    registration_number: 'CHCN-KOL-006'
  },
  {
    agency_name: 'State Health Department - Rajasthan',
    agency_type: 'STATE',
    state: 'Rajasthan',
    contact_person: 'Dr. Vikram Singh',
    email: 'shd.rj@pmajay.gov.in',
    phone: '+91-141-2345678',
    address: 'State Health Office, Jaipur',
    is_active: true,
    registration_number: 'SHD-RJ-007'
  },
  {
    agency_name: 'National Health Systems Resource Centre',
    agency_type: 'CENTRAL',
    state: 'Delhi',
    contact_person: 'Dr. Kavita Menon',
    email: 'nhsrc@pmajay.gov.in',
    phone: '+91-11-24567890',
    address: 'NHSRC Office, New Delhi',
    is_active: true,
    registration_number: 'NHSRC-001'
  }
];

// Demo users
const demoUsers = [
  {
    username: 'central_admin',
    email: 'admin@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Central Administrator',
    phone: '+91-11-23456789',
    role_name: 'Central Administrator',
    agency_registration: null,
    is_active: true,
  },
  {
    username: 'up_nodal',
    email: 'shd.up@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'UP State Nodal Officer',
    phone: '+91-522-2345678',
    role_name: 'State Officer',
    agency_registration: 'SHD-UP-001',
    is_active: true,
  },
  {
    username: 'district_lucknow',
    email: 'dhs.lucknow@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'District Health Officer - Lucknow',
    phone: '+91-522-3456789',
    role_name: 'District Officer',
    agency_registration: 'DHS-LKO-001',
    is_active: true,
  },
  {
    username: 'mh_nodal',
    email: 'srhm.mh@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Maharashtra State Officer',
    phone: '+91-22-23456789',
    role_name: 'State Officer',
    agency_registration: 'SRHM-MH-002',
    is_active: true,
  },
  {
    username: 'bihar_nodal',
    email: 'shd.bihar@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Bihar State Officer',
    phone: '+91-612-2345678',
    role_name: 'State Officer',
    agency_registration: 'SHD-BR-003',
    is_active: true,
  },
  {
    username: 'district_patna',
    email: 'dpu.patna@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'District Planning Officer - Patna',
    phone: '+91-612-3456789',
    role_name: 'District Officer',
    agency_registration: 'DPU-PTN-004',
    is_active: true,
  },
  {
    username: 'wb_nodal',
    email: 'shd.wb@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'West Bengal State Officer',
    phone: '+91-33-23456789',
    role_name: 'State Officer',
    agency_registration: 'SHD-WB-005',
    is_active: true,
  },
  {
    username: 'agency_exec',
    email: 'chcn.kolkata@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'CHC Network Coordinator - Kolkata',
    phone: '+91-33-34567890',
    role_name: 'Agency User',
    agency_registration: 'CHCN-KOL-006',
    is_active: true,
  },
  {
    username: 'rj_nodal',
    email: 'shd.rj@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Rajasthan State Officer',
    phone: '+91-141-2345678',
    role_name: 'State Officer',
    agency_registration: 'SHD-RJ-007',
    is_active: true,
  },
  {
    username: 'nhsrc_tech',
    email: 'nhsrc@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'NHSRC Technical Advisor',
    phone: '+91-11-24567890',
    role_name: 'Technical Support',
    agency_registration: 'NHSRC-001',
    is_active: true,
  },
  {
    username: 'auditor_central',
    email: 'auditor@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Central Auditor',
    phone: '+91-11-25678901',
    role_name: 'Auditor',
    agency_registration: null,
    is_active: true,
  },
];

async function seedAll() {
  try {
    console.log('🚀 Starting complete database seeding...\n');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pmajay_connect');
    console.log('✅ Connected to MongoDB\n');

    // ========== SEED COMPONENTS ==========
    console.log('📦 Seeding Components...');
    await Component.deleteMany({});
    const createdComponents = await Component.insertMany(components);
    console.log(`✅ Created ${createdComponents.length} components\n`);

    // Get first component ID to assign to all agencies
    const defaultComponentId = createdComponents[0]._id;

    // ========== SEED ROLES ==========
    console.log('📋 Seeding Roles...');
    await Role.deleteMany({});
    const createdRoles = await Role.insertMany(roles);
    console.log(`✅ Created ${createdRoles.length} roles\n`);

    // ========== SEED AGENCIES ==========
    console.log('🏢 Seeding Agencies...');
    await Agency.deleteMany({});
    
    // Add component_id to each agency
    const agenciesWithComponent = agencies.map(agency => ({
      ...agency,
      component_id: defaultComponentId
    }));
    
    const createdAgencies = await Agency.insertMany(agenciesWithComponent);
    console.log(`✅ Created ${createdAgencies.length} agencies\n`);

    // ========== SEED USERS ==========
    console.log('👥 Seeding Demo Users...');
    
    // Clear ALL existing users (not just demo users)
    await User.deleteMany({});
    console.log('🗑️  Cleared all existing users');

    // Get all roles
    const allRoles = await Role.find();
    const roleMap = {};
    allRoles.forEach(role => {
      roleMap[role.role_name] = role._id;
    });

    // Get all agencies
    const allAgencies = await Agency.find();
    const agencyMap = {};
    allAgencies.forEach(agency => {
      agencyMap[agency.registration_number] = agency._id;
    });

    // Create demo users
    const usersToCreate = [];
    
    for (const userData of demoUsers) {
      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      // Find role
      const roleId = roleMap[userData.role_name];
      if (!roleId) {
        console.log(`⚠️  Warning: Role '${userData.role_name}' not found for user ${userData.username}`);
        continue;
      }

      // Find agency if specified
      let agencyId = null;
      if (userData.agency_registration) {
        agencyId = agencyMap[userData.agency_registration];
        if (!agencyId) {
          console.log(`⚠️  Warning: Agency '${userData.agency_registration}' not found for user ${userData.username}`);
        }
      }

      usersToCreate.push({
        username: userData.username,
        email: userData.email,
        password_hash: hashedPassword,
        full_name: userData.full_name,
        phone: userData.phone,
        role_id: roleId,
        agency_id: agencyId,
        is_active: userData.is_active,
      });
    }

    // Insert users
    const createdUsers = await User.insertMany(usersToCreate);
    console.log(`✅ Created ${createdUsers.length} demo users\n`);

    // ========== DISPLAY SUMMARY ==========
    console.log('='.repeat(80));
    console.log('✅ DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(80));
    
    console.log('\n📊 Summary:');
    console.log(`   • ${createdComponents.length} Components`);
    console.log(`   • ${createdRoles.length} Roles`);
    console.log(`   • ${createdAgencies.length} Agencies`);
    console.log(`   • ${createdUsers.length} Demo Users`);

    console.log('\n👤 Demo Users Created:');
    for (const user of createdUsers) {
      const role = await Role.findById(user.role_id);
      const agency = user.agency_id ? await Agency.findById(user.agency_id) : null;
      
      console.log(`\n   ${user.full_name}`);
      console.log(`   ├─ Username: ${user.username}`);
      console.log(`   ├─ Email: ${user.email}`);
      console.log(`   ├─ Role: ${role?.role_name || 'N/A'}`);
      console.log(`   ├─ Agency: ${agency?.agency_name || 'None'}`);
      console.log(`   └─ Password: Admin@123`);
    }

    console.log('\n' + '='.repeat(80));
    console.log('🔐 QUICK LOGIN CREDENTIALS:');
    console.log('='.repeat(80));
    console.log('\n   All passwords: Admin@123\n');
    console.log('   1. Central Admin      → central_admin');
    console.log('   2. State Officer (UP) → up_nodal');
    console.log('   3. District (Lucknow) → district_lucknow');
    console.log('   4. Executing Agency   → agency_exec');
    console.log('   5. Technical Support  → nhsrc_tech');
    console.log('   6. Auditor            → auditor_central');
    console.log('\n' + '='.repeat(80));
    console.log('\n📚 See DEMO_CREDENTIALS.md for complete list');
    console.log('🚀 You can now start the backend and login!\n');

  } catch (error) {
    console.error('\n❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB\n');
  }
}

// Run the seed function
seedAll();

export default seedAll;
