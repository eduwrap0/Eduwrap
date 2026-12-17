import { GoogleReviewsSection, type GoogleCourseReview } from "@/components/BasicComputerGoogleReviews";

const reviews: GoogleCourseReview[] = [
  {
    name: "Akash MADAAN",
    profile: "https://www.google.com/maps/contrib/101834880591565011016/reviews?hl=en-IN",
    text: "Hi, My name is Akash, I’m currently doing Data Analytics course in zirakpur at Eduwrap computer training Institute, Zirakpur, and my experience so far has been really good. Deepak Jangra Sir explains the concepts in a simple and practical way, which makes learning easier and more interesting. I’m enjoying the course and gaining useful knowledge step by step. Would definitely recommend Eduwrap to anyone looking to start a career in Data Analytics.",
  },
  {
    name: "Ankiit Goel",
    profile: "https://www.google.com/maps/contrib/117255998080142791726/reviews?hl=en-IN",
    text: "Strongly recommended. I learn data analytics course from Deepak sir.He has very vast knowledge of subjects, very polite, down to earth.Smundar m se kitna paani bhar sakte ho ye apke upar h.Rest isse badiya institute nahi dekha.",
  },
  {
    name: "dhruv bagga",
    profile: "https://www.google.com/maps/contrib/112000537804631361698/reviews?hl=en-IN",
    text: "I am Dhruv Bagga, and I am pursuing a Data Analytics Course at Eduwrap Computer Training Institute. My experience here has been really good. Deepak Jangra Sir explains every topic in a simple and practical way, which makes even difficult concepts easier to understand. If you are looking for a good Data Analytics Course Institute with a focus on practical learning, Eduwrap is a great choice. The learning environment is friendly, and Deepak Sir always takes time to clear our doubts. Based on my experience, I would definitely recommend Eduwrap to anyone searching for a Data Analytics Institute in Zirakpur to build practical skills and confidence in data analytics.",
  },
  {
    name: "Shayna Kapoor",
    profile: "https://www.google.com/maps/contrib/117764861937093290716/reviews?hl=en-IN",
    text: "My name is shayna, I am pursuing a Data analytics course at Eduwrap Computer Training Institute and my experience has been excellent. All faculties explain every topic in a simple and practical manner, making concepts easy to understand. In this course provides hands-on Training in Excel,SQL, Power Bi, python and other important data analytics tools. I highly recommend Eduwrap to anyone looking for a practical and career focused data analytics course in zirakpur.",
  },
];

export function DataAnalyticsGoogleReviews() {
  return <GoogleReviewsSection title="What Students Say About Our Data Analytics Course" reviews={reviews} />;
}
