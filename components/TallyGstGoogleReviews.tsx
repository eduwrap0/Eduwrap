import { GoogleReviewsSection, type GoogleCourseReview } from "@/components/BasicComputerGoogleReviews";

const reviews: GoogleCourseReview[] = [
  {
    name: "Pritam Kumar",
    profile: "https://www.google.com/maps/contrib/107890782123068671642/reviews?hl=en-IN",
    text: "Doing Tally and GST at Eduwrap Computer Training Institute and loving it! We're covering voucher entries, inventory, GST returns, advanced Excel and more, all taught practically. Supportive trainers and a friendly environment. Anyone searching for reliable computer classes in Zirakpur should give Eduwrap a try. Worth a visit if you're looking for a computer institute in Zirakpur, mere hisab se ye Zirakpur ka best computer institute hai.",
  },
  {
    name: "Anand Kumar",
    profile: "https://www.google.com/maps/contrib/104715084811782529744/reviews?hl=en-IN",
    text: "I am currently pursuing the Tally Prime and GST course at Eduwrap Computer Training Institute, and my experience has been really good. The teachers explain every topic in a simple and understandable way, with proper practical examples. I am learning about accounting entries, voucher management, GST and other important concepts step by step. The faculty is friendly and supportive, and they always help whenever I have doubts. The classes are informative, and I am gaining more confidence with every session. I would definitely recommend Eduwrap to anyone looking to learn Tally and GST.",
  },
  {
    name: "Ritika Rawat",
    profile: "https://www.google.com/maps/contrib/111389187876828642580/reviews?hl=en-IN",
    text: "I joined eduwrap computer training institute after completing my Graduation for a tally & gst course. The computer accounting course offered by eduwrap is very popular in nearby areas such as derabassi,Dhakoli,banur, panchkula and rajpura.i found this course very useful for my career. I am thankful to my friends for recommending this course to me. Whenever anyone asks me about a computer course, I recommend Eduwrap Computer Training Institute.",
  },
  {
    name: "Manjeet Rani",
    profile: "https://www.google.com/maps/contrib/102056869926588003961/reviews?hl=en-IN",
    text: "I am MANJEET, nd I am currently pursuing the tally and gst course at Eduwrap Computer Training Institute, Zirakpur, All trainers explain concepts clearly and classes are practical. I am going to complete my accounting with tally step by step. I would like to recommend Eduwrap to anyone who wants to build accounting skills",
  },
];

export function TallyGstGoogleReviews() {
  return <GoogleReviewsSection title="What Students Say About Our Tally & GST Course" reviews={reviews} />;
}
