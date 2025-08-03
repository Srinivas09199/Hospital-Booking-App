export const doctorsData = [
  {
    id: 1,
    name: "Dr. Joseph I",
    specialization: "Cardiologist",
    image: "/images/doctor1.jpeg",
    status: "Available Today",
    experience: "15 years",
    location: "Health Care Center",
    education: "MD from Harvard Medical School",
    about: "Dr. Joseph I is a renowned cardiologist with over 15 years of experience in treating heart conditions. She specializes in preventive cardiology and has published numerous research papers.",
    consultationfee: "$150",
    rating: 4.8,
    availability: [
      { day: "Monday", slots: ["09:00", "10:00", "11:00", "14:00", "15:00"] },
      { day: "Tuesday", slots: ["09:00", "10:00", "14:00", "15:00", "16:00"] },
      { day: "Wednesday", slots: ["09:00", "11:00", "14:00", "15:00"] },
      { day: "Thursday", slots: ["10:00", "11:00", "14:00", "15:00", "16:00"] },
      { day: "Friday", slots: ["09:00", "10:00", "11:00", "14:00"] }
    ]
  },
  {
    id: 2,
    name: "Dr. Jyothi Krishna M",
    specialization: "Neurologist",
    image: "/images/doctor2.jpeg",
    status: "Available Today",
    experience: "12 years",
    location: "Neuro Care Institute",
    education: "MD from Johns Hopkins University",
    about: "Dr. Jyothi Krishna M is a skilled neurologist specializing in treating neurological disorders including epilepsy, stroke, and movement disorders.",
    consultationfee: "$100",
    rating: 4.7,
    availability: [
      { day: "Monday", slots: ["10:00", "11:00", "15:00", "16:00"] },
      { day: "Tuesday", slots: ["09:00", "10:00", "11:00", "15:00"] },
      { day: "Wednesday", slots: ["09:00", "10:00", "14:00", "16:00"] },
      { day: "Thursday", slots: ["10:00", "11:00", "15:00", "16:00"] },
      { day: "Friday", slots: ["09:00", "11:00", "14:00", "15:00"] }
    ]
  },
  {
    id: 3,
    name: "Dr. Raghu Ram K",
    specialization: "Pediatrician",
    image: "/images/doctor3.jpg",
    status: "Fully Booked",
    experience: "10 years",
    location: "Children's Medical Center",
    education: "MD from Stanford University",
    about: "Dr. Raghu Ram K is a compassionate pediatrician dedicated to providing comprehensive healthcare for children from infancy through adolescence.",
    consultationfee: "$150",
    rating: 4.9,
    availability: [
      { day: "Monday", slots: [] },
      { day: "Tuesday", slots: [] },
      { day: "Wednesday", slots: ["16:00"] },
      { day: "Thursday", slots: [] },
      { day: "Friday", slots: ["15:00"] }
    ]
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialization: "Orthopedic Surgeon",
    image: "/images/doctor4.jpg",
    status: "On Leave",
    experience: "18 years",
    location: "Orthopedic Specialists",
    education: "MD from Mayo Clinic College of Medicine",
    about: "Dr. James Wilson is an experienced orthopedic surgeon specializing in joint replacement and sports medicine injuries.",
    consultationfee: "$250",
    rating: 4.6,
    availability: [
      { day: "Monday", slots: [] },
      { day: "Tuesday", slots: [] },
      { day: "Wednesday", slots: [] },
      { day: "Thursday", slots: [] },
      { day: "Friday", slots: [] }
    ]
  },
  {
    id: 5,
    name: "Dr. David M",
    specialization: "Dermatologist",
    image: "/images/doctor5.jpg",
    status: "Available Today",
    experience: "8 years",
    location: "Skin Health Clinic",
    education: "MD from UCLA School of Medicine",
    about: "Dr. David M board-certified dermatologist with expertise in medical, surgical, and cosmetic dermatology.",
    consultationfee: "$200",
    rating: 4.5,
    availability: [
      { day: "Monday", slots: ["09:00", "10:00", "14:00", "15:00"] },
      { day: "Tuesday", slots: ["10:00", "11:00", "15:00", "16:00"] },
      { day: "Wednesday", slots: ["09:00", "11:00", "14:00"] },
      { day: "Thursday", slots: ["09:00", "10:00", "15:00", "16:00"] },
      { day: "Friday", slots: ["10:00", "11:00", "14:00", "15:00"] }
    ]
  },
  {
    id: 6,
    name: "Dr. Amrutha G",
    specialization: "Gastroenterologist",
    image: "/images/doctor6.jpeg",
    status: "Available Today",
    experience: "8 years",
    location: "Obstetrician-gynecologist",
    education: "MD from UCLA School of Medicine",
    about: "Dr. Amrutha G is a board-certified dermatologist with expertise in medical, surgical, and cosmetic dermatology.",
    consultationfee: "$180",
    rating: 4.5,
    availability: [
      { day: "Monday", slots: ["09:00", "10:00", "14:00", "15:00"] },
      { day: "Tuesday", slots: ["10:00", "11:00", "15:00", "16:00"] },
      { day: "Wednesday", slots: ["09:00", "11:00", "14:00"] },
      { day: "Thursday", slots: ["09:00", "10:00", "15:00", "16:00"] },
      { day: "Friday", slots: ["10:00", "11:00", "14:00", "15:00"] }
    ]
  },
  /*{
    id: 7,
    name: "Dr. Lisa Thompson",
    specialization: "Dermatologist",
    image: "/images/doctor5.jpg",
    status: "Available Today",
    experience: "8 years",
    education: "MD from UCLA School of Medicine",
    about: "Dr. Lisa Thompson is a board-certified dermatologist with expertise in medical, surgical, and cosmetic dermatology.",
    rating: 4.5,
    availability: [
      { day: "Monday", slots: ["09:00", "10:00", "14:00", "15:00"] },
      { day: "Tuesday", slots: ["10:00", "11:00", "15:00", "16:00"] },
      { day: "Wednesday", slots: ["09:00", "11:00", "14:00"] },
      { day: "Thursday", slots: ["09:00", "10:00", "15:00", "16:00"] },
      { day: "Friday", slots: ["10:00", "11:00", "14:00", "15:00"] }
    ]
  },
  {
    id: 8,
    name: "Dr. Lisa Thompson",
    specialization: "Dermatologist",
    image: "/images/doctor5.jpg",
    status: "Available Today",
    experience: "8 years",
    education: "MD from UCLA School of Medicine",
    about: "Dr. Lisa Thompson is a board-certified dermatologist with expertise in medical, surgical, and cosmetic dermatology.",
    rating: 4.5,
    availability: [
      { day: "Monday", slots: ["09:00", "10:00", "14:00", "15:00"] },
      { day: "Tuesday", slots: ["10:00", "11:00", "15:00", "16:00"] },
      { day: "Wednesday", slots: ["09:00", "11:00", "14:00"] },
      { day: "Thursday", slots: ["09:00", "10:00", "15:00", "16:00"] },
      { day: "Friday", slots: ["10:00", "11:00", "14:00", "15:00"] }
    ]
  },
  {
    id: 9,
    name: "Dr. Lisa Thompson",
    specialization: "Dermatologist",
    image: "/images/doctor5.jpg",
    status: "Available Today",
    experience: "8 years",
    education: "MD from UCLA School of Medicine",
    about: "Dr. Lisa Thompson is a board-certified dermatologist with expertise in medical, surgical, and cosmetic dermatology.",
    rating: 4.5,
    availability: [
      { day: "Monday", slots: ["09:00", "10:00", "14:00", "15:00"] },
      { day: "Tuesday", slots: ["10:00", "11:00", "15:00", "16:00"] },
      { day: "Wednesday", slots: ["09:00", "11:00", "14:00"] },
      { day: "Thursday", slots: ["09:00", "10:00", "15:00", "16:00"] },
      { day: "Friday", slots: ["10:00", "11:00", "14:00", "15:00"] }
    ]
  }*/
];

export const appointmentsData = [];