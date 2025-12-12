const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Notice = require('./models/Notice');
const Complaint = require('./models/Complaint');
const Rent = require('./models/Rent');

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('✅ Connected to MongoDB');

        // Create a demo user
        const bcrypt = require('bcryptjs');
        const hashedPassword = await bcrypt.hash('demo123', 10);

        let demoUser = await User.findOne({ email: 'demo@tenanthub.com' });
        if (!demoUser) {
            demoUser = await User.create({
                name: 'Demo User',
                email: 'demo@tenanthub.com',
                password: hashedPassword
            });
            console.log('✅ Created demo user: demo@tenanthub.com / demo123');
        } else {
            console.log('✅ Demo user already exists');
        }

        // Seed Notices
        const noticeCount = await Notice.countDocuments();
        if (noticeCount === 0) {
            await Notice.insertMany([
                {
                    title: 'Community Meeting',
                    content: 'Monthly community meeting scheduled for Saturday, January 20th at 5:00 PM in the clubhouse. All residents are encouraged to attend. We will discuss upcoming maintenance, new policies, and community events.',
                    createdAt: new Date('2024-01-15')
                },
                {
                    title: 'Water Supply Maintenance',
                    content: 'Please be informed that water supply will be temporarily interrupted on Sunday, January 21st from 10:00 AM to 2:00 PM for essential maintenance work. We apologize for any inconvenience.',
                    createdAt: new Date('2024-01-12')
                },
                {
                    title: 'New Parking Guidelines',
                    content: 'New parking rules will be effective from February 1st. Please ensure your vehicle is registered and parked only in designated spots. Visitor parking is available in Zone C.',
                    createdAt: new Date('2024-01-10')
                },
                {
                    title: 'Gym Renovation Complete',
                    content: 'We are pleased to announce that the community gym renovation is complete! New equipment has been installed and the facility is now open from 6 AM to 10 PM daily.',
                    createdAt: new Date('2024-01-08')
                },
                {
                    title: 'Security Alert',
                    content: 'Please ensure all main doors are locked after 10 PM. Report any suspicious activity to security immediately at extension 999.',
                    createdAt: new Date('2024-01-05')
                }
            ]);
            console.log('✅ Seeded 5 notices');
        } else {
            console.log('✅ Notices already exist');
        }

        // Seed Complaints for demo user
        const complaintCount = await Complaint.countDocuments({ user: demoUser._id });
        if (complaintCount === 0) {
            await Complaint.insertMany([
                {
                    user: demoUser._id,
                    title: 'Leaking Tap in Kitchen',
                    description: 'The kitchen tap has been leaking continuously for the past two days. Water is dripping even when fully closed. This needs urgent attention.',
                    status: 'Open',
                    createdAt: new Date('2024-01-18')
                },
                {
                    user: demoUser._id,
                    title: 'Noisy Neighbors',
                    description: 'Loud music from apartment 302 every night after 11 PM. This has been ongoing for a week and is disturbing sleep.',
                    status: 'Closed',
                    createdAt: new Date('2024-01-14')
                },
                {
                    user: demoUser._id,
                    title: 'Broken Elevator',
                    description: 'Elevator A has been out of service since yesterday morning. This is causing inconvenience for elderly residents.',
                    status: 'In Progress',
                    createdAt: new Date('2024-01-16')
                },
                {
                    user: demoUser._id,
                    title: 'Parking Space Issue',
                    description: 'My designated parking spot #45 is frequently occupied by unauthorized vehicles. Need better enforcement.',
                    status: 'Open',
                    createdAt: new Date('2024-01-17')
                },
                {
                    user: demoUser._id,
                    title: 'Broken Street Light',
                    description: 'The street light near Block B entrance is not working. This creates safety concerns at night.',
                    status: 'Closed',
                    createdAt: new Date('2024-01-10')
                }
            ]);
            console.log('✅ Seeded 5 complaints for demo user');
        } else {
            console.log('✅ Complaints already exist for demo user');
        }

        // Seed Rent records for demo user
        const rentCount = await Rent.countDocuments({ user: demoUser._id });
        if (rentCount === 0) {
            await Rent.insertMany([
                {
                    user: demoUser._id,
                    month: 10,
                    year: 2023,
                    amount: 12000,
                    status: 'Paid',
                    paidOn: new Date('2023-10-05')
                },
                {
                    user: demoUser._id,
                    month: 11,
                    year: 2023,
                    amount: 12000,
                    status: 'Paid',
                    paidOn: new Date('2023-11-03')
                },
                {
                    user: demoUser._id,
                    month: 12,
                    year: 2023,
                    amount: 12000,
                    status: 'Paid',
                    paidOn: new Date('2023-12-02')
                },
                {
                    user: demoUser._id,
                    month: 1,
                    year: 2024,
                    amount: 12000,
                    status: 'Paid',
                    paidOn: new Date('2024-01-04')
                },
                {
                    user: demoUser._id,
                    month: 2,
                    year: 2024,
                    amount: 12000,
                    status: 'Unpaid',
                    paidOn: null
                }
            ]);
            console.log('✅ Seeded 5 rent records for demo user');
        } else {
            console.log('✅ Rent records already exist for demo user');
        }

        console.log('\n✅ Database seeding complete!');
        console.log('\n📝 Demo Login Credentials:');
        console.log('   Email: demo@tenanthub.com');
        console.log('   Password: demo123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
}

seedDatabase();
