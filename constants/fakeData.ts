import { ICONS } from "./icons";
import {
  ExpertiseResponse,
  Gender,
  IAcademicDegree,
  IGetIranProvinceResponse,
  IResGetDepartments,
} from "./types";

const doctors = [
  {
    id: 1,
    userId: 1,
    firstName: "Ali",
    lastName: "Alavi",
    medicalSystemCode: "1231asdasdasa",
    expertiseId: 1,
    persentOfCooperation: 10,
    doctorColor: "#fff",
    expertise: "دندان پزشک",
    gender: 1,
    nationalCode: "1234567896",
    birthDate: "2002-11-12",
    email: "example@gmail.com",
    webSite: "www.example.com",
    phoneNumber: "12345678987",
    mobile: "12345678987",
    userName: "Doctor1",
    fatherName: "Ali Baba",
    salamatUsername: "ali_Alavi",
    salamatPassword: "123456789",
    taminServiceDeliveryUsername: "ali_Alavi",
    taminServiceDeliveryPassword: "123456789",
    isDelete: false,
    accountingObjectId: 1,
    customId: 1,
    picture: undefined,
    comment: "TEST",
    automationUsername: "",
    automationPassword: "",
    automationEmployeeJobId: 122,
    bio: "I'm a good doctor",
    specializedModules: {},
    showInOnlineReserveTime: true,
    durationOfVisit: 10,
    signature: "TEST",
    overFifteenYearsExperience: false,
    queueStartPointNumber: 10,
    municipalityDoctorCode: 10,
    defaultRoomId: 10,
    workExperience: 5,
    popularityRatePercent: 80,
    rate: 2,
    leastWaitingHours: 1,
    address: "قائمشهر، خیابان ساری، ساختمان آمین 29",
    freeDate: new Date("2/20/2025"),
    visitTariff: 100_000,
    educationHistory: "دکتری پزشکی",
    knowledgeHistory: "عضو هیئت علمی دانشگاه پیام نور با سابقه 21 سال سابقه",
    workPlaces: ["شهید مدرس", "رازی", "ولی عصر"],
    location: "تهران",
    averageWaitingTime: 10,
    services: ["ویزیت", "تست ورزش", "دندان پزشکی", "نوار قلب"],
    survey: [
      {
        id: 1,
        title: "برخورد مناسب",
        score: 80,
      },
      {
        id: 2,
        title: "کیفیت درمان",
        score: 60,
      },
      {
        id: 3,
        title: "صرفه اقتصادی",
        score: 45,
      },
      {
        id: 4,
        title: "بهبودی بیمار",
        score: 50,
      },
    ],
    coordination: {
      lat: 36.46295615824255,
      lng: 52.86036923198934,
    },
  },
  {
    id: 2,
    userId: 2,
    firstName: "Ali",
    lastName: "Davoodi",
    medicalSystemCode: "1231asdasdasa",
    expertiseId: 1,
    persentOfCooperation: 10,
    doctorColor: "#fff",
    expertise: "دندان پزشک",
    gender: 1,
    nationalCode: "1234567896",
    birthDate: "1922-11-12",
    email: "example@gmail.com",
    webSite: "www.example.com",
    phoneNumber: "12345678987",
    mobile: "12345678987",
    userName: "Doctor1",
    fatherName: "Ali Baba",
    salamatUsername: "ali_Alavi",
    salamatPassword: "123456789",
    taminServiceDeliveryUsername: "ali_Alavi",
    taminServiceDeliveryPassword: "123456789",
    isDelete: false,
    accountingObjectId: 1,
    customId: 1,
    picture: undefined,
    comment: "TEST",
    automationUsername: "",
    automationPassword: "",
    automationEmployeeJobId: 122,
    bio: "I'm a good doctor",
    specializedModules: {},
    showInOnlineReserveTime: true,
    durationOfVisit: 10,
    signature: "TEST",
    overFifteenYearsExperience: false,
    queueStartPointNumber: 10,
    municipalityDoctorCode: 10,
    defaultRoomId: 10,
    workExperience: 12,
    popularityRatePercent: 90,
    rate: 1,
    leastWaitingHours: 1,
    address: "قائمشهر، خیابان ساری، ساختمان آمین 26",
    freeDate: new Date("2/15/2025"),
    visitTariff: 120_000,
    educationHistory: "دکتری روانشناسی",
    knowledgeHistory: "عضو هیئت علمی دانشگاه پیام نور با سابقه 21 سال سابقه",
    workPlaces: ["شهید مدرس", "رازی", "ولی عصر"],
    location: "تهران",
    averageWaitingTime: 15,
    services: ["ویزیت", "تست ورزش", "دندان پزشکی", "نوار قلب"],
    survey: [
      {
        id: 1,
        title: "برخورد مناسب",
        score: 80,
      },
      {
        id: 2,
        title: "کیفیت درمان",
        score: 60,
      },
      {
        id: 3,
        title: "صرفه اقتصادی",
        score: 45,
      },
      {
        id: 4,
        title: "بهبودی بیمار",
        score: 50,
      },
    ],
    coordination: {
      lat: 36.47664,
      lng: 52.854925,
    },
  },
  {
    id: 3,
    userId: 3,
    firstName: "Hassan",
    lastName: "Baba",
    medicalSystemCode: "1231asdasdasa",
    expertiseId: 1,
    persentOfCooperation: 10,
    doctorColor: "#fff",
    expertise: "دندان پزشک",
    gender: 1,
    nationalCode: "1234567896",
    birthDate: "1986-11-12",
    email: "example@gmail.com",
    webSite: "www.example.com",
    phoneNumber: "12345678987",
    mobile: "12345678987",
    userName: "Doctor1",
    fatherName: "Ali Baba",
    salamatUsername: "ali_Alavi",
    salamatPassword: "123456789",
    taminServiceDeliveryUsername: "ali_Alavi",
    taminServiceDeliveryPassword: "123456789",
    isDelete: false,
    accountingObjectId: 1,
    customId: 1,
    picture: undefined,
    comment: "TEST",
    automationUsername: "",
    automationPassword: "",
    automationEmployeeJobId: 122,
    bio: "I'm a good doctor",
    specializedModules: {},
    showInOnlineReserveTime: true,
    durationOfVisit: 10,
    signature: "TEST",
    overFifteenYearsExperience: false,
    queueStartPointNumber: 10,
    municipalityDoctorCode: 10,
    defaultRoomId: 10,
    workExperience: 25,
    popularityRatePercent: 99,
    rate: 4,
    leastWaitingHours: 1,
    address: "ساری خیابان فرهنگ",
    freeDate: new Date(),
    visitTariff: 150_000,
    educationHistory: "دکتری جراحی",
    knowledgeHistory: "عضو هیئت علمی دانشگاه پیام نور با سابقه 21 سال سابقه",
    workPlaces: ["شهید مدرس", "رازی", "ولی عصر"],
    location: "تهران",
    averageWaitingTime: 0,
    services: ["ویزیت", "تست ورزش", "دندان پزشکی", "نوار قلب"],
    survey: [
      {
        id: 1,
        title: "برخورد مناسب",
        score: 80,
      },
      {
        id: 2,
        title: "کیفیت درمان",
        score: 60,
      },
      {
        id: 3,
        title: "صرفه اقتصادی",
        score: 45,
      },
      {
        id: 4,
        title: "بهبودی بیمار",
        score: 50,
      },
    ],
    coordination: {
      lat: 36.47664,
      lng: 52.854925,
    },
  },
  {
    id: 4,
    userId: 4,
    firstName: "Abdollah",
    lastName: "Abdollahi",
    medicalSystemCode: "1231asdasdasa",
    expertiseId: 1,
    persentOfCooperation: 10,
    doctorColor: "#fff",
    expertise: "دندان پزشک",
    gender: 1,
    nationalCode: "1234567896",
    birthDate: "1996-11-12",
    email: "example@gmail.com",
    webSite: "www.example.com",
    phoneNumber: "12345678987",
    mobile: "12345678987",
    userName: "Doctor1",
    fatherName: "Ali Baba",
    salamatUsername: "ali_Alavi",
    salamatPassword: "123456789",
    taminServiceDeliveryUsername: "ali_Alavi",
    taminServiceDeliveryPassword: "123456789",
    isDelete: false,
    accountingObjectId: 1,
    customId: 1,
    picture: undefined,
    comment: "TEST",
    automationUsername: "",
    automationPassword: "",
    automationEmployeeJobId: 122,
    bio: "I'm a good doctor",
    specializedModules: {},
    showInOnlineReserveTime: true,
    durationOfVisit: 10,
    signature: "TEST",
    overFifteenYearsExperience: false,
    queueStartPointNumber: 10,
    municipalityDoctorCode: 10,
    defaultRoomId: 10,
    workExperience: 10,
    popularityRatePercent: 75.6,
    rate: 3,
    leastWaitingHours: 1,
    address: "ساری، قارن",
    freeDate: new Date(),
    visitTariff: 80_000,
    educationHistory: "دکتری روانشناسی سلامت",
    knowledgeHistory: "عضو هیئت علمی دانشگاه پیام نور با سابقه 21 سال سابقه",
    workPlaces: ["شهید مدرس", "رازی", "ولی عصر"],
    location: "تهران",
    averageWaitingTime: 10,
    services: ["ویزیت", "تست ورزش", "دندان پزشکی", "نوار قلب"],
    survey: [
      {
        id: 1,
        title: "برخورد مناسب",
        score: 80,
      },
      {
        id: 2,
        title: "کیفیت درمان",
        score: 60,
      },
      {
        id: 3,
        title: "صرفه اقتصادی",
        score: 45,
      },
      {
        id: 4,
        title: "بهبودی بیمار",
        score: 50,
      },
    ],
    coordination: {
      lat: 36.47664,
      lng: 52.854925,
    },
  },
  {
    id: 5,
    userId: 5,
    firstName: "Ali",
    lastName: "Dentist",
    medicalSystemCode: "1231asdasdasa",
    expertiseId: 1,
    persentOfCooperation: 10,
    doctorColor: "#fff",
    expertise: "دندان پزشک",
    gender: 1,
    nationalCode: "1234567896",
    birthDate: "1955-11-12",
    email: "example@gmail.com",
    webSite: "www.example.com",
    phoneNumber: "12345678987",
    mobile: "12345678987",
    userName: "Doctor1",
    fatherName: "Ali Baba",
    salamatUsername: "ali_Alavi",
    salamatPassword: "123456789",
    taminServiceDeliveryUsername: "ali_Alavi",
    taminServiceDeliveryPassword: "123456789",
    isDelete: false,
    accountingObjectId: 1,
    customId: 1,
    picture: undefined,
    comment: "TEST",
    automationUsername: "",
    automationPassword: "",
    automationEmployeeJobId: 122,
    bio: "I'm a good doctor",
    specializedModules: {},
    showInOnlineReserveTime: true,
    durationOfVisit: 10,
    signature: "TEST",
    overFifteenYearsExperience: false,
    queueStartPointNumber: 10,
    municipalityDoctorCode: 10,
    defaultRoomId: 10,
    workExperience: 15,
    popularityRatePercent: 80,
    rate: 5,
    leastWaitingHours: 1,
    address: "بابل، کنار میدان شیر و خورشید",
    freeDate: new Date(),
    visitTariff: 140_000,
    educationHistory: "دکتری پزشکی",
    knowledgeHistory: "عضو هیئت علمی دانشگاه پیام نور با سابقه 21 سال سابقه",
    workPlaces: ["شهید مدرس", "رازی", "ولی عصر"],
    location: "تهران",
    averageWaitingTime: 20,
    services: ["ویزیت", "تست ورزش", "دندان پزشکی", "نوار قلب"],
    survey: [
      {
        id: 1,
        title: "برخورد مناسب",
        score: 80,
      },
      {
        id: 2,
        title: "کیفیت درمان",
        score: 60,
      },
      {
        id: 3,
        title: "صرفه اقتصادی",
        score: 45,
      },
      {
        id: 4,
        title: "بهبودی بیمار",
        score: 50,
      },
    ],
    coordination: {
      lat: 36.47664,
      lng: 52.854925,
    },
  },
];

const provinces: IGetIranProvinceResponse[] = [
  {
    id: 1,
    name: "مازندران",
    cities: [
      {
        id: 1,
        name: "قائمشهر",
      },
      {
        id: 2,
        name: "ساری",
      },
    ],
  },
  {
    id: 2,
    name: "تهران",
    cities: [
      {
        id: 1,
        name: "جردن",
      },
      {
        id: 2,
        name: "تجریش",
      },
    ],
  },
];

const expertises: ExpertiseResponse[] = [
  {
    id: 1,
    title: "متخصص قلب و عروق",
    customCode: "توانایی پیوند قلب",
    customCodeId: 1,
    specializedModules: null,
  },
  {
    id: 2,
    title: "متخصص کودک",
    customCode: "توانایی درمان کودکان",
    customCodeId: 2,
    specializedModules: null,
  },
];

const academicDegrees: IAcademicDegree[] = [
  {
    id: 1,
    title: "لیسانس",
  },
  {
    id: 2,
    title: "فوق لیسانس",
  },
  {
    id: 3,
    title: "دکترا",
  },
  {
    id: 4,
    title: "فوق دکترا",
  },
];

const departments: IResGetDepartments[] = [
  {
    id: 1,
    title: "دولتی",
  },
  {
    id: 2,
    title: "خصوصی",
  },
];

const weekDays = [
  {
    label: "شنبه",
    value: "1",
  },
  {
    label: "یکشنبه",
    value: "2",
  },
  {
    label: "دوشنبه",
    value: "3",
  },
  {
    label: "سه شنبه",
    value: "4",
  },
  {
    label: "چهارشنبه",
    value: "5",
  },
  {
    label: "پنجشنبه",
    value: "6",
  },
  {
    label: "جمعه",
    value: "7",
  },
];

const months = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

const contactType = [
  {
    label: "حضوری",
    value: "inPerson",
    icons: ICONS.Hospital,
  },
  {
    label: "تلفنی",
    value: "call",
    icons: ICONS.Call,
  },
  {
    label: "متنی",
    value: "chat",
    icons: ICONS.Chat,
  },
  {
    label: "تصویری",
    value: "video",
    icons: ICONS.Video,
  },
];

const doctorsFilters = [
  // {
  //   id: 1,
  //   label: "mostRate",
  //   title: "بیشترین امتیاز",
  // },
  {
    id: 2,
    label: "closestAppointment",
    title: "نزدیکترین نوبت",
  },
  {
    id: 3,
    label: "leastTariff",
    title: "کمترین تعرفه",
  },
];

const filterOptions = [
  {
    label: "نام پزشک",
    value: "doctorName",
  },
  {
    label: "استان",
    value: "province",
  },
  {
    label: "شهر",
    value: "city",
  },
  {
    label: "تخصص",
    value: "expertise",
  },
  {
    label: "خدمت",
    value: "serviceName",
  },
];

const provinceOptions = provinces.map((p) => ({
  label: p.name,
  value: p.id.toString(),
}));

const allCitiesOptions = provinces
  .flatMap((p) => p.cities)
  .map((c) => ({
    label: c.name,
    value: c.id.toString(),
  }));

const expertiseOptions = expertises.map((e) => ({
  label: e.title,
  value: e.id.toString(),
}));

const departmentOptions = departments.map((d) => ({
  label: d.title,
  value: d.id.toString(),
}));

const academicDegreeOptions = academicDegrees.map((a) => ({
  label: a.title,
  value: a.id.toString(),
}));

const genders = [
  {
    label: "آقا",
    value: Gender.Male.toString(),
  },
  {
    label: "خانم",
    value: Gender.Female.toString(),
  },
];

const yesNo = [
  {
    label: "بله",
    value: true,
  },
  {
    label: "خیر",
    value: false,
  },
];

// TODO: Add more routes
const routes = [
  {
    id: 1,
    label: "درباره ما",
    icon: ICONS.Info,
  },
  {
    id: 2,
    label: "تماس با ما",
    icon: ICONS.Call,
  },
];

const doctorSlides = [
  {
    src: "/images/mountain.jpg",
    alt: "mountain",
  },
  {
    src: "/images/profile-banner.png",
    alt: "banner",
  },
];

const doctorComments = [
  {
    id: 1,
    doctorId: 1,
    user: {
      id: 1,
      firstName: "علی",
      lastName: "علوی",
      picture: "/images/doctorAvatar/men.png",
    },
    comment:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد",
    createDate: new Date(),
    isPositive: true,
    likes: 5,
    isLiked: false,
    responses: [],
  },
  {
    id: 2,
    doctorId: 1,
    user: {
      id: 1,
      firstName: "علی",
      lastName: "علوی",
      picture: "/images/doctorAvatar/men.png",
    },
    comment: "این پیغام آزمایشیست",
    createDate: new Date("3/1/2025"),
    isPositive: false,
    likes: 10,
    isLiked: true,
    responses: [],
  },
  {
    id: 3,
    doctorId: 1,
    user: {
      id: 1,
      firstName: "علی",
      lastName: "علوی",
      picture: "/images/doctorAvatar/men.png",
    },
    comment: "تست",
    createDate: new Date("2/20/2025"),
    isPositive: true,
    likes: 35,
    isLiked: false,
    responses: [],
  },
  {
    id: 4,
    doctorId: 2,
    user: {
      id: 1,
      firstName: "علی",
      lastName: "علوی",
      picture: "/images/doctorAvatar/men.png",
    },
    comment: "تست",
    createDate: new Date("2/20/2025"),
    isPositive: true,
    likes: 35,
    isLiked: true,
    responses: [],
  },
  {
    id: 4,
    doctorId: 3,
    user: {
      id: 1,
      firstName: "علی",
      lastName: "علوی",
      picture: "/images/doctorAvatar/men.png",
    },
    comment: "تست",
    createDate: new Date("2/20/2025"),
    isPositive: true,
    likes: 35,
    isLiked: false,
    responses: [],
  },
];

const insuranceOptions = [
  {
    label: "آزاد",
    value: "1",
  },
  {
    label: "ملت",
    value: "2",
  },
  {
    label: "شهرداری",
    value: "3",
  },
  {
    label: "پاسارگاد",
    value: "4",
  },
];

export {
  doctors,
  provinces,
  expertises,
  academicDegrees,
  departments,
  Gender,
  weekDays,
  months,
  contactType,
  doctorsFilters,
  filterOptions,
  provinceOptions,
  allCitiesOptions,
  expertiseOptions,
  departmentOptions,
  academicDegreeOptions,
  genders,
  yesNo,
  routes,
  doctorSlides,
  doctorComments,
  insuranceOptions,
};
