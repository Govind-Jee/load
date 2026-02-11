export const studentProfile = {
  name: "PRIYANSHU JAISWAL",
  studentId: "507953",
  registerNo: "RA2011043010015",
  emailId: "pj8212@srmist.edu.in",
  institution: "Faculty of Engineering and Technology, Kattankulathur",
  program: "B.Tech.-Electronics and Computer Engineering[UG - FT - ACADEMIC]",
};

export const hostelOptions = [
  "Premium Boys",
  "Green Pearl",
  "Nelson Mandela",
  "Oori",
  "PAARI",
];

export const roomTypeOptions: Record<string, string[]> = {
  "Premium Boys": ["Triple (Attached AC)"],
  "Green Pearl": ["Triple (Attached AC)", "Triple (Attached Non AC)"],
  "Nelson Mandela": ["Triple (Attached AC)"],
  "Oori": ["Four (Non Attached AC)", "Five (Non Attached AC)"],
  "PAARI": ["Four (Non Attached Non AC)", "Five (Non Attached Non AC)"],
};

export const availableRooms = [
  { roomNo: "312", floorName: "Second Floor", maxOcc: 2, vacancy: 2 },
  { roomNo: "313", floorName: "Second Floor", maxOcc: 2, vacancy: 2 },
  { roomNo: "314", floorName: "Second Floor", maxOcc: 2, vacancy: 2 },
  { roomNo: "108", floorName: "Ground Floor", maxOcc: 3, vacancy: 3 },
  { roomNo: "109", floorName: "Ground Floor", maxOcc: 3, vacancy: 1 },
];

export const feeDetails = [
  { detail: "Mess Fees - Final Year", amount: 1.0, optional: true, checked: true },
  { detail: "Hostel Fees - 2 & 3 Sharing A.C. With Wash Room (22-23) - NRI Premium-Boys", amount: 190000.0, optional: false, checked: true },
  { detail: "Mess Fees - NRI Premium (22-23)", amount: 125000.0, optional: false, checked: true },
  { detail: "Laundry Fees - Gents (22-23)", amount: 7000.0, optional: true, checked: true },
  { detail: "Hostel Fees Others", amount: 1.0, optional: true, checked: false },
];

export const transactionLog = [
  {
    studentId: "507953",
    srmTransId: "SRM2023020301",
    bankTransId: "-",
    totalAmount: 322002,
    status: "Initialized and Not Done",
    date: "10-02-2023 13:24:10",
    gateway: "Pay U",
  },
  {
    studentId: "507953",
    srmTransId: "SRM2023020302",
    bankTransId: "-",
    totalAmount: 322002,
    status: "Failed",
    date: "04-02-2023 12:07:41",
    gateway: "Pay U",
  },
  {
    studentId: "507953",
    srmTransId: "SRM2023020303",
    bankTransId: "-",
    totalAmount: 322002,
    status: "Failed - Transaction",
    date: "03-02-2023 17:41:15",
    gateway: "Pay U",
  },
];

export const bookingDetails = [
  {
    hostelName: "Dr.APJ ABDUL KALAM MEDICAL GENTS HOSTEL",
    roomNo: "913",
    allocatedDate: "28-Sep-2022",
    academicYear: "2022-2023",
  },
];

export const allotmentOrder = {
  academicYear: "2022-2023",
  hostelName: "Dr.APJ ABDUL KALAM MEDICAL GENTS HOSTEL",
  roomNo: "913",
  allotmentDate: "28-09-2022",
  feeAmount: "235000.00",
  payMode: "Online",
};
