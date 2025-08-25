import React from 'react'
import Heading from './Heading';
import CustomerImageGallery from './CustomerImageGallery';
import ReviewCardGrid from './ReviewCardGrid';
import Screenshot1 from "../../public/Screenshot1.png"
import Screenshot2 from "../../public/Screenshot2.png"
import Screenshot3 from "../../public/Screenshot3.png"
import Screenshot4 from "../../public/Screenshot4.png"
import Screenshot5 from "../../public/Screenshot5.png"
import Screenshot6 from "../../public/Screenshot6.png"


const ReviewsSection = () => {
  // Dummy Data
  const customerImages = [
    {
      src: Screenshot1,
      name: "Emily Carter",
      rating: 5,
      date: "Aug 2025",
      location: "New York, USA",
      title: "Absolutely Delicious!",
      review: "This peanut butter has the creamiest texture and the best flavor. Love it!",
      product: "500g Jar - Monthly",
    },
    {
      src: Screenshot2,
      name: "James Lee",
      rating: 4.5,
      date: "July 2025",
      location: "London, UK",
      title: "Great Taste!",
      review: "I use it for smoothies and snacks. Quality is premium.",
      product: "1kg Jar - Occasionally",
    },
    {
      src: Screenshot3,
      name: "Sophia Brown",
      rating: 5,
      date: "June 2025",
      location: "Sydney, AU",
      title: "Best Peanut Butter Ever!",
      review: "I’ve tried many brands but this one tops them all. Highly recommend!",
      product: "250g Jar - Weekly",
    },
    {
      src: Screenshot4,
      name: "Sophia Brown",
      rating: 5,
      date: "June 2025",
      location: "Sydney, AU",
      title: "Best Peanut Butter Ever!",
      review: "I’ve tried many brands but this one tops them all. Highly recommend!",
      product: "250g Jar - Weekly",
    },
    {
      src: Screenshot5,
      name: "Sophia Brown",
      rating: 5,
      date: "June 2025",
      location: "Sydney, AU",
      title: "Best Peanut Butter Ever!",
      review: "I’ve tried many brands but this one tops them all. Highly recommend!",
      product: "250g Jar - Weekly",
    },
    {
      src: Screenshot6,
      name: "Sophia Brown",
      rating: 5,
      date: "June 2025",
      location: "Sydney, AU",
      title: "Best Peanut Butter Ever!",
      review: "I’ve tried many brands but this one tops them all. Highly recommend!",
      product: "250g Jar - Weekly",
    },
  ];

  const reviews = [
    {
      name: "Michael Scott",
      avatar: "",
      date: "May 2025",
      location: "Scranton, USA",
      rating: 4.8,
      title: "Love It!",
      text: "This is the smoothest peanut butter I’ve ever had. Great packaging too!",
      product: "1kg Jar - Monthly",
    },
    {
      name: "Pam Beesly",
      avatar: "",
      date: "April 2025",
      location: "Scranton, USA",
      rating: 4.6,
      title: "So Creamy!",
      text: "Perfect on toast and pancakes. My family loves it.",
      product: "500g Jar - Weekly",
    },
    {
      name: "Jim Halpert",
      avatar: "",
      date: "March 2025",
      location: "Scranton, USA",
      rating: 4.9,
      title: "Highly Recommend",
      text: "The best addition to my daily breakfast. I’ll keep buying.",
      product: "250g Jar - Occasionally",
    },
    {
      name: "Dwight Schrute",
      avatar: "",
      date: "Feb 2025",
      location: "Scranton, USA",
      rating: 4.7,
      title: "Power Food!",
      text: "Beets, bears, peanut butter. Strong, nutritious, essential!",
      product: "1kg Jar - Daily",
    },
    {
      name: "Dwight Schrute",
      avatar: "",
      date: "Feb 2025",
      location: "Scranton, USA",
      rating: 4.7,
      title: "Power Food!",
      text: "Beets, bears, peanut butter. Strong, nutritious, essential!",
      product: "1kg Jar - Daily",
    },
    {
      name: "Dwight Schrute",
      avatar: "",
      date: "Feb 2025",
      location: "Scranton, USA",
      rating: 4.7,
      title: "Power Food!",
      text: "Beets, bears, peanut butter. Strong, nutritious, essential!",
      product: "1kg Jar - Daily",
    },
  ];

  return (
    <section className="px-6 md:px-16 py-12">
      <Heading />
      <CustomerImageGallery images={customerImages} />
      <div className='px-2 md:px-20'><ReviewCardGrid reviews={reviews} /></div>
    </section>
  );
};

export default ReviewsSection