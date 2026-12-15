
import React from "react";
import "./BDentalBlogs.css";

import dentalImg from "../../../assets/Abdulloh/img1.png";
import nailImg from "../../../assets/Abdulloh/img2.png";
import childImg from "../../../assets/Abdulloh/img3.png";

const blogs = [
  {
    id: 1,
    image: dentalImg,
    date: "Sep 25, 2023",
    title: "10 Simple Steps to Maintain Your Dental and Oral Health",
  },
  {
    id: 2,
    image: nailImg,
    date: "Sep 26, 2023",
    title: "Dealing with Nail Biting Habits: Effects on Teeth and How to Stop It",
  },
  {
    id: 3,
    image: childImg,
    date: "Sep 27, 2023",
    title: "The Vital Role of Pediatric Dentists in Children's Dental Care: Tips for Parents",
  },
];

function BlogCard({ blog }) {
  return (
    <div className="blogCard">
      <img src={blog.image} alt={blog.title} />

      <span className="blogDate">{blog.date}</span>

      <h3>{blog.title}</h3>

      <a href="#">
        Read more <span>→</span>
      </a>
    </div>
  );
}

function BDentalBlogs() {
  return (
    <section className="dentalBlogs">
      <h2>
        Educate and Empower: Read Our Dental Health
        <br />
        Insights and Tips
      </h2>

      <div className="blogsGrid">
        {Array.from({ length: 9 }, (_, index) => (
          <BlogCard
            key={index}
            blog={blogs[index % blogs.length]}
          />
        ))}
      </div>

      <button className="seeMore">See More</button>
    </section>
  );
}

export default BDentalBlogs;
