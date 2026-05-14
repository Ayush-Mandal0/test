require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const uri = process.env.ATLAS_URI;

const doctors = [
  {
    username: "dr.sharma",
    firstname: "Rajesh",
    lastname: "Sharma",
    email: "rajesh.sharma@nearestdoctor.in",
    phone: "+91 98201 45678",
    gender: "Male",
    country: "India",
    stat: "Maharashtra",
    street: "Andheri West, Mumbai",
    zip: "400058",
    role: "doctor",
    speciality: "Dermatology",
    status: "Active",
    birthdate: new Date("1978-03-15"),
    creationDate: new Date(),
    picture: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80"
  },
  {
    username: "dr.patel",
    firstname: "Priya",
    lastname: "Patel",
    email: "priya.patel@nearestdoctor.in",
    phone: "+91 99876 54321",
    gender: "Female",
    country: "India",
    stat: "Gujarat",
    street: "SG Highway, Ahmedabad",
    zip: "380054",
    role: "doctor",
    speciality: "Neurology",
    status: "Active",
    birthdate: new Date("1982-07-22"),
    creationDate: new Date(),
    picture: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"
  },
  {
    username: "dr.kumar",
    firstname: "Anil",
    lastname: "Kumar",
    email: "anil.kumar@nearestdoctor.in",
    phone: "+91 98765 12345",
    gender: "Male",
    country: "India",
    stat: "Delhi",
    street: "Connaught Place, New Delhi",
    zip: "110001",
    role: "doctor",
    speciality: "Radiology",
    status: "Active",
    birthdate: new Date("1975-11-08"),
    creationDate: new Date(),
    picture: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80"
  },
  {
    username: "dr.reddy",
    firstname: "Sneha",
    lastname: "Reddy",
    email: "sneha.reddy@nearestdoctor.in",
    phone: "+91 87654 32109",
    gender: "Female",
    country: "India",
    stat: "Karnataka",
    street: "Koramangala, Bangalore",
    zip: "560034",
    role: "doctor",
    speciality: "Pediatrics",
    status: "Active",
    birthdate: new Date("1985-01-30"),
    creationDate: new Date(),
    picture: "https://images.unsplash.com/photo-1594824476967-48c8b964c31a?auto=format&fit=crop&w=400&q=80"
  },
  {
    username: "dr.singh",
    firstname: "Harpreet",
    lastname: "Singh",
    email: "harpreet.singh@nearestdoctor.in",
    phone: "+91 97654 87654",
    gender: "Male",
    country: "India",
    stat: "Punjab",
    street: "Model Town, Ludhiana",
    zip: "141002",
    role: "doctor",
    speciality: "Surgery",
    status: "Active",
    birthdate: new Date("1970-06-12"),
    creationDate: new Date(),
    picture: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80"
  },
  {
    username: "dr.gupta",
    firstname: "Meera",
    lastname: "Gupta",
    email: "meera.gupta@nearestdoctor.in",
    phone: "+91 91234 56789",
    gender: "Female",
    country: "India",
    stat: "Uttar Pradesh",
    street: "Hazratganj, Lucknow",
    zip: "226001",
    role: "doctor",
    speciality: "Psychiatry",
    status: "Active",
    birthdate: new Date("1980-09-25"),
    creationDate: new Date(),
    picture: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=400&q=80"
  },
  {
    username: "dr.nair",
    firstname: "Vikram",
    lastname: "Nair",
    email: "vikram.nair@nearestdoctor.in",
    phone: "+91 94567 89012",
    gender: "Male",
    country: "India",
    stat: "Kerala",
    street: "MG Road, Kochi",
    zip: "682016",
    role: "doctor",
    speciality: "Ophthalmology",
    status: "Active",
    birthdate: new Date("1977-04-18"),
    creationDate: new Date(),
    picture: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=400&q=80"
  },
  {
    username: "dr.joshi",
    firstname: "Ananya",
    lastname: "Joshi",
    email: "ananya.joshi@nearestdoctor.in",
    phone: "+91 88765 43210",
    gender: "Female",
    country: "India",
    stat: "Maharashtra",
    street: "Baner, Pune",
    zip: "411045",
    role: "doctor",
    speciality: "Allergy",
    status: "Active",
    birthdate: new Date("1988-12-05"),
    creationDate: new Date(),
    picture: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=400&q=80"
  }
];

const patients = [
  {
    username: "rahul.verma",
    firstname: "Rahul",
    lastname: "Verma",
    email: "rahul.verma@gmail.com",
    phone: "+91 98765 43210",
    gender: "Male",
    country: "India",
    stat: "Maharashtra",
    street: "Powai, Mumbai",
    zip: "400076",
    role: "patient",
    status: "Active",
    birthdate: new Date("1995-05-20"),
    creationDate: new Date(),
    paymentPlan: "premium",
    isPaid: true
  },
  {
    username: "neha.kapoor",
    firstname: "Neha",
    lastname: "Kapoor",
    email: "neha.kapoor@gmail.com",
    phone: "+91 87654 32100",
    gender: "Female",
    country: "India",
    stat: "Delhi",
    street: "Saket, New Delhi",
    zip: "110017",
    role: "patient",
    status: "Active",
    birthdate: new Date("1992-08-14"),
    creationDate: new Date(),
    paymentPlan: "premium",
    isPaid: true
  },
  {
    username: "amit.desai",
    firstname: "Amit",
    lastname: "Desai",
    email: "amit.desai@gmail.com",
    phone: "+91 76543 21098",
    gender: "Male",
    country: "India",
    stat: "Gujarat",
    street: "Vastrapur, Ahmedabad",
    zip: "380015",
    role: "patient",
    status: "Active",
    birthdate: new Date("1998-02-10"),
    creationDate: new Date(),
    paymentPlan: "basic",
    isPaid: true
  },
  {
    username: "pooja.iyer",
    firstname: "Pooja",
    lastname: "Iyer",
    email: "pooja.iyer@gmail.com",
    phone: "+91 96543 87654",
    gender: "Female",
    country: "India",
    stat: "Tamil Nadu",
    street: "T Nagar, Chennai",
    zip: "600017",
    role: "patient",
    status: "Active",
    birthdate: new Date("1990-11-03"),
    creationDate: new Date(),
    paymentPlan: "premium",
    isPaid: true
  },
  {
    username: "saurabh.demo",
    firstname: "Saurabh",
    lastname: "Student",
    email: "saurabh@demo.com",
    phone: "+91 99999 88888",
    gender: "Male",
    country: "India",
    stat: "Maharashtra",
    street: "Mumbai",
    zip: "400001",
    role: "patient",
    status: "Active",
    birthdate: new Date("2000-01-15"),
    creationDate: new Date(),
    paymentPlan: "premium",
    isPaid: true
  }
];

async function seed() {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;
    const usersCollection = db.collection('users');

    // Hash a common password for all demo users
    const hashedPassword = bcrypt.hashSync('Demo@1234', 8);

    // Seed doctors
    for (const doc of doctors) {
      const exists = await usersCollection.findOne({ email: doc.email });
      if (!exists) {
        await usersCollection.insertOne({ ...doc, password: hashedPassword, confirmationCode: doc.username + '-confirmed' });
        console.log(`  + Doctor: ${doc.firstname} ${doc.lastname} (${doc.speciality})`);
      } else {
        console.log(`  = Doctor already exists: ${doc.email}`);
      }
    }

    // Seed patients
    for (const pat of patients) {
      const exists = await usersCollection.findOne({ email: pat.email });
      if (!exists) {
        await usersCollection.insertOne({ ...pat, password: hashedPassword, confirmationCode: pat.username + '-confirmed' });
        console.log(`  + Patient: ${pat.firstname} ${pat.lastname}`);
      } else {
        console.log(`  = Patient already exists: ${pat.email}`);
      }
    }

    const totalUsers = await usersCollection.countDocuments();
    const totalDoctors = await usersCollection.countDocuments({ role: 'doctor' });
    const totalPatients = await usersCollection.countDocuments({ role: 'patient' });
    
    console.log('\n--- Summary ---');
    console.log(`Total users: ${totalUsers}`);
    console.log(`Doctors: ${totalDoctors}`);
    console.log(`Patients: ${totalPatients}`);
    console.log('\nDemo login credentials:');
    console.log('  Any doctor: dr.sharma / Demo@1234');
    console.log('  Any patient: saurabh.demo / Demo@1234');

    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
