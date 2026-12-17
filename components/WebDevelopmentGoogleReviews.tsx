import { GoogleReviewsSection, type GoogleCourseReview } from "@/components/BasicComputerGoogleReviews";

const reviews: GoogleCourseReview[] = [
  {
    name: "Aayush Sharma",
    profile: "https://www.google.com/maps/contrib/103460315190816336637/reviews?hl=en-IN",
    text: "My name is Aayush, and I have been pursuing a Web Development course at Eduwrap Computer Training Institute for the past three months. So far, I have completed HTML, CSS, and JavaScript, and I am currently learning React, Node.js, and MongoDB. All the teachers explain concepts in a simple, clear, and easy-to-understand way, making learning enjoyable and effective. I would highly recommend Eduwrap Computer Training Institute to anyone interested in learning Web Development or Web Designing. If you want to build your skills and start your journey in the IT field, I suggest visiting this institute. Thank you to all the teachers for their guidance and support!",
  },
  {
    name: "Shashi Rana",
    profile: "https://www.google.com/maps/contrib/104405660211062764709/reviews?hl=en-IN",
    text: "I have been learning Full Stack MERN Development from Deepak Sir for the past one year, and my overall experience has been excellent. I can confidently say that Deepak Sir is one of the finest mentors for web development in Zirakpur. What I really appreciate about the course is that Sir focuses not only on theory but also on practical learning, real-world projects, coding concepts, and problem-solving skills. His way of explaining complex topics in a simple and understandable manner makes learning much easier. If you are looking to learn MERN Stack / Full Stack Development and build a career in web development, I would definitely recommend learning from Deepak Sir. One of the best places in Zirakpur to start your web development journey!",
  },
  {
    name: "Shahar Mirza",
    profile: "https://www.google.com/maps/contrib/104461809875262912727/reviews?hl=en-IN",
    text: "I had a great experience during the Web development course at Eduwrap Computer Training Institute. The concepts of Html, CSS, JavaScript, React, Node.js and Mongo Db were explained clearly, with opportunities to practice what we learned. The course helped me understand how websites are structured and developed. It was a useful experience for building my web development skills and gaining more confidence in coding.",
  },
  {
    name: "Khushi Sharma",
    profile: "https://www.google.com/maps/contrib/105610244751180354372/reviews?hl=en-IN",
    text: "My name is Khusi, and I am pursuing a web development course at Eduwrap computer training Institute. My learning experience has been excellent. Deepak sir explains every topic clearly through practical examples and hands on training. Here my course covers HTML, CSS, JavaScript, REACT, Node.Js, Express.js and mongodb database and live projects. This practical approach has helped me improve my coding skills and understand how professional websites are developed.",
  },
];

export function WebDevelopmentGoogleReviews() {
  return <GoogleReviewsSection title="What Students Say About Our Web Development Course" reviews={reviews} />;
}
