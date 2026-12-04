require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");
const Item = require("../src/models/Item");
const Claim = require("../src/models/Claim");

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  const email = process.env.ADMIN_EMAIL || "admin@saiuniversity.edu.in";
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  let admin = await User.findOne({ email });
  if (!admin) admin = await User.create({ name: "Portal Administrator", email, password: await bcrypt.hash(password, 12), role: "admin" });
  let demo = await User.findOne({ email: "student@saiuniversity.edu.in" });
  if (!demo) demo = await User.create({ name: "Demo Student", email: "student@saiuniversity.edu.in", password: await bcrypt.hash("Student123!", 12) });
  if (await Item.countDocuments() === 0) {
    const samples = [
      ["Black water bottle","found","Accessories","Black insulated bottle with a small sticker.","Library, Ground Floor",-2],
      ["Blue college ID card","lost","ID Cards","Blue university ID card in a transparent holder.","Cafeteria",-1],
      ["Wireless earbuds case","found","Electronics","White earbuds charging case found near seating.","Academic Block A",-3],
      ["Red notebook","lost","Books & Stationery","Red ruled notebook with handwritten notes.","Computer Lab 2",-4],
      ["Silver keychain","found","Keys","Two keys attached to a silver ring.","Sports Complex",-5],
      ["Grey hoodie","lost","Clothing","Grey hoodie, medium size, left after class.","Lecture Hall 1",-6],
      ["Scientific calculator","found","Electronics","Black scientific calculator found on a desk.","Block B, Room 204",-7],
      ["Green lunch box","lost","Personal Items","Small green lunch box with a name label.","Student Lounge",-8],
      ["USB flash drive","found","Electronics","32GB black USB drive found beside a desktop.","Computer Lab 1",-9],
      ["Spectacle case","lost","Personal Items","Navy blue hard case with spectacles inside.","Library Reading Area",-10]
    ];
    await Item.insertMany(samples.map(s => ({ title:s[0], type:s[1], category:s[2], description:s[3], location:s[4], date:new Date(Date.now()+s[5]*86400000), owner:demo._id })));
  }
  console.log("Seed complete. Admin:", email, "| Student: student@saiuniversity.edu.in / Student123!");
  await mongoose.disconnect();
}
seed().catch(e => { console.error(e); process.exit(1); });
