import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Agency from '../models/Agency.js';
import Role from '../models/Role.js';
import dotenv from 'dotenv';

dotenv.config();

const demoUsers = [
  {
    username: 'central_admin',
    email: 'admin@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Central Administrator',
    phone: '+91-11-23456789',
    role_name: 'Central Administrator',
    agency_code: null,
    is_active: true,
  },
  {
    username: 'up_nodal',
    email: 'shd.up@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'UP State Nodal Officer',
    phone: '+91-522-2345678',
    role_name: 'State Officer',
    agency_code: 'SHD-UP-001',
    is_active: true,
  },
  {
    username: 'district_lucknow',
    email: 'dhs.lucknow@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'District Health Officer - Lucknow',
    phone: '+91-522-3456789',
    role_name: 'District Officer',
    agency_code: 'DHS-LKO-001',
    is_active: true,
  },
  {
    username: 'mh_nodal',
    email: 'srhm.mh@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Maharashtra State Officer',
    phone: '+91-22-23456789',
    role_name: 'State Officer',
    agency_code: 'SRHM-MH-002',
    is_active: true,
  },
  {
    username: 'bihar_nodal',
    email: 'shd.bihar@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Bihar State Officer',
    phone: '+91-612-2345678',
    role_name: 'State Officer',
    agency_code: 'SHD-BR-003',
    is_active: true,
  },
  {
    username: 'district_patna',
    email: 'dpu.patna@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'District Planning Officer - Patna',
    phone: '+91-612-3456789',
    role_name: 'District Officer',
    agency_code: 'DPU-PTN-004',
    is_active: true,
  },
  {
    username: 'wb_nodal',
    email: 'shd.wb@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'West Bengal State Officer',
    phone: '+91-33-23456789',
    role_name: 'State Officer',
    agency_code: 'SHD-WB-005',
    is_active: true,
  },
  {
    username: 'agency_exec',
    email: 'chcn.kolkata@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'CHC Network Coordinator - Kolkata',
    phone: '+91-33-34567890',
    role_name: 'Agency User',
    agency_code: 'CHCN-KOL-006',
    is_active: true,
  },
  {
    username: 'rj_nodal',
    email: 'shd.rj@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Rajasthan State Officer',
    phone: '+91-141-2345678',
    role_name: 'State Officer',
    agency_code: 'SHD-RJ-007',
    is_active: true,
  },
  {
    username: 'nhsrc_tech',
    email: 'nhsrc@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'NHSRC Technical Advisor',
    phone: '+91-11-24567890',
    role_name: 'Technical Support',
    agency_code: 'NHSRC-001',
    is_active: true,
  },
  {
    username: 'auditor_central',
    email: 'auditor@pmajay.gov.in',
    password: 'Admin@123',
    full_name: 'Central Auditor',
    phone: '+91-11-25678901',
    role_name: 'Auditor',
    agency_code: null,
    is_active: true,
  },
];

async function seedDemoUsers() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pmajay_connect');
    console.log('✅ Connected to MongoDB');

    // Clear existing demo users (optional - comment out if you want to keep existing data)
    const demoUsernames = demoUsers.map(u => u.username);
    await User.deleteMany({ username: { $in: demoUsernames } });
    console.log('🗑️  Cleared existing demo users');

    // Get all roles
    const roles = await Role.find();
    const roleMap = {};
    roles.forEach(role => {
      roleMap[role.role_name] = role._id;
    });

    // Get all agencies
    const agencies = await Agency.find();
    const agencyMap = {};
    agencies.forEach(agency => {
      agencyMap[agency.agency_code] = agency._id;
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
      if (userData.agency_code) {
        agencyId = agencyMap[userData.agency_code];
        if (!agencyId) {
          console.log(`⚠️  Warning: Agency '${userData.agency_code}' not found for user ${userData.username}`);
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
    console.log(`✅ Created ${createdUsers.length} demo users`);

    // Display created users
    console.log('\n📋 Demo Users Created:');
    console.log('='.repeat(80));
    
    for (const user of createdUsers) {
      const role = await Role.findById(user.role_id);
      const agency = user.agency_id ? await Agency.findById(user.agency_id) : null;
      
      console.log(`\n👤 ${user.full_name}`);
      console.log(`   Username: ${user.username}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role: ${role?.role_name || 'N/A'}`);
      console.log(`   Agency: ${agency?.name || 'N/A'}`);
      console.log(`   Password: Admin@123`);
    }

    console.log('\n' + '='.repeat(80));
    console.log('✅ Demo users seeding completed successfully!');
    console.log('\n📖 Quick Login Guide:');
    console.log('   1. Central Admin: central_admin / Admin@123');
    console.log('   2. State Officer (UP): up_nodal / Admin@123');
    console.log('   3. District Officer (Lucknow): district_lucknow / Admin@123');
    console.log('   4. Executing Agency: agency_exec / Admin@123');
    console.log('   5. Technical Support: nhsrc_tech / Admin@123');
    console.log('   6. Auditor: auditor_central / Admin@123');
    console.log('\n🔐 All passwords are: Admin@123');
    console.log('\n📚 See DEMO_CREDENTIALS.md for complete list\n');

  } catch (error) {
    console.error('❌ Error seeding demo users:', error);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
  }
}

// Run the seed function
seedDemoUsers();

export default seedDemoUsers;
