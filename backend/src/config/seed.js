import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB } from './database.js';
import {
  Role,
  Component,
  Agency,
  User,
  Project,
  FundFlow
} from '../models/index.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Connect to MongoDB
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Role.deleteMany({});
    await Component.deleteMany({});
    await Agency.deleteMany({});
    await User.deleteMany({});
    await Project.deleteMany({});
    await FundFlow.deleteMany({});
    console.log('✅ Existing data cleared\n');

    // 1. Seed Roles
    console.log('📝 Seeding roles...');
    const roles = await Role.insertMany([
      {
        role_name: 'Central Administrator',
        description: 'Full system access and control',
        permissions: {
          all: true,
          manage_users: true,
          manage_agencies: true,
          manage_projects: true,
          manage_funds: true,
          view_reports: true,
          export_data: true
        }
      },
      {
        role_name: 'State Nodal Officer',
        description: 'State-level monitoring and coordination',
        permissions: {
          view_agencies: true,
          manage_state_agencies: true,
          view_projects: true,
          manage_state_projects: true,
          view_funds: true,
          view_reports: true
        }
      },
      {
        role_name: 'District Officer',
        description: 'District-level project implementation',
        permissions: {
          view_agencies: true,
          view_projects: true,
          manage_district_projects: true,
          submit_reports: true
        }
      },
      {
        role_name: 'Agency User',
        description: 'Agency-specific access',
        permissions: {
          view_own_agency: true,
          view_own_projects: true,
          update_progress: true,
          submit_reports: true
        }
      },
      {
        role_name: 'Auditor',
        description: 'Read-only access for auditing',
        permissions: {
          view_agencies: true,
          view_projects: true,
          view_funds: true,
          view_reports: true,
          view_audit_logs: true,
          export_data: true
        }
      }
    ]);
    console.log(`✅ Created ${roles.length} roles\n`);

    // 2. Seed Components
    console.log('📝 Seeding PM-AJAY components...');
    const components = await Component.insertMany([
      {
        component_name: 'PM-ADARSH GRAM YOJANA',
        description: 'Development of model villages with SC majority population',
        budget_allocated: 50000000000, // 5000 Crores
        is_active: true
      },
      {
        component_name: 'GRANTS-IN-AID TO NGOs',
        description: 'Financial assistance to NGOs working for SC welfare',
        budget_allocated: 20000000000, // 2000 Crores
        is_active: true
      },
      {
        component_name: 'CONSTRUCTION OF HOSTELS',
        description: 'Construction of SC Boys and Girls Hostels',
        budget_allocated: 30000000000, // 3000 Crores
        is_active: true
      }
    ]);
    console.log(`✅ Created ${components.length} components\n`);

    // 3. Seed Agencies
    console.log('📝 Seeding agencies...');
    const agencies = await Agency.insertMany([
      {
        component_id: components[0]._id,
        agency_name: 'Ministry of Social Justice and Empowerment',
        agency_type: 'CENTRAL',
        state: 'Delhi',
        district: 'New Delhi',
        contact_person: 'Central Coordinator',
        email: 'central@pmajay.gov.in',
        phone: '011-23384930',
        address: 'Shastri Bhawan, New Delhi',
        pincode: '110001',
        location: { type: 'Point', coordinates: [77.2090, 28.6139] },
        is_active: true
      },
      {
        component_id: components[0]._id,
        agency_name: 'Uttar Pradesh Social Welfare Department',
        agency_type: 'STATE',
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        contact_person: 'State Nodal Officer UP',
        email: 'up.nodal@pmajay.gov.in',
        phone: '0522-2237582',
        address: 'Kalidas Marg, Lucknow',
        pincode: '226001',
        location: { type: 'Point', coordinates: [80.9462, 26.8467] },
        is_active: true
      },
      {
        component_id: components[0]._id,
        agency_name: 'Maharashtra Social Welfare Department',
        agency_type: 'STATE',
        state: 'Maharashtra',
        district: 'Mumbai',
        contact_person: 'State Nodal Officer MH',
        email: 'mh.nodal@pmajay.gov.in',
        phone: '022-22027990',
        address: 'Mantralaya, Mumbai',
        pincode: '400032',
        location: { type: 'Point', coordinates: [72.8777, 19.0760] },
        is_active: true
      },
      {
        component_id: components[0]._id,
        agency_name: 'Lucknow District Administration',
        agency_type: 'DISTRICT',
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        contact_person: 'District Officer Lucknow',
        email: 'lucknow.district@pmajay.gov.in',
        phone: '0522-2287294',
        address: 'Collectorate, Lucknow',
        pincode: '226001',
        location: { type: 'Point', coordinates: [80.9462, 26.8467] },
        is_active: true
      },
      {
        component_id: components[1]._id,
        agency_name: 'Samajik Vikas NGO',
        agency_type: 'NGO',
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        contact_person: 'NGO Director',
        email: 'info@samajikvikas.org',
        phone: '0522-4567890',
        address: 'Gomti Nagar, Lucknow',
        pincode: '226010',
        registration_number: 'NGO/UP/2020/1234',
        location: { type: 'Point', coordinates: [80.9629, 26.8467] },
        is_active: true
      },
      {
        component_id: components[2]._id,
        agency_name: 'Public Works Department - UP',
        agency_type: 'IMPLEMENTING',
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        contact_person: 'PWD Executive Engineer',
        email: 'pwd.lucknow@up.gov.in',
        phone: '0522-2345678',
        address: 'PWD Complex, Lucknow',
        pincode: '226001',
        location: { type: 'Point', coordinates: [80.9462, 26.8467] },
        is_active: true
      }
    ]);
    console.log(`✅ Created ${agencies.length} agencies\n`);

    // 4. Seed Users
    console.log('📝 Seeding users...');
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    
    const users = await User.insertMany([
      {
        username: 'central_admin',
        email: 'central.admin@pmajay.gov.in',
        password_hash: hashedPassword,
        full_name: 'Central Administrator',
        role_id: roles[0]._id,
        agency_id: agencies[0]._id,
        state: 'Delhi',
        phone: '9876543210',
        is_active: true
      },
      {
        username: 'up_nodal',
        email: 'up.nodal@pmajay.gov.in',
        password_hash: hashedPassword,
        full_name: 'UP State Nodal Officer',
        role_id: roles[1]._id,
        agency_id: agencies[1]._id,
        state: 'Uttar Pradesh',
        phone: '9876543211',
        is_active: true
      },
      {
        username: 'mh_nodal',
        email: 'mh.nodal@pmajay.gov.in',
        password_hash: hashedPassword,
        full_name: 'Maharashtra State Nodal Officer',
        role_id: roles[1]._id,
        agency_id: agencies[2]._id,
        state: 'Maharashtra',
        phone: '9876543212',
        is_active: true
      },
      {
        username: 'district_lucknow',
        email: 'district.lucknow@pmajay.gov.in',
        password_hash: hashedPassword,
        full_name: 'Lucknow District Officer',
        role_id: roles[2]._id,
        agency_id: agencies[3]._id,
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        phone: '9876543213',
        is_active: true
      },
      {
        username: 'agency_user1',
        email: 'user@samajikvikas.org',
        password_hash: hashedPassword,
        full_name: 'NGO Agency User',
        role_id: roles[3]._id,
        agency_id: agencies[4]._id,
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        phone: '9876543214',
        is_active: true
      },
      {
        username: 'auditor1',
        email: 'auditor@pmajay.gov.in',
        password_hash: hashedPassword,
        full_name: 'System Auditor',
        role_id: roles[4]._id,
        state: 'Delhi',
        phone: '9876543215',
        is_active: true
      }
    ]);
    console.log(`✅ Created ${users.length} users\n`);

    // 5. Seed Projects
    console.log('📝 Seeding sample projects...');
    const projects = await Project.insertMany([
      {
        component_id: components[0]._id,
        agency_id: agencies[3]._id,
        project_name: 'Adarsh Gram Development - Mohanlalganj',
        project_code: 'AGY-UP-LKO-2024-001',
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        description: 'Development of model village with infrastructure and welfare schemes',
        start_date: new Date('2024-01-01'),
        end_date: new Date('2025-12-31'),
        status: 'IN_PROGRESS',
        budget_allocated: 50000000,
        budget_utilized: 25000000,
        beneficiaries_target: 5000,
        beneficiaries_covered: 2500,
        progress_percentage: 50,
        location: { type: 'Point', coordinates: [80.8923, 26.7606] },
        created_by: users[3]._id
      },
      {
        component_id: components[1]._id,
        agency_id: agencies[4]._id,
        project_name: 'SC Welfare Program - Education Initiative',
        project_code: 'NGO-UP-LKO-2024-002',
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        description: 'Educational support and skill development for SC students',
        start_date: new Date('2024-04-01'),
        end_date: new Date('2025-03-31'),
        status: 'IN_PROGRESS',
        budget_allocated: 15000000,
        budget_utilized: 8000000,
        beneficiaries_target: 1000,
        beneficiaries_covered: 600,
        progress_percentage: 60,
        location: { type: 'Point', coordinates: [80.9629, 26.8467] },
        created_by: users[4]._id
      },
      {
        component_id: components[2]._id,
        agency_id: agencies[5]._id,
        project_name: 'SC Girls Hostel Construction - Lucknow',
        project_code: 'HOS-UP-LKO-2024-003',
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        description: 'Construction of 100-bed hostel for SC girls',
        start_date: new Date('2024-06-01'),
        end_date: new Date('2025-12-31'),
        status: 'IN_PROGRESS',
        budget_allocated: 80000000,
        budget_utilized: 32000000,
        beneficiaries_target: 100,
        beneficiaries_covered: 0,
        progress_percentage: 40,
        location: { type: 'Point', coordinates: [80.9700, 26.8500] },
        created_by: users[3]._id
      }
    ]);
    console.log(`✅ Created ${projects.length} projects\n`);

    // 6. Seed Fund Flows
    console.log('📝 Seeding fund flow transactions...');
    const fundFlows = await FundFlow.insertMany([
      {
        project_id: projects[0]._id,
        from_agency_id: agencies[0]._id,
        to_agency_id: agencies[1]._id,
        transaction_type: 'ALLOCATION',
        amount: 50000000,
        transaction_date: new Date('2024-01-15'),
        transaction_ref: 'TXN-2024-001',
        pfms_reference: 'PFMS-AGY-001',
        status: 'COMPLETED',
        remarks: 'Initial budget allocation',
        approved_by: users[0]._id,
        approved_at: new Date('2024-01-10'),
        created_by: users[0]._id
      },
      {
        project_id: projects[0]._id,
        from_agency_id: agencies[1]._id,
        to_agency_id: agencies[3]._id,
        transaction_type: 'RELEASE',
        amount: 25000000,
        transaction_date: new Date('2024-02-01'),
        transaction_ref: 'TXN-2024-002',
        pfms_reference: 'PFMS-AGY-002',
        status: 'COMPLETED',
        remarks: 'First installment release',
        approved_by: users[1]._id,
        approved_at: new Date('2024-01-28'),
        created_by: users[1]._id
      },
      {
        project_id: projects[1]._id,
        from_agency_id: agencies[0]._id,
        to_agency_id: agencies[4]._id,
        transaction_type: 'ALLOCATION',
        amount: 15000000,
        transaction_date: new Date('2024-04-10'),
        transaction_ref: 'TXN-2024-003',
        pfms_reference: 'PFMS-NGO-001',
        status: 'COMPLETED',
        remarks: 'NGO grant allocation',
        approved_by: users[0]._id,
        approved_at: new Date('2024-04-05'),
        created_by: users[0]._id
      }
    ]);
    console.log(`✅ Created ${fundFlows.length} fund flow transactions\n`);

    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║           Database Seeding Completed!                 ║');
    console.log('╚════════════════════════════════════════════════════════╝\n');

    console.log('📊 Summary:');
    console.log(`   ✅ Roles: ${roles.length}`);
    console.log(`   ✅ Components: ${components.length}`);
    console.log(`   ✅ Agencies: ${agencies.length}`);
    console.log(`   ✅ Users: ${users.length}`);
    console.log(`   ✅ Projects: ${projects.length}`);
    console.log(`   ✅ Fund Flows: ${fundFlows.length}\n`);

    console.log('🔐 Test Login Credentials:');
    console.log('   All users have password: Admin@123\n');
    console.log('   1. central_admin / Admin@123 (Central Administrator)');
    console.log('   2. up_nodal / Admin@123 (UP State Nodal Officer)');
    console.log('   3. mh_nodal / Admin@123 (Maharashtra State Nodal Officer)');
    console.log('   4. district_lucknow / Admin@123 (Lucknow District Officer)');
    console.log('   5. agency_user1 / Admin@123 (NGO Agency User)');
    console.log('   6. auditor1 / Admin@123 (System Auditor)\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
