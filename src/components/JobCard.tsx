import React from "react";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  description: string;
  categories: string[];
  image: string;
}

const JobCard: React.FC<JobCardProps> = ({
  title,
  company,
  location,
  description,
  categories,
  image,
}) => {
  let avatar = image;
  if (title === "Social media manager" &&
    company === "ABC Media"
  ) {
    avatar = "/image 2.png";
  } else if (
    title === "Web developer" &&
    company === "Tech Innovators"
  ) {
    avatar = "/image 3.png";
  } else if (title === "Graphic designer"&&
    company === "Creative Designs Co."
  ) {
    avatar = "/image 4.png";

  } else if (title === "Data analyst" &&
    company === "Data Insights Inc."
  ) {
    avatar = "/image 1.png";
  } else if (title === "Customer support specialist" &&
    company === "Customer Care Ltd."
  ) {
    avatar = "/image 4.png";
  }
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex gap-4 items-start mb-6">
      <img
        src={avatar}
        alt="Company Logo"
        className="w-14 h-14 rounded-full object-cover"
      />
      <div className="flex-1">
        <h2 className="text-lg font-bold text-gray-900 mb-1">{title}</h2>
        <div className="text-sm text-gray-500 mb-2">
          {company} • {location}
        </div>
        <p className="text-gray-700 text-sm mb-3">{description}</p>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
