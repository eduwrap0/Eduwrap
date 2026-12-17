import { GoogleReviewsSection, type GoogleCourseReview } from "@/components/BasicComputerGoogleReviews";

const reviews: GoogleCourseReview[] = [
  {
    name: "NARENDER Singh",
    profile: "https://www.google.com/maps/contrib/104357640331762342959/reviews?hl=en-IN",
    text: "Joining Eduwrap Computer Training Institute for Digital Marketing Course in Zirakpur has been a great decision for me. The concepts are explained in a simple and practical way, making it easier to understand SEO, Social Media Marketing(SMM), Google Ads, Keyword Research, Content Marketing and Google Analytics. The practical training helps in gaining real-world digital marketing skills. If you are looking for the best Digital Marketing Institute in Zirakpur, I would definitely recommend Eduwrap for quality training and skill development.",
  },
  {
    name: "Deepanshu Singh",
    profile: "https://www.google.com/maps/contrib/115844145844160469930/reviews?hl=en-IN",
    text: "Hi, My name is Deepanshu and my experience with the Digital Marketing Course at Eduwrap was really positive. The trainers explained everything in a simple and practical way, which made the concepts easy to understand. The course covered important topics such as SEO, Social Media Marketing, Google Ads, Content Marketing, Email marketing, Keyword research and many more topics. I would recommend Eduwrap to anyone who wants Digital Marketing Training from the basics and develops practical skills for a career in this field.",
  },
  {
    name: "harjot singh",
    profile: "https://www.google.com/maps/contrib/104450187767827655259/reviews?hl=en-IN",
    text: "My experience with EduWrap computer training Institute for Digital Marketing course has been genuinely valuable. What I liked most was that the learning wasn’t limited to just theory—we got practical exposure to different aspects of digital marketing and understood how things actually work in the real world. Deepak sir is very supportive, approachable, and willing to clear even the smallest doubts. The course helped me improve my understanding of SEO, social media marketing, advertising, content, and other important areas of digital marketing. Overall, EduWrap is a good choice for someone who wants to build practical digital marketing skills rather than simply collect a certificate. I’d definitely recommend it to anyone serious about starting or growing a career in digital marketing",
  },
  {
    name: "Bhushan Kumar",
    profile: "https://www.google.com/maps/contrib/102990946008468008540/reviews?hl=en-IN",
    text: "I am Bhushan Kumar and I live in Zirakpur. I took a Digital Marketing Course in Zirakpur from Eduwrap Computer Training Institute, and the overall experience was quite good. The trainers explained SEO, social media marketing, Google Ads, and practical strategies in simple Hinglish. The classes focused on practical learning along with theory, which is helpful for beginners. If you want to learn digital marketing in Zirakpur, Eduwrap could be a good option. My learning experience was useful and practical.",
  },
];

export function DigitalMarketingGoogleReviews() {
  return <GoogleReviewsSection title="What Students Say About Our Digital Marketing Course" reviews={reviews} />;
}
