import { GoogleReviewsSection, type GoogleCourseReview } from "@/components/BasicComputerGoogleReviews";

const reviews: GoogleCourseReview[] = [
  {
    name: "Ankita Patel",
    profile: "https://www.google.com/maps/contrib/116532876476153170507/reviews?hl=en-IN",
    text: "Eduwrap is a great computer institute in zirakpur offering quality training with practical knowledge and easy-to-understand teaching. Trainers are supportive, and the learning environment is friendly. Computer skills seekhne aur career growth karne ke liye Eduwrap is definitely a smart choice. Isse best computer classes zirakpur me or koi nai provide karwata, baki student per depend krta hai vo kitna grap krta hai, mere according to ye zirakpur ka best computer centre hai.",
  },
  {
    name: "Tannu Solanki",
    profile: "https://www.google.com/maps/contrib/103786966689554594941/reviews?hl=en-IN",
    text: "I am giving 5 star because of Teaching methods are very simple and easy to grasp and learn new things for anyone, Class timings are flexible. This gives extra benefit to working personnel. Due to this facility, students, especially working hands, can attend maximum number of classes. Due to humble, polite and friendly nature of Deep sir, students ask their problems and doubts without any hesitation. This is perfect class especially for shy people. His guidance will definitely help you a lot in achieving your study goals. Thank you sir",
  },
  {
    name: "BHUMIKA CHAUHAN",
    profile: "https://www.google.com/maps/contrib/102856776160920075176/reviews?hl=en-IN",
    text: "Eduwrap is a great institute in tricity for learning computer skills. The faculty is supportive, knowledgeable, and explains concepts in an easy-to-understand manner. The learning environment is friendly and encouraging, and the staff is helpful throughout the learning process. The institute provides a good opportunity to improve practical knowledge and develop new skills. Overall, a great place for anyone looking to enhance their computer skills. Highly recommended!",
  },
  {
    name: "Sonam Dhingra",
    profile: "https://www.google.com/maps/contrib/112639455399037525042/reviews?hl=en-IN",
    text: "If you want to learn professional computer skills, Eduwrap Computer Training Institute is a great option. Yahan students ko practical projects ke through sikhaya jata hai. Trainers are knowledgeable and supportive. A great computer institute in zirakpur for job-oriented computer courses and career growth. Ye computer centre ISO certified hai to yha se Milne wala certificate har jgah vaild hoga.",
  },
];

export function HomeGoogleReviews() {
  return <GoogleReviewsSection title="What Students Say About Eduwrap" reviews={reviews} showTitle={false} />;
}
